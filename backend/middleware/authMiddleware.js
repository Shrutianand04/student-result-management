
const jwt = require('jsonwebtoken');

// Authentication Middleware
const authMiddleware = (req, res, next) => {
    try {
        // Get token from request header
        const authHeader = req.header('Authorization');

        if (!authHeader) {
            return res.status(401).json({
                message: 'Access Denied. No Token Provided'
            });
        }

        // Extract token from Bearer format
        const token = authHeader.startsWith('Bearer ')
            ? authHeader.split(' ')[1]
            : authHeader;

        // Verify JWT token
        const verified = jwt.verify(token, process.env.JWT_SECRET);

        // Store user information in request
        req.user = verified;

        next();

    } catch (error) {
        res.status(401).json({
            message: 'Invalid or Expired Token'
        });
    }
};

module.exports = authMiddleware;
