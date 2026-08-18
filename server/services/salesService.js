const mongoose = require("mongoose");

const Sale = require("../models/Sale");
const Product = require("../models/Product");

const {
    createSale,
    getSales,
    getSaleById,
    updateSale,
    deleteSale
} = require("../repositories/salesRepository");

const stockMovementRepository =
    require("../repositories/stockMovementRepository");

// =====================================================
// CREATE SALE
// =====================================================

const createSaleService = async (saleData) => {

    const session = await mongoose.startSession();

    try {

        session.startTransaction();

        // -------------------------
        // Validation
        // -------------------------

        if (!saleData.organization) {
            throw new Error(
                "Organization is required"
            );
        }

        if (!saleData.customer) {
            throw new Error(
                "Customer is required"
            );
        }

        if (
            !Array.isArray(saleData.items) ||
            saleData.items.length === 0
        ) {
            throw new Error(
                "At least one sale item is required"
            );
        }

        // -------------------------
        // Invoice Number
        // -------------------------
// -------------------------
// Generate unique invoice number
// -------------------------

const lastSale =
    await Sale.findOne({})
        .sort({
            createdAt: -1
        })
        .session(session);

let nextNumber = 1001;

if (
    lastSale &&
    lastSale.invoiceNumber
) {

    const match =
        lastSale.invoiceNumber.match(
            /(\d+)$/
        );

    if (match) {

        nextNumber =
            Number(match[1]) + 1;

    }
}

let invoiceNumber =
    `SAL-${nextNumber}`;

// Make sure invoice number is globally unique
while (
    await Sale.exists({
        invoiceNumber
    })
) {

    nextNumber += 1;

    invoiceNumber =
        `SAL-${nextNumber}`;
}

saleData.invoiceNumber =
    invoiceNumber;

        // -------------------------
        // Validate + Reduce Stock
        // -------------------------

        for (const item of saleData.items) {

            const product =
                await Product.findById(
                    item.product
                ).session(session);

            if (!product) {

                throw new Error(
                    `Product not found: ${item.product}`
                );

            }

            const quantity =
                Number(item.quantity);

            if (!Number.isFinite(quantity) || quantity <= 0) {

                throw new Error(
                    "Sale quantity must be greater than 0"
                );

            }

            const currentStock =
                Number(
                    product.currentStock || 0
                );

            if (currentStock < quantity) {

                throw new Error(
                    `Insufficient stock for product: ${product.name}`
                );

            }

            product.currentStock =
                currentStock - quantity;

            await product.save({
                session
            });

            await stockMovementRepository.createStockMovement(
                {
                    organization:
                        saleData.organization,

                    product:
                        item.product,

                    type: "OUT",

                    quantity,

                    reason: "Sale",

                    createdBy:
                        saleData.createdBy
                },
                session
            );

        }

        // -------------------------
        // Create Sale
        // -------------------------

        const sale =
            await createSale(
                saleData,
                session
            );

        await session.commitTransaction();

        return await getSaleById(
            sale._id,
            saleData.organization
        );

    } catch (error) {

        await session.abortTransaction();

        throw error;

    } finally {

        await session.endSession();

    }

};


// =====================================================
// GET ALL SALES
// =====================================================

const getSalesService = async (
    organization
) => {

    return await getSales(
        organization
    );

};


// =====================================================
// GET SALE BY ID
// =====================================================

const getSaleByIdService = async (
    id,
    organization
) => {

    const sale =
        await getSaleById(
            id,
            organization
        );

    if (!sale) {

        throw new Error(
            "Sale not found"
        );

    }

    return sale;

};


// =====================================================
// UPDATE SALE
// =====================================================

const updateSaleService = async (
    id,
    organization,
    data
) => {

    // =================================================
    // PAYMENT STATUS ONLY
    // =================================================

    const isPaymentOnlyUpdate =
        data.paymentStatus &&
        !data.items &&
        !data.customer &&
        data.totalAmount === undefined;

    if (isPaymentOnlyUpdate) {

        const updatedSale =
            await updateSale(
                id,
                organization,
                {
                    paymentStatus:
                        data.paymentStatus
                }
            );

        if (!updatedSale) {

            throw new Error(
                "Sale not found"
            );

        }

        return updatedSale;

    }


    // =================================================
    // FULL SALE UPDATE
    // =================================================

    const session =
        await mongoose.startSession();

    try {

        session.startTransaction();

        // -------------------------
        // Get old sale
        // -------------------------

        const oldSale =
            await getSaleById(
                id,
                organization,
                session
            );

        if (!oldSale) {

            throw new Error(
                "Sale not found"
            );

        }

        if (
            !Array.isArray(data.items) ||
            data.items.length === 0
        ) {

            throw new Error(
                "At least one sale item is required"
            );

        }

        // -------------------------
        // Restore old stock
        // -------------------------

        for (
            const oldItem
            of oldSale.items
        ) {

            const product =
                await Product.findById(
                    oldItem.product
                ).session(session);

            if (!product) {

                throw new Error(
                    `Product not found: ${oldItem.product}`
                );

            }

            product.currentStock =
                Number(
                    product.currentStock || 0
                ) +
                Number(
                    oldItem.quantity || 0
                );

            await product.save({
                session
            });

        }

        // -------------------------
        // Reduce new stock
        // -------------------------

        for (
            const newItem
            of data.items
        ) {

            const product =
                await Product.findById(
                    newItem.product
                ).session(session);

            if (!product) {

                throw new Error(
                    `Product not found: ${newItem.product}`
                );

            }

            const quantity =
                Number(newItem.quantity);

            if (!Number.isFinite(quantity) || quantity <= 0) {

                throw new Error(
                    "Sale quantity must be greater than 0"
                );

            }

            const currentStock =
                Number(
                    product.currentStock || 0
                );

            if (currentStock < quantity) {

                throw new Error(
                    `Insufficient stock for product: ${product.name}`
                );

            }

            product.currentStock =
                currentStock - quantity;

            await product.save({
                session
            });

            await stockMovementRepository.createStockMovement(
                {
                    organization,

                    product:
                        newItem.product,

                    type: "OUT",

                    quantity,

                    reason: "Sale",

                    createdBy:
                        data.createdBy
                },
                session
            );

        }

        // -------------------------
        // Update sale
        // -------------------------

        const updatedSale =
            await updateSale(
                id,
                organization,
                {
                    ...data,
                    organization
                },
                session
            );

        if (!updatedSale) {

            throw new Error(
                "Sale update failed"
            );

        }

        await session.commitTransaction();

        return await getSaleById(
            id,
            organization
        );

    } catch (error) {

        await session.abortTransaction();

        throw error;

    } finally {

        await session.endSession();

    }

};


// =====================================================
// DELETE SALE
// =====================================================

const deleteSaleService = async (
    id,
    organization
) => {

    const session =
        await mongoose.startSession();

    try {

        session.startTransaction();

        const sale =
            await getSaleById(
                id,
                organization,
                session
            );

        if (!sale) {

            throw new Error(
                "Sale not found"
            );

        }

        // -------------------------
        // Restore stock
        // -------------------------

        for (
            const item
            of sale.items
        ) {

            const product =
                await Product.findById(
                    item.product
                ).session(session);

            if (!product) {

                throw new Error(
                    `Product not found: ${item.product}`
                );

            }

            product.currentStock =
                Number(
                    product.currentStock || 0
                ) +
                Number(
                    item.quantity || 0
                );

            await product.save({
                session
            });

        }

        // -------------------------
        // Delete sale
        // -------------------------

        await deleteSale(
            id,
            organization,
            session
        );

        await session.commitTransaction();

        return true;

    } catch (error) {

        await session.abortTransaction();

        throw error;

    } finally {

        await session.endSession();

    }

};


// =====================================================
// EXPORT
// =====================================================

module.exports = {

    createSaleService,
    getSalesService,
    getSaleByIdService,
    updateSaleService,
    deleteSaleService

};