const mongoose = require('mongoose');
const Prediction = require('../models/Prediction');
const User = require('../models/User');
const httpError = require('../utils/httpError');

async function getPredictions(userId) {
  return Prediction.find({ user: userId })
    .populate({
      path: 'match',
      populate: [
        { path: 'homeTeam', select: 'name' },
        { path: 'awayTeam', select: 'name' },
      ],
    })
    .sort({ createdAt: -1 });
}

async function getRanking(userId) {
  const rows = await User.aggregate([
    { $match: { role: 'player' } },
    {
      $lookup: {
        from: 'predictions',
        localField: '_id',
        foreignField: 'user',
        as: 'predictions',
      },
    },
    {
      $project: {
        username: 1,
        totalPoints: { $sum: '$predictions.points' },
        predictionCount: { $size: '$predictions' },
      },
    },
    { $sort: { totalPoints: -1, username: 1 } },
  ]);

  // Posities toekennen: gelijke punten = gelijke positie (1, 2, 2, 4)
  let position = 0;
  const ranking = rows.map((row, index) => {
    if (index === 0 || row.totalPoints !== rows[index - 1].totalPoints) {
      position = index + 1;
    }
    return { position, ...row };
  });

  const me = ranking.find((r) => r._id.equals(new mongoose.Types.ObjectId(userId)));
  if (!me) {
    throw httpError(404, 'Speler niet gevonden de ranking');
  }

  return { me, ranking };
}

module.exports = { getPredictions, getRanking };