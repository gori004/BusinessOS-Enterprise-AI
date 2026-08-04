const Product = require("../models/Product");

const createProduct = async (productData) => {
    return await Product.create(productData);
};

const getAllProducts = async (organizationId) => {
    return await Product.find({
        organization: organizationId
    }).populate("category");
};

const getProductById = async (id) => {
    return await Product.findById(id).populate("category");
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById
};