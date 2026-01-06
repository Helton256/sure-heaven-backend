// authMiddleware.js
// Middleware for authentication

const authMiddleware = (req, res, next) => {
  // Placeholder for authentication logic
  console.log('Auth middleware triggered');
  next();
};

module.exports = authMiddleware;