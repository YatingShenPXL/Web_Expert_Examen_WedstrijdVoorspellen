const jwt = require('jsonwebtoken');
const User = require('../models/User');
const httpError = require('../utils/httpError');

async function login(username, password) {
  if (!username || !password) {
    throw httpError(400, 'Username en wachtwoord zijn verplicht');
  }

  const user = await User.findOne({ username });
  if (!user || !(await user.comparePassword(password))) {
    throw httpError(401, 'Ongeldige inloggegevens');
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1h' },
  );

  return { token, user: { id: user._id, username: user.username, role: user.role } };
}

module.exports = { login };