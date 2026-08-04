const { registerUserService } = require("../services/authService");

const register = async (req, res, next) => {

    try {

        const user = await registerUserService(req.body);

        return res.status(201).json({

            success: true,

            message: "User Registered Successfully",

            data: user

        });

    } catch (error) {

        next(error);

    }

};

module.exports = {

    register

};