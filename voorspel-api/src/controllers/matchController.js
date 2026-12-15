const matchService = require('../services/matchService');

async function getMatches(req, res, next) {
  try {
    const matches = await matchService.getMatches(req.query.status);
    res.json(matches);
  } catch (err) {
    next(err);
  }
}

module.exports = { getMatches };