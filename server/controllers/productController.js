const {
    createProductService,
    getProductsService,
    getProductService
} = require("../services/productService");

const createProduct = async (req, res, next) => {

    try {

        const product = await createProductService(req.body);

        return res.status(201).json({
            success: true,
            data: product
        });

    } catch (error) {
        next(error);
    }

};

const getProducts = async (req, res, next) => {

    try {

        const products = await getProductsService(req.user.organization);

        return res.status(200).json({
            success: true,
            data: products
        });

    } catch (error) {
        next(error);
    }

};

module.exports = {
    createProduct,
    getProducts
};