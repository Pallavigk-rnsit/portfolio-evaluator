const Report = require('../models/Report');

const checkCache = async (req, res, next) => {
  try {
    const { username } = req.params;
    const cached = await Report.findOne({ username });

    if (cached) {
      const ageHours = (Date.now() - new Date(cached.cachedAt)) / 3600000;
      if (ageHours < 24) {
        return res.json({ success: true, data: cached, fromCache: true });
      }
    }
    next();
  } catch (error) {
    next();
  }
};

module.exports = checkCache;
