const playerService = require('../services/playerService');

async function getPredictions(req, res, next) {
  try {
    res.json(await playerService.getPredictions(req.user.id));
  } catch (err) {
    next(err);
  }
}

async function getRanking(req, res, next) {
  try {
    res.json(await playerService.getRanking(req.user.id));
  } catch (err) {
    next(err);
  }
}

module.exports = { getPredictions, getRanking };