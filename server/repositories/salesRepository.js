const Sale = require("../models/Sale");

// =====================================================
// CREATE SALE
// =====================================================

const createSale = async (
    data,
    session
) => {

    const sales =
        await Sale.create(
            [data],
            {
                session
            }
        );

    return sales[0];

};


// =====================================================
// GET ALL SALES
// =====================================================

const getSales = async (
    organization
) => {

    return await Sale.find({
        organization
    })
        .populate(
            "customer",
            "name email phone"
        )
        .populate(
            "items.product",
            "name sku sellingPrice currentStock minimumStock"
        )
        .sort({
            createdAt: -1
        });

};


// =====================================================
// GET SALE BY ID
// =====================================================

const getSaleById = async (
    id,
    organization,
    session
) => {

    let query =
        Sale.findOne({
            _id: id,
            organization
        })
            .populate(
                "customer",
                "name email phone"
            )
            .populate(
                "items.product",
                "name sku sellingPrice currentStock minimumStock"
            );

    if (session) {

        query =
            query.session(session);

    }

    return await query;

};


// =====================================================
// UPDATE SALE
// =====================================================

const updateSale = async (
    id,
    organization,
    data,
    session
) => {

    let query =
        Sale.findOneAndUpdate(
            {
                _id: id,
                organization
            },
            data,
            {
                new: true,
                runValidators: true
            }
        );

    if (session) {

        query =
            query.session(session);

    }

    return await query;

};


// =====================================================
// DELETE SALE
// =====================================================

const deleteSale = async (
    id,
    organization,
    session
) => {

    let query =
        Sale.findOneAndDelete({
            _id: id,
            organization
        });

    if (session) {

        query =
            query.session(session);

    }

    return await query;

};


module.exports = {

    createSale,
    getSales,
    getSaleById,
    updateSale,
    deleteSale

};