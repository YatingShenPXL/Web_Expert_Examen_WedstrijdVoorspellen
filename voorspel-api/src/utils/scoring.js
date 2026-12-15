function outcome(home, away) {
  if (home > away) return 'home'; //thuisploeg wint
  if (home < away) return 'away'; //bezoekende ploeg wint
  return 'draw';
}

function calculatePoints(prediction, result) {
  let points = 0;

  if (outcome(prediction.homeScore, prediction.awayScore) === outcome(result.homeScore, result.awayScore)) {
    points += 1;
  }

  if (prediction.homeScore === result.homeScore && prediction.awayScore === result.awayScore) {
    points += 2;
  }

  return points;
}

module.exports = { calculatePoints };