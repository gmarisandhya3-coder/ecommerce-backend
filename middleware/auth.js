const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {

    const authHeader = req.header("Authorization");

    if (!authHeader) {
        return res.status(401).json({
            message: "Access Denied. No Token Provided."
        });
    }

    try {

        // Supports both "Bearer <token>" and "<token>"
        const token = authHeader.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : authHeader;

        const verified = jwt.verify(token, "mysecretkey");

        req.user = verified;

        next();

    } catch (err) {

        res.status(401).json({
            message: "Invalid Token"
        });

    }

};

module.exports = auth;