 const Joi = require("joi");

const productSchema = Joi.object({

    name: Joi.string().trim().required(),

    sku: Joi.string().trim().required(),

    category: Joi.string().trim().required(),

    purchasePrice: Joi.number().min(0).required(),

    sellingPrice: Joi.number().min(0).required(),

    currentStock: Joi.number().min(0).required(),

    minimumStock: Joi.number().default(5),

    gst: Joi.number().default(18),

    brand: Joi.string().allow(""),

    barcode: Joi.string().allow(""),

    image: Joi.string().allow("")

});

module.exports = productSchema;