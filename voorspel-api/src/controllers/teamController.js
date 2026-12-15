const teamService = require('../services/teamService');

async function getTeams(req, res, next) {
  try {
    res.json(await teamService.getTeams());
  } catch (err) {
    next(err);
  }
}

module.exports = { getTeams };