const matchService = require('../services/matchService');

async function getMatches(req, res, next) {
  try {
    const matches = await matchService.getMatches(req.query.status);
    res.json(matches);
  } catch (err) {
    next(err);
  }
}

async function createPrediction(req, res, next) {
  try {
    const prediction = await matchService.createPrediction(req.params.id, req.user.id, req.body);
    res.status(201).json(prediction);
  } catch (err) {
    next(err);
  }
}

async function enterResult(req, res, next) {
  try {
    const result = await matchService.enterResult(req.params.id, req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = { getMatches, createPrediction, enterResult };