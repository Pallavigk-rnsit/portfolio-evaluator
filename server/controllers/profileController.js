const Report = require('../models/Report');
const { getUserProfile, getUserRepos, getUserEvents } = require('../services/githubService');
const {
  calcActivityScore,
  calcCodeQualityScore,
  calcDiversityScore,
  calcCommunityScore,
  calcHiringScore,
  calcOverallScore,
  getLanguageDistribution,
  getTopRepos
} = require('../services/scoringService');

// GET /api/profile/:username
const getProfile = async (req, res, next) => {
  try {
    const { username } = req.params;

    // Check cache first
    const cached = await Report.findOne({ username });
    if (cached) {
      const ageHours = (Date.now() - new Date(cached.cachedAt)) / 3600000;
      if (ageHours < 24) {
        console.log(`✅ Returning cached report for ${username}`);
        return res.json({ success: true, data: cached, fromCache: true });
      }
    }

    // Fetch fresh data from GitHub
    console.log(`🔍 Fetching GitHub data for ${username}`);
    const [profile, repos, events] = await Promise.all([
      getUserProfile(username),
      getUserRepos(username),
      getUserEvents(username)
    ]);

    // Calculate all scores
    const activity = calcActivityScore(events);
    const codeQuality = await calcCodeQualityScore(repos);
    const diversity = calcDiversityScore(repos);
    const community = calcCommunityScore(profile, repos);
    const hiringReady = calcHiringScore(profile);

    const scores = {
      activity,
      codeQuality,
      diversity,
      community,
      hiringReady,
      overall: calcOverallScore({ activity, codeQuality, diversity, community, hiringReady })
    };

    const reportData = {
      username,
      avatarUrl: profile.avatar_url,
      name: profile.name,
      bio: profile.bio,
      followers: profile.followers,
      publicRepos: profile.public_repos,
      scores,
      topRepos: getTopRepos(repos),
      languages: getLanguageDistribution(repos),
      shareUrl: `${process.env.CLIENT_URL}/report/${username}`,
      cachedAt: new Date(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
    };

    // Save to MongoDB (upsert)
    const report = await Report.findOneAndUpdate(
      { username },
      reportData,
      { upsert: true, new: true }
    );

    res.json({ success: true, data: report, fromCache: false });

  } catch (error) {
    if (error.status === 404) {
      return res.status(404).json({
        success: false,
        message: `GitHub user "${req.params.username}" not found`
      });
    }
    next(error);
  }
};

// GET /api/profile/:username/cached
const getCachedProfile = async (req, res, next) => {
  try {
    const { username } = req.params;
    const cached = await Report.findOne({ username });

    if (!cached) {
      return res.status(404).json({
        success: false,
        message: 'No cached report found'
      });
    }

    res.json({ success: true, data: cached });
  } catch (error) {
    next(error);
  }
};

// GET /api/compare?u1=:u1&u2=:u2
const compareProfiles = async (req, res, next) => {
  try {
    const { u1, u2 } = req.query;

    if (!u1 || !u2) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both u1 and u2 query params'
      });
    }

    const [report1, report2] = await Promise.all([
      Report.findOne({ username: u1 }),
      Report.findOne({ username: u2 })
    ]);

    res.json({
      success: true,
      data: { user1: report1, user2: report2 }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, getCachedProfile, compareProfiles };
