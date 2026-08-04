 const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const {
    findUserByEmail,
    createUser,
} = require("../repositories/authRepository");

// Register
const registerUserService = async (userData) => {

    const existingUser = await findUserByEmail(userData.email);

    if (existingUser) {
        throw new Error("Email already exists");
    }

    userData.password = await bcrypt.hash(userData.password, 10);

    return await createUser(userData);
};

// Login
const loginUserService = async ({ email, password }) => {

    const user = await findUserByEmail(email);

    if (!user) {
        throw new Error("Invalid Email or Password");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error("Invalid Email or Password");
    }

    const token = jwt.sign(
        {
            id: user._id,
            role: user.role,
            organization: user.organization
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );

    return {
        token,
        user
    };
};

module.exports = {
    registerUserService,
    loginUserService
};