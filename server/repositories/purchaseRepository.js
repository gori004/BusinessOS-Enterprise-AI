const Purchase = require("../models/Purchase");

// =========================
// CREATE PURCHASE
// =========================

const createPurchase = async (data, session) => {

    const purchases = await Purchase.create(
        [data],
        { session }
    );

    return purchases[0];
};
// =========================
// CHECK INVOICE NUMBER
// =========================

const invoiceNumberExists = async (
    invoiceNumber,
    session
) => {

    let query =
        Purchase.exists({
            invoiceNumber
        });

    if (session) {

        query =
            query.session(session);

    }

    return await query;

};
// =========================
// GET ALL PURCHASES
// =========================

const getPurchases = async (organization) => {

    return await Purchase.find({
        organization
    })
        .populate(
            "supplier",
            "name email phone"
        )
        .populate(
            "items.product",
            "name sku purchasePrice sellingPrice currentStock minimumStock"
        )
        .sort({
            createdAt: -1
        });
};

// =========================
// GET PURCHASE BY ID
// =========================

const getPurchaseById = async (
    id,
    organization,
    session
) => {

    let query = Purchase.findOne({
        _id: id,
        organization
    })
        .populate(
            "supplier",
            "name email phone"
        )
        .populate(
            "items.product",
            "name sku purchasePrice sellingPrice currentStock minimumStock"
        );

    if (session) {
        query = query.session(session);
    }

    return await query;
};

// =========================
// UPDATE PURCHASE
// =========================

const updatePurchase = async (
    id,
    organization,
    data,
    session
) => {

    let query = Purchase.findOneAndUpdate(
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
        query = query.session(session);
    }

    return await query;
};

// =========================
// DELETE PURCHASE
// =========================

const deletePurchase = async (
    id,
    organization,
    session
) => {

    let query = Purchase.findOneAndDelete({
        _id: id,
        organization
    });

    if (session) {
        query = query.session(session);
    }

    return await query;
};

// =========================
// GET LAST PURCHASE
// =========================

const getLastPurchase = async (
    organization,
    session
) => {

    let query = Purchase.findOne({
        organization
    }).sort({
        createdAt: -1
    });

    if (session) {
        query = query.session(session);
    }

    return await query;
};

module.exports = {
    createPurchase,
    getPurchases,
    getPurchaseById,
    updatePurchase,
    deletePurchase,
    getLastPurchase,
    invoiceNumberExists
};