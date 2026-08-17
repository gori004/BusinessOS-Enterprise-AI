const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} = require("../repositories/productRepository");


// =========================
// CREATE
// =========================

const createProductService = async (
    productData
) => {

    return await createProduct(
        productData
    );

};


// =========================
// GET ALL
// =========================

const getProductsService = async (
    organization,
    page,
    limit,
    search
) => {

    return await getProducts(
        organization,
        page,
        limit,
        search
    );

};


// =========================
// GET BY ID
// =========================

const getProductByIdService = async (
    id
) => {

    const product =
        await getProductById(id);


    if (!product) {

        throw new Error(
            "Product not found"
        );

    }


    return product;

};


// =========================
// UPDATE
// =========================

const updateProductService = async (
    id,
    productData
) => {

    const product =
        await updateProduct(
            id,
            productData
        );


    if (!product) {

        throw new Error(
            "Product not found"
        );

    }


    return product;

};


// =========================
// DELETE
// =========================

const deleteProductService = async (
    id
) => {

    const product =
        await deleteProduct(id);


    if (!product) {

        throw new Error(
            "Product not found"
        );

    }


    return product;

};


module.exports = {

    createProductService,

    getProductsService,

    getProductByIdService,

    updateProductService,

    deleteProductService

};