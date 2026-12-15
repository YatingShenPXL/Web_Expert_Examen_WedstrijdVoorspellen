const Team = require('../models/Team');

async function getTeams() {
  return Team.find().sort({ name: 1 });
}

module.exports = { getTeams };