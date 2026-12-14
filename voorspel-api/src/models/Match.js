const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  homeTeam: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
  awayTeam: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
  kickoffTime: { type: Date, required: true },
  status: { type: String, enum: ['upcoming', 'finished'], default: 'upcoming' },
  homeScore: { type: Number, default: null },
  awayScore: { type: Number, default: null },
});

module.exports = mongoose.model('Match', matchSchema);