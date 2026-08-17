const bcrypt = require("bcryptjs");

const authRepository = require("../repositories/authRepository");

const generateToken = require("../utils/generateToken");

const registerService = async (data) => {

    const existingUser = await authRepository.findUserByEmail(
        data.email
    );

    if (existingUser) {
        throw new Error("Email already registered");
    }

    const hashedPassword = await bcrypt.hash(
        data.password,
        10
    );

    const user = await authRepository.createUser({

        ...data,

        password: hashedPassword

    });

    return user;
};

const loginService = async (email, password) => {

    const user = await authRepository.findUserByEmail(email);

    if (!user) {
        throw new Error("Invalid Email or Password");
    }

    const isMatch = await bcrypt.compare(
        password,
        user.password
    );

    if (!isMatch) {
        throw new Error("Invalid Email or Password");
    }

    return {
        user,
        token: generateToken(user)
    };
};

module.exports = {
    registerService,
    loginService
};