const {
    createProduct,
    getAllProducts,
    getProductById
} = require("../repositories/productRepository");

const createProductService = async (data) => {
    return await createProduct(data);
};

const getProductsService = async (organizationId) => {
    return await getAllProducts(organizationId);
};

const getProductService = async (id) => {
    return await getProductById(id);
};

module.exports = {
    createProductService,
    getProductsService,
    getProductService
};