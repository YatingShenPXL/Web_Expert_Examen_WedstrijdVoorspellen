require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Team = require('./models/Team');
const Match = require('./models/Match');
const Prediction = require('./models/Prediction');
const { calculatePoints } = require('./utils/scoring');

function daysFromNow(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(20, 0, 0, 0);
  return date;
}

async function seed() {
  await connectDB();

  // 1. Alles leegmaken
  await Promise.all([
    User.deleteMany({}),
    Team.deleteMany({}),
    Match.deleteMany({}),
    Prediction.deleteMany({}),
  ]);

  // 2. Users (create = pre-save hook = gehashte wachtwoorden)
  const [admin, alice, bob] = await User.create([
    { username: 'admin', password: 'admin123', role: 'admin' },
    { username: 'alice', password: 'alice123', role: 'player' },
    { username: 'bob', password: 'bob123', role: 'player' },
  ]);

  // 3. Teams
  const [brugge, anderlecht, genk, gent, antwerp, standard] = await Team.insertMany([
    { name: 'Club Brugge', city: 'Brugge' },
    { name: 'Anderlecht', city: 'Brussel' },
    { name: 'KRC Genk', city: 'Genk' },
    { name: 'KAA Gent', city: 'Gent' },
    { name: 'Royal Antwerp', city: 'Antwerpen' },
    { name: 'Standard Luik', city: 'Luik' },
  ]);

  // 4. Matches: 3 afgelopen + 4 toekomstige
  const [m1, m2, m3, m4, m5] = await Match.insertMany([
    { homeTeam: brugge._id, awayTeam: anderlecht._id, kickoffTime: daysFromNow(-14), status: 'finished', homeScore: 2, awayScore: 1 },
    { homeTeam: genk._id, awayTeam: gent._id, kickoffTime: daysFromNow(-7), status: 'finished', homeScore: 1, awayScore: 1 },
    { homeTeam: antwerp._id, awayTeam: standard._id, kickoffTime: daysFromNow(-3), status: 'finished', homeScore: 0, awayScore: 2 },
    { homeTeam: anderlecht._id, awayTeam: genk._id, kickoffTime: daysFromNow(3) },
    { homeTeam: gent._id, awayTeam: brugge._id, kickoffTime: daysFromNow(5) },
    { homeTeam: standard._id, awayTeam: antwerp._id, kickoffTime: daysFromNow(10) },
    { homeTeam: brugge._id, awayTeam: genk._id, kickoffTime: daysFromNow(14) },
  ]);

  // 5. Predictions
  const raw = [
    { user: alice._id, match: m1, homeScore: 2, awayScore: 1 },
    { user: alice._id, match: m2, homeScore: 0, awayScore: 1 },
    { user: alice._id, match: m3, homeScore: 1, awayScore: 2 },
    { user: bob._id, match: m1, homeScore: 1, awayScore: 0 },
    { user: bob._id, match: m2, homeScore: 2, awayScore: 2 },
    { user: bob._id, match: m3, homeScore: 0, awayScore: 2 },
    { user: alice._id, match: m4, homeScore: 1, awayScore: 1 },
    { user: bob._id, match: m5, homeScore: 0, awayScore: 3 },
  ];

  const predictions = raw.map((p) => ({
    user: p.user,
    match: p.match._id,
    homeScore: p.homeScore,
    awayScore: p.awayScore,
    points: p.match.status === 'finished' ? calculatePoints(p, p.match) : null,
  }));

  await Prediction.insertMany(predictions);

  console.log(`Seed klaar: admin=${admin.username}, players=${alice.username}, ${bob.username}`);
}

seed()
  .catch((err) => {
    console.error('Seed mislukt', err);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());