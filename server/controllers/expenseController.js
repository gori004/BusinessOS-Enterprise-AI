 const {
    createExpenseService,
    getExpensesService,
    getExpenseByIdService,
    updateExpenseService,
    deleteExpenseService
} = require("../services/expenseService");

// Create
const createExpense = async (req, res, next) => {

    try {

        const expense = await createExpenseService({

            ...req.body,

            organization: req.user.organization,

            createdBy: req.user.id

        });

        res.status(201).json({
            success: true,
            data: expense
        });

    } catch (error) {
        next(error);
    }

};

// Get All
const getExpenses = async (req, res, next) => {

    try {

        const expenses = await getExpensesService(
            req.user.organization
        );

        res.status(200).json({
            success: true,
            data: expenses
        });

    } catch (error) {
        next(error);
    }

};

// Get By ID
const getExpense = async (req, res, next) => {

    try {

        const expense = await getExpenseByIdService(
            req.params.id
        );

        res.status(200).json({
            success: true,
            data: expense
        });

    } catch (error) {
        next(error);
    }

};

// Update
const updateExpense = async (req, res, next) => {

    try {

        const expense = await updateExpenseService(
            req.params.id,
            req.body
        );

        res.status(200).json({
            success: true,
            data: expense
        });

    } catch (error) {
        next(error);
    }

};

// Delete
const deleteExpense = async (req, res, next) => {

    try {

        await deleteExpenseService(req.params.id);

        res.status(200).json({
            success: true,
            message: "Expense Deleted Successfully"
        });

    } catch (error) {
        next(error);
    }

};

module.exports = {
    createExpense,
    getExpenses,
    getExpense,
    updateExpense,
    deleteExpense
};