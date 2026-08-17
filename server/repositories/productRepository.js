const Product = require("../models/Product");


// =========================
// CREATE PRODUCT
// =========================

const createProduct = async (data) => {

    return await Product.create(data);

};


// =========================
// GET PRODUCTS
// Pagination + Search
// =========================

const getProducts = async (
    organization,
    page = 1,
    limit = 10,
    search = ""
) => {

    const skip =
        (page - 1) * limit;


    // Organization filter
    const filter = {
        organization
    };


    // Search
    if (search && search.trim() !== "") {

        filter.$or = [

            {
                name: {
                    $regex: search,
                    $options: "i"
                }
            },

            {
                sku: {
                    $regex: search,
                    $options: "i"
                }
            },

            {
                category: {
                    $regex: search,
                    $options: "i"
                }
            },

            {
                brand: {
                    $regex: search,
                    $options: "i"
                }
            }

        ];

    }


    // Get total
    const total =
        await Product.countDocuments(
            filter
        );


    // Get products
    const products =
        await Product.find(filter)
            .sort({
                createdAt: -1
            })
            .skip(skip)
            .limit(limit);


    return {

        total,

        products

    };

};


// =========================
// GET PRODUCT BY ID
// =========================

const getProductById = async (id) => {

    return await Product.findById(id);

};


// =========================
// UPDATE PRODUCT
// =========================

const updateProduct = async (
    id,
    data
) => {

    return await Product.findByIdAndUpdate(
        id,
        data,
        {
            new: true,
            runValidators: true
        }
    );

};


// =========================
// DELETE PRODUCT
// =========================

const deleteProduct = async (id) => {

    return await Product.findByIdAndDelete(id);

};


// =========================
// INCREASE STOCK
// =========================

const increaseStock = async (
    productId,
    quantity,
    session
) => {

    const product =
        await Product.findByIdAndUpdate(
            productId,
            {
                $inc: {
                    currentStock:
                        Number(quantity)
                }
            },
            {
                new: true,
                runValidators: true,
                session
            }
        );


    if (!product) {

        throw new Error(
            "Product not found"
        );

    }


    return product;

};


// =========================
// DECREASE STOCK
// =========================

const decreaseStock = async (
    productId,
    quantity,
    session
) => {

    const product =
        await Product.findById(
            productId
        ).session(session);


    if (!product) {

        throw new Error(
            "Product not found"
        );

    }


    if (
        Number(product.currentStock) <
        Number(quantity)
    ) {

        throw new Error(
            `Insufficient stock for product: ${product.name}`
        );

    }


    product.currentStock =
        Number(product.currentStock) -
        Number(quantity);


    await product.save({
        session
    });


    return product;

};


module.exports = {

    createProduct,

    getProducts,

    getProductById,

    updateProduct,

    deleteProduct,

    increaseStock,

    decreaseStock

};