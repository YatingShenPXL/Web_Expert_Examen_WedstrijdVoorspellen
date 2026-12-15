const Match = require('../models/Match');
const httpError = require('../utils/httpError');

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

module.exports = { getMatches };