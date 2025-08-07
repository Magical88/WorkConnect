exports.verifyEmployer = function (req, res, next) {
  if (req.user && req.user.role === 'employer') {
    return next();
  }
  return res.status(403).json({ msg: 'Access denied. Employer only.' });
};

exports.verifyAdmin = function (req, res, next) {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ msg: 'Access denied. Admin only.' });
};
