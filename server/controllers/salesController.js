const {
    createSaleService,
    getSalesService,
    getSaleByIdService,
    updateSaleService,
    deleteSaleService
} = require("../services/salesService");

// =====================================================
// CREATE SALE
// =====================================================

const createSale = async (req, res, next) => {

    try {

        const sale =
            await createSaleService({

                ...req.body,

                organization:
                    req.user.organization,

                createdBy:
                    req.user.id

            });

        res.status(201).json({
            success: true,
            data: sale
        });

    } catch (error) {

        next(error);

    }

};


// =====================================================
// GET ALL SALES
// =====================================================

const getSales = async (req, res, next) => {

    try {

        const sales =
            await getSalesService(
                req.user.organization
            );

        res.status(200).json({
            success: true,
            data: sales
        });

    } catch (error) {

        next(error);

    }

};


// =====================================================
// GET SALE BY ID
// =====================================================

const getSale = async (req, res, next) => {

    try {

        const sale =
            await getSaleByIdService(
                req.params.id,
                req.user.organization
            );

        res.status(200).json({
            success: true,
            data: sale
        });

    } catch (error) {

        next(error);

    }

};


// =====================================================
// UPDATE SALE
// =====================================================

const updateSale = async (req, res, next) => {

    try {

        const sale =
            await updateSaleService(
                req.params.id,
                req.user.organization,
                {
                    ...req.body,
                    createdBy:
                        req.user.id
                }
            );

        res.status(200).json({
            success: true,
            data: sale
        });

    } catch (error) {

        next(error);

    }

};


// =====================================================
// DELETE SALE
// =====================================================

const deleteSale = async (req, res, next) => {

    try {

        await deleteSaleService(
            req.params.id,
            req.user.organization
        );

        res.status(200).json({
            success: true,
            message:
                "Sale Deleted Successfully"
        });

    } catch (error) {

        next(error);

    }

};


module.exports = {
    createSale,
    getSales,
    getSale,
    updateSale,
    deleteSale
};