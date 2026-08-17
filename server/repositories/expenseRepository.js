const Expense = require("../models/Expense");

// Create
const createExpense = async (data) => {
    return await Expense.create(data);
};

// Get All
const getExpenses = async (organization) => {
    return await Expense.find({
        organization
    });
};

// Get By ID
const getExpenseById = async (id) => {
    return await Expense.findById(id);
};

// Update
const updateExpense = async (id, data) => {
    return await Expense.findByIdAndUpdate(
        id,
        data,
        {
            new: true
        }
    );
};

// Delete
const deleteExpense = async (id) => {
    return await Expense.findByIdAndDelete(id);
};

module.exports = {
    createExpense,
    getExpenses,
    getExpenseById,
    updateExpense,
    deleteExpense
};