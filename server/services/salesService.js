const mongoose = require("mongoose");

const Sale = require("../models/Sale");

const {
    createSale,
    getSales,
    getSaleById,
    updateSale,
    deleteSale
} = require("../repositories/salesRepository");

const productRepository =
    require("../repositories/productRepository");

const stockMovementRepository =
    require("../repositories/stockMovementRepository");


// =====================================================
// CREATE SALE
// =====================================================

const createSaleService = async (saleData) => {

    const session =
        await mongoose.startSession();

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

        const lastSale =
            await Sale.findOne({
                organization:
                    saleData.organization
            })
                .sort({
                    createdAt: -1
                })
                .session(session);

        let invoiceNumber = "SAL-1001";

        if (
            lastSale &&
            lastSale.invoiceNumber
        ) {

            const match =
                lastSale.invoiceNumber.match(
                    /(\d+)$/
                );

            if (match) {

                const lastNumber =
                    Number(match[1]);

                invoiceNumber =
                    `SAL-${lastNumber + 1}`;

            }

        }

        saleData.invoiceNumber =
            invoiceNumber;

        // -------------------------
        // Check + Reduce Stock
        // -------------------------

        for (
            const item
            of saleData.items
        ) {

            const product =
                await productRepository.getProductById(
                    item.product,
                    session
                );

            if (!product) {

                throw new Error(
                    `Product not found: ${item.product}`
                );

            }

            const quantity =
                Number(item.quantity);

            if (quantity <= 0) {

                throw new Error(
                    "Sale quantity must be greater than 0"
                );

            }

            const currentStock =
                Number(
                    product.currentStock || 0
                );

            if (
                currentStock < quantity
            ) {

                throw new Error(
                    `Insufficient stock for product: ${product.name}`
                );

            }

            await productRepository.decreaseStock(
                item.product,
                quantity,
                session
            );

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
    // PAYMENT STATUS ONLY UPDATE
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
        // Get Old Sale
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
        // Restore Old Stock
        // -------------------------

        for (
            const oldItem
            of oldSale.items
        ) {

            await productRepository.increaseStock(
                oldItem.product,
                Number(oldItem.quantity),
                session
            );

        }

        // -------------------------
        // Reduce New Stock
        // -------------------------

        for (
            const newItem
            of data.items
        ) {

            const product =
                await productRepository.getProductById(
                    newItem.product,
                    session
                );

            if (!product) {

                throw new Error(
                    `Product not found: ${newItem.product}`
                );

            }

            const quantity =
                Number(newItem.quantity);

            if (quantity <= 0) {

                throw new Error(
                    "Sale quantity must be greater than 0"
                );

            }

            const currentStock =
                Number(
                    product.currentStock || 0
                );

            if (
                currentStock < quantity
            ) {

                throw new Error(
                    `Insufficient stock for product: ${product.name}`
                );

            }

            await productRepository.decreaseStock(
                newItem.product,
                quantity,
                session
            );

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
        // Update Sale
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

        // -------------------------
        // Get Sale
        // -------------------------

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
        // Restore Stock
        // -------------------------

        for (
            const item
            of sale.items
        ) {

            await productRepository.increaseStock(
                item.product,
                Number(item.quantity),
                session
            );

        }

        // -------------------------
        // Delete Sale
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