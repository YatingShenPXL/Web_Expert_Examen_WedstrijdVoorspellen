const httpError = require('./httpError');

function isValidScore(value) {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0;
}

function validateScores(body) {
  const { homeScore, awayScore } = body || {};

  if (homeScore === undefined || awayScore === undefined) {
    throw httpError(400, 'homeScore en awayScore zijn verplicht');
  }
  if (!isValidScore(homeScore) || !isValidScore(awayScore)) {
    throw httpError(400, 'Scores moeten gehele getallen >= 0 zijn');
  }

  return { homeScore, awayScore };
}

module.exports = validateScores;