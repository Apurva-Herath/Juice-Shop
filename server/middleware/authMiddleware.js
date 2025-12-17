const jwt = require("jsonwebtoken");

// Middleware to verify token and optionally check for admin role
module.exports = function (req, res, next) {
    const token = req.header("Authorization");

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Access Denied. No token provided."
        });
    }

    try {
        // Remove 'Bearer ' prefix if present
        const cleanedToken = token.replace("Bearer ", "");
        const verifiedUser = jwt.verify(cleanedToken, process.env.JWT_SECRET);

        req.user = verifiedUser; // store user info (id + role)

        next();
    } catch (err) {
        res.status(400).json({
            success: false,
            message: "Invalid Token"
        });
    }
};

// Optional: Admin-only middleware
module.exports.isAdmin = function (req, res, next) {
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Access denied. Admins only."
        });
    }
    next();
};
