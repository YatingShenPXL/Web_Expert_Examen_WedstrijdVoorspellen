const authService = require('../services/authService');

async function login(req, res, next) {
  try {
    const { username, password } = req.body || {};
    res.json(await authService.login(username, password));
  } catch (err) {
    next(err);
  }
}

function me(req, res) {
  res.json(req.user);
}

module.exports = { login, me };