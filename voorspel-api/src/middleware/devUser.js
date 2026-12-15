const User = require('../models/User');

// TIJDELIJK: vervangen door authenticate + authorize zodra JWT klaar is
async function devUser(req, res, next) {
  try {
    const username = req.headers['x-user'] || 'alice';
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: `Onbekende dev-user: ${username}` });
    }
    req.user = { id: user._id.toString(), role: user.role };
    return next();
  } catch (err) {
    return next(err);
  }
}

module.exports = devUser;