const {
    createPurchaseService,
    getPurchasesService,
    getPurchaseByIdService,
    updatePurchaseService,
    deletePurchaseService
} = require("../services/purchaseService");

// Create
const createPurchase = async (req, res, next) => {

    try {

        const purchase =
            await createPurchaseService({
                ...req.body,
                organization:
                    req.user.organization,
                createdBy:
                    req.user.id
            });

        res.status(201).json({
            success: true,
            data: purchase
        });

    } catch (error) {

        next(error);

    }

};

// Get All
const getPurchases = async (req, res, next) => {

    try {

        const purchases =
            await getPurchasesService(
                req.user.organization
            );

        res.json({
            success: true,
            data: purchases
        });

    } catch (error) {

        next(error);

    }

};

// Get By ID
const getPurchase = async (req, res, next) => {

    try {

        const purchase =
            await getPurchaseByIdService(
                req.params.id,
                req.user.organization
            );

        res.json({
            success: true,
            data: purchase
        });

    } catch (error) {

        next(error);

    }

};

// Update
const updatePurchase = async (req, res, next) => {

    try {

        const purchase =
            await updatePurchaseService(
                req.params.id,
                req.user.organization,
                {
                    ...req.body,
                    createdBy:
                        req.user.id
                }
            );

        res.json({
            success: true,
            data: purchase
        });

    } catch (error) {

        next(error);

    }

};

// Delete
const deletePurchase = async (req, res, next) => {

    try {

        await deletePurchaseService(
            req.params.id,
            req.user.organization
        );

        res.json({
            success: true,
            message:
                "Purchase Deleted Successfully"
        });

    } catch (error) {

        next(error);

    }

};

module.exports = {
    createPurchase,
    getPurchases,
    getPurchase,
    updatePurchase,
    deletePurchase
};