const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  match: { type: mongoose.Schema.Types.ObjectId, ref: 'Match', required: true },
  homeScore: { type: Number, required: true, min: 0 }, //Ploeg die eigen station speelt
  awayScore: { type: Number, required: true, min: 0 }, //Bezoekende ploeg (Andere partij)
  points: { type: Number, default: null },
}, { timestamps: true });

predictionSchema.index({ user: 1, match: 1 }, { unique: true });

module.exports = mongoose.model('Prediction', predictionSchema);