const authService = require("../services/authService");

const register = async (req, res, next) => {

    try {

        const user = await authService.registerService(
            req.body
        );

        res.status(201).json({

            success: true,

            message: "User Registered Successfully",

            data: user

        });

    } catch (error) {

        next(error);

    }

};

const login = async (req, res, next) => {

    try {

        const result = await authService.loginService(

            req.body.email,

            req.body.password

        );

        res.json({

            success: true,

            token: result.token,

            user: result.user

        });

    } catch (error) {

        next(error);

    }

};

module.exports = {
    register,
    login
};