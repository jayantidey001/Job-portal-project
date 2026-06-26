const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhM2UxM2Q3YzI5MTlkNjM5ZjlhYTNlZCIsInJvbGUiOiJhcHBsaWNhbnQiLCJpYXQiOjE3ODI0NTMyOTQsImV4cCI6MTc4MzA1ODA5NH0.e9iO7NS4_XCtdcYMthgESazBr7uJHUYrVPVB9qpBkVc")) {
            return res.status(401).json({
                success: false,
                message: "Access denied."
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Invalid token."
        });
    }
};

module.exports = { protect };