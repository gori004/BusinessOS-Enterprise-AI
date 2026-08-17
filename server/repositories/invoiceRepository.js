const Sale = require("../models/Sale");

const getInvoices = async (organization) => {
    return await Sale.find({ organization })
        .populate("customer")
        .sort({ createdAt: -1 });
};

const getInvoiceById = async (id) => {
    return await Sale.findById(id)
        .populate("customer")
        .populate("items.product");
};

module.exports = {
    getInvoices,
    getInvoiceById
};