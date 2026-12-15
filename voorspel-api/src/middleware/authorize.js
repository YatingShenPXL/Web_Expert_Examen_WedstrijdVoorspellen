function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Geen toegang voor deze rol' });
    }
    return next();
  };
}

module.exports = authorize;