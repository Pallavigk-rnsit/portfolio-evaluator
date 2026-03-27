const { getRepoContents } = require('./githubService');

// ACTIVITY SCORE (25 points)
const calcActivityScore = (events) => {
  const now = new Date();
  const ninetyDaysAgo = new Date(now - 90 * 24 * 60 * 60 * 1000);

  const recentPushes = events.filter(e =>
    e.type === 'PushEvent' &&
    new Date(e.created_at) > ninetyDaysAgo
  );

  const commitCount = recentPushes.reduce((sum, e) =>
    sum + (e.payload.commits?.length || 0), 0
  );

  const commitScore = Math.min(20, Math.floor(commitCount / 2));

  // Streak: count unique days with pushes
  const activeDays = new Set(
    recentPushes.map(e => new Date(e.created_at).toDateString())
  ).size;
  const streakScore = Math.min(5, Math.floor(activeDays / 5));

  return Math.round(((commitScore + streakScore) / 25) * 100);
};

// CODE QUALITY SCORE (20 points)
const calcCodeQualityScore = async (repos) => {
  let points = 0;
  const topRepos = repos.slice(0, 10);

  for (const repo of topRepos) {
    if (repo.has_wiki !== undefined) {
      // Check README
      if (repo.description) points += 1;
      // Check license
      if (repo.license) points += 1;
      // Check topics
      if (repo.topics && repo.topics.length > 0) points += 1;
    }

    // Check for tests folder
    try {
      const contents = await getRepoContents(repo.owner.login, repo.name);
      const hasTests = contents.some(f =>
        ['test', 'tests', '__tests__', 'spec'].includes(f.name.toLowerCase())
      );
      if (hasTests) points += 1;
    } catch (e) {
      // skip
    }
  }

  return Math.min(100, Math.round((points / 40) * 100));
};

// DIVERSITY SCORE (20 points)
const calcDiversityScore = (repos) => {
  const languages = new Set(
    repos.map(r => r.language).filter(Boolean)
  );

  const topics = new Set(
    repos.flatMap(r => r.topics || [])
  );

  const langScore = Math.min(10, languages.size);
  const topicScore = Math.min(10, topics.size);

  return Math.round(((langScore + topicScore) / 20) * 100);
};

// COMMUNITY SCORE (20 points)
const calcCommunityScore = (profile, repos) => {
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);

  const starScore = Math.min(10, Math.floor(Math.log10(totalStars + 1) * 4));
  const forkScore = Math.min(5, Math.floor(Math.log10(totalForks + 1) * 2));
  const followerBonus = profile.followers > 50 ? 5 : Math.floor(profile.followers / 10);

  return Math.min(100, Math.round(((starScore + forkScore + followerBonus) / 20) * 100));
};

// HIRING READINESS SCORE (15 points)
const calcHiringScore = (profile) => {
  let points = 0;
  if (profile.bio) points += 5;
  if (profile.blog) points += 5;
  if (profile.email) points += 5;

  return Math.round((points / 15) * 100);
};

// OVERALL SCORE (weighted)
const calcOverallScore = (scores) => {
  return Math.round(
    scores.activity * 0.25 +
    scores.codeQuality * 0.20 +
    scores.diversity * 0.20 +
    scores.community * 0.20 +
    scores.hiringReady * 0.15
  );
};

// GET LANGUAGE DISTRIBUTION
const getLanguageDistribution = (repos) => {
  const langCount = {};
  repos.forEach(r => {
    if (r.language) {
      langCount[r.language] = (langCount[r.language] || 0) + 1;
    }
  });

  const total = Object.values(langCount).reduce((a, b) => a + b, 0);
  return Object.entries(langCount)
    .map(([name, count]) => ({
      name,
      percent: Math.round((count / total) * 100)
    }))
    .sort((a, b) => b.percent - a.percent)
    .slice(0, 8);
};

// GET TOP REPOS
const getTopRepos = (repos) => {
  return repos
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6)
    .map(r => ({
      name: r.name,
      stars: r.stargazers_count,
      forks: r.forks_count,
      language: r.language,
      description: r.description,
      url: r.html_url
    }));
};

module.exports = {
  calcActivityScore,
  calcCodeQualityScore,
  calcDiversityScore,
  calcCommunityScore,
  calcHiringScore,
  calcOverallScore,
  getLanguageDistribution,
  getTopRepos
};
