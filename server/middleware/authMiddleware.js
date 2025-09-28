const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
      if (err) return res.sendStatus(403);
      req.user = user;
      next();
    });
  } else {
    res.sendStatus(401);
  }
};

// Restrict to admin
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') next();
  else res.sendStatus(403);
};

module.exports = { authenticateJWT, adminOnly };
