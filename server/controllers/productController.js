 const {
    createProductService,
    getProductsService,
    getProductByIdService,
    updateProductService,
    deleteProductService
} = require("../services/productService");

// Create Product
 // Create Product
const createProduct = async (req, res, next) => {

    try {

        const productData = {

            ...req.body,

            organization: req.user.organization,

            image: req.file ? req.file.filename : ""

        };

        const product = await createProductService(productData);

        return res.status(201).json({

            success: true,

            data: product

        });

    } catch (error) {

        next(error);

    }

};

// Get All Products (Pagination + Search)
const getProducts = async (req, res, next) => {

    try {

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || "";

        const result = await getProductsService(
            req.user.organization,
            page,
            limit,
            search
        );

        return res.status(200).json({
            success: true,
            total: result.total,
            page,
            pages: Math.ceil(result.total / limit),
            data: result.products
        });

    } catch (error) {
        next(error);
    }

};

// Get Product By ID
const getProduct = async (req, res, next) => {

    try {

        const product = await getProductByIdService(req.params.id);

        return res.status(200).json({
            success: true,
            data: product
        });

    } catch (error) {
        next(error);
    }

};

// Update Product
const updateProduct = async (req, res, next) => {

    try {

        const productData = {
            ...req.body
        };

        if (req.file) {
            productData.image = req.file.filename;
        }

        const product = await updateProductService(
            req.params.id,
            productData
        );

        return res.status(200).json({
            success: true,
            data: product
        });

    } catch (error) {
        next(error);
    }

};

// Delete Product
const deleteProduct = async (req, res, next) => {

    try {

        await deleteProductService(req.params.id);

        return res.status(200).json({
            success: true,
            message: "Product Deleted Successfully"
        });

    } catch (error) {
        next(error);
    }

};

module.exports = {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct
};