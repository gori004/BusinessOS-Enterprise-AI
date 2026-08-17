const Joi = require("joi");

exports.registerSchema = Joi.object({

    organization: Joi.string().required(),

    fullName: Joi.string().required(),

    email: Joi.string().email().required(),

    password: Joi.string().min(6).required(),

    role: Joi.string().required()

});

exports.loginSchema = Joi.object({

    email: Joi.string().email().required(),

    password: Joi.string().required()

});