const mongoose = require("mongoose");

const purchaseRepository =
    require("../repositories/purchaseRepository");

const productRepository =
    require("../repositories/productRepository");

const supplierRepository =
    require("../repositories/supplierRepository");

const stockMovementRepository =
    require("../repositories/stockMovementRepository");

// =====================================================
// CREATE PURCHASE
// =====================================================

const createPurchaseService = async (data) => {

    const session =
        await mongoose.startSession();

    try {

        session.startTransaction();

        if (!data.organization) {
            throw new Error(
                "Organization is required"
            );
        }

        if (!data.supplier) {
            throw new Error(
                "Supplier is required"
            );
        }

        if (
            !Array.isArray(data.items) ||
            data.items.length === 0
        ) {
            throw new Error(
                "At least one purchase item is required"
            );
        }

        // -------------------------
// Generate unique invoice number
// -------------------------

const lastPurchase =
    await purchaseRepository.getLastPurchase(
        data.organization,
        session
    );

let nextNumber = 1001;

if (
    lastPurchase &&
    lastPurchase.invoiceNumber
) {

    const match =
        lastPurchase.invoiceNumber.match(
            /(\d+)$/
        );

    if (match) {

        nextNumber =
            Number(match[1]) + 1;

    }

}

let invoiceNumber =
    `PUR-${nextNumber}`;

// Make sure invoice number is globally unique
while (
    await purchaseRepository.invoiceNumberExists(
        invoiceNumber,
        session
    )
) {

    nextNumber += 1;

    invoiceNumber =
        `PUR-${nextNumber}`;

}

data.invoiceNumber =
    invoiceNumber;
        const purchase =
            await purchaseRepository.createPurchase(
                data,
                session
            );

        // Add stock
        for (const item of data.items) {

            await productRepository.increaseStock(
                item.product,
                Number(item.quantity),
                session
            );

            await stockMovementRepository.createStockMovement(
                {
                    organization:
                        data.organization,

                    product:
                        item.product,

                    type: "IN",

                    quantity:
                        Number(item.quantity),

                    reason: "Purchase",

                    createdBy:
                        data.createdBy
                },
                session
            );

        }

        // Supplier balance
        await supplierRepository.updateSupplierBalance(
            data.supplier,
            Number(data.totalAmount || 0),
            session
        );

        await session.commitTransaction();

        return purchase;

    } catch (error) {

        await session.abortTransaction();

        throw error;

    } finally {

        await session.endSession();

    }

};


// =====================================================
// GET PURCHASES
// =====================================================

const getPurchasesService = async (
    organization
) => {

    return await purchaseRepository.getPurchases(
        organization
    );

};


// =====================================================
// GET PURCHASE BY ID
// =====================================================

const getPurchaseByIdService = async (
    id,
    organization
) => {

    const purchase =
        await purchaseRepository.getPurchaseById(
            id,
            organization
        );

    if (!purchase) {

        throw new Error(
            "Purchase not found"
        );

    }

    return purchase;

};


// =====================================================
// UPDATE PURCHASE
// =====================================================

const updatePurchaseService = async (
    id,
    organization,
    data
) => {

    const session =
        await mongoose.startSession();

    try {

        session.startTransaction();

        const oldPurchase =
            await purchaseRepository.getPurchaseById(
                id,
                organization,
                session
            );

        if (!oldPurchase) {

            throw new Error(
                "Purchase not found"
            );

        }

        if (
            !Array.isArray(data.items) ||
            data.items.length === 0
        ) {

            throw new Error(
                "At least one purchase item is required"
            );

        }


        // -------------------------
        // Remove old stock
        // -------------------------

        for (
            const oldItem
            of oldPurchase.items
        ) {

            await productRepository.decreaseStock(
                oldItem.product,
                Number(oldItem.quantity),
                session
            );

        }


        // -------------------------
        // Remove old supplier balance
        // -------------------------

        await supplierRepository.updateSupplierBalance(
            oldPurchase.supplier?._id ||
            oldPurchase.supplier,
            -Number(
                oldPurchase.totalAmount || 0
            ),
            session
        );


        // -------------------------
        // Add new stock
        // -------------------------

        for (
            const newItem
            of data.items
        ) {

            await productRepository.increaseStock(
                newItem.product,
                Number(newItem.quantity),
                session
            );

            await stockMovementRepository.createStockMovement(
                {
                    organization,

                    product:
                        newItem.product,

                    type: "IN",

                    quantity:
                        Number(newItem.quantity),

                    // IMPORTANT:
                    // StockMovement schema allows "Purchase"
                    reason: "Purchase",

                    createdBy:
                        data.createdBy
                },
                session
            );

        }


        // -------------------------
        // Add new supplier balance
        // -------------------------

        await supplierRepository.updateSupplierBalance(
            data.supplier,
            Number(
                data.totalAmount || 0
            ),
            session
        );


        // -------------------------
        // Update purchase
        // -------------------------

        const updatedPurchase =
            await purchaseRepository.updatePurchase(
                id,
                organization,
                {
                    ...data,
                    organization
                },
                session
            );

        if (!updatedPurchase) {

            throw new Error(
                "Purchase update failed"
            );

        }


        await session.commitTransaction();


        return await purchaseRepository.getPurchaseById(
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
// DELETE PURCHASE
// =====================================================

const deletePurchaseService = async (
    id,
    organization
) => {

    const session =
        await mongoose.startSession();

    try {

        session.startTransaction();

        const purchase =
            await purchaseRepository.getPurchaseById(
                id,
                organization,
                session
            );

        if (!purchase) {

            throw new Error(
                "Purchase not found"
            );

        }


        // -------------------------
        // Remove stock
        // -------------------------

        for (
            const item
            of purchase.items
        ) {

            await productRepository.decreaseStock(
                item.product,
                Number(item.quantity),
                session
            );

        }


        // -------------------------
        // Remove supplier balance
        // -------------------------

        await supplierRepository.updateSupplierBalance(
            purchase.supplier?._id ||
            purchase.supplier,
            -Number(
                purchase.totalAmount || 0
            ),
            session
        );


        // -------------------------
        // Delete purchase
        // -------------------------

        await purchaseRepository.deletePurchase(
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

    createPurchaseService,

    getPurchasesService,

    getPurchaseByIdService,

    updatePurchaseService,

    deletePurchaseService

};