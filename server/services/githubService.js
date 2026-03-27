const { Octokit } = require('octokit');

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN
});

// Get basic profile info
const getUserProfile = async (username) => {
  const { data } = await octokit.rest.users.getByUsername({ username });
  return data;
};

// Get all public repos
const getUserRepos = async (username) => {
  const { data } = await octokit.rest.repos.listForUser({
    username,
    per_page: 100,
    sort: 'updated'
  });
  return data;
};

// Get recent public events (for activity/commits)
const getUserEvents = async (username) => {
  const { data } = await octokit.rest.activity.listPublicEventsForUser({
    username,
    per_page: 100
  });
  return data;
};

// Get repo contents (to check for tests folder)
const getRepoContents = async (owner, repo) => {
  try {
    const { data } = await octokit.rest.repos.getContent({
      owner,
      repo,
      path: ''
    });
    return data;
  } catch (error) {
    return [];
  }
};

module.exports = {
  getUserProfile,
  getUserRepos,
  getUserEvents,
  getRepoContents
};
