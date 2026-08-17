const Sale = require("../models/Sale");
const Purchase = require("../models/Purchase");
const Expense = require("../models/Expense");

const getSalesReport = async (organization) => {
    return await Sale.find({ organization })
        .populate("customer")
        .populate("items.product");
};

const getPurchaseReport = async (organization) => {
    return await Purchase.find({ organization })
        .populate("supplier")
        .populate("items.product");
};

const getExpenseReport = async (organization) => {
    return await Expense.find({ organization });
};

module.exports = {
    getSalesReport,
    getPurchaseReport,
    getExpenseReport
};