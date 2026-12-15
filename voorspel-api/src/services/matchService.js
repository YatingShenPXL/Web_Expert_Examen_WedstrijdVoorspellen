const mongoose = require('mongoose');
const Match = require('../models/Match');
const Prediction = require('../models/Prediction');
const httpError = require('../utils/httpError');
const validateScores = require('../utils/validateScores');
const { calculatePoints } = require('../utils/scoring');

const VALID_STATUSES = ['upcoming', 'finished'];

async function getMatches(status) {
  const filter = {};

  if (status !== undefined) {
    if (!VALID_STATUSES.includes(status)) {
      throw httpError(400, `Ongeldige status. Gebruik: ${VALID_STATUSES.join(', ')}`);
    }
    filter.status = status;
  }

  return Match.find(filter)
    .populate('homeTeam', 'name city')
    .populate('awayTeam', 'name city')
    .sort({ kickoffTime: 1 });
}

async function findMatchOr400(matchId) {
  if (!mongoose.isValidObjectId(matchId)) {
    throw httpError(400, 'Match bestaat niet');
  }
  const match = await Match.findById(matchId);
  if (!match) {
    throw httpError(400, 'Match bestaat niet');
  }
  return match;
}

// 6a
async function createPrediction(matchId, userId, body) {
  const { homeScore, awayScore } = validateScores(body);
  const match = await findMatchOr400(matchId);

  if (match.status !== 'upcoming' || match.kickoffTime <= new Date()) {
    throw httpError(400, 'Match is al gestart of afgelopen');
  }

  const existing = await Prediction.findOne({ match: match._id, user: userId });
  if (existing) {
    throw httpError(400, 'Je hebt al een voorspelling voor deze match');
  }

  try {
    return await Prediction.create({
      user: userId,
      match: match._id,
      homeScore,
      awayScore,
    });
  } catch (err) {
    if (err.code === 11000) {
      throw httpError(400, 'Je hebt al een voorspelling voor deze match');
    }
    throw err;
  }
}

// 6b
async function enterResult(matchId, body) {
  const result = validateScores(body);
  const match = await findMatchOr400(matchId);

  if (match.status === 'finished' || match.homeScore !== null) {
    throw httpError(400, 'Er is al een uitslag ingevoerd voor deze match');
  }

  // i. alle predictions ophalen
  const predictions = await Prediction.find({ match: match._id });

  // ii + iii. punten berekenen en opslaan
  if (predictions.length > 0) {
    await Prediction.bulkWrite(predictions.map((p) => ({
      updateOne: {
        filter: { _id: p._id },
        update: { $set: { points: calculatePoints(p, result) } },
      },
    })));
  }

  // iv. match afsluiten
  match.homeScore = result.homeScore;
  match.awayScore = result.awayScore;
  match.status = 'finished';
  await match.save();

  return { match, updatedPredictions: predictions.length };
}

module.exports = { getMatches, createPrediction, enterResult };