const Joi = require("joi");

module.exports = Joi.object({

    name: Joi.string().required(),

    businessType: Joi.string().required(),

    email: Joi.string().email().required(),

    phone: Joi.string().required(),

    address: Joi.string().allow(""),

    city: Joi.string().allow(""),

    state: Joi.string().allow(""),

    country: Joi.string().allow("")

});