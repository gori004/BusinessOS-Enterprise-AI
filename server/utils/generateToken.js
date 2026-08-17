const jwt = require("jsonwebtoken");

const generateToken = (user) => {

    return jwt.sign(
        {
            id: user._id,
            role: user.role,
            organization:
                user.organization?._id ||
                user.organization
        },
        process.env.JWT_SECRET
    );

};

module.exports = generateToken;