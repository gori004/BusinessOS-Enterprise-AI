const User = require("../models/User");

const createUser = async (data) => {
    return await User.create(data);
};

const findUserByEmail = async (email) => {
    return await User.findOne({ email })
        .populate("organization");
};

const findUserById = async (id) => {
    return await User.findById(id)
        .populate("organization");
};

module.exports = {
    createUser,
    findUserByEmail,
    findUserById
};