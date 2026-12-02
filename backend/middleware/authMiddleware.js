const jwt = require('jsonwebtoken');

// Authentication Middleware
const authMiddleware = (req, res, next) => {
    try {
        // Get token from request header
        const token = req.header('Authorization');

        if (!token) {
            return res.status(401).json({
                message: 'Access Denied. No Token Provided'
            });
        }

        // Verify JWT token
        const verified = jwt.verify(token, process.env.JWT_SECRET);

        // Store user information in request
        req.user = verified;

        // Move to next middleware or route
        next();

    } catch (error) {
        res.status(401).json({
            message: 'Invalid or Expired Token'
        });
    }
};

module.exports = authMiddleware;