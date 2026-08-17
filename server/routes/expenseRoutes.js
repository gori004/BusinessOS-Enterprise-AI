const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
    createExpense,
    getExpenses,
    getExpense,
    updateExpense,
    deleteExpense
} = require("../controllers/expenseController");

// Create Expense
router.post(
    "/",
    auth,
    authorize("Admin", "Manager", "Accountant"),
    createExpense
);

// Get All Expenses
router.get(
    "/",
    auth,
    getExpenses
);

// Get Expense By ID
router.get(
    "/:id",
    auth,
    getExpense
);

// Update Expense
router.put(
    "/:id",
    auth,
    authorize("Admin", "Manager", "Accountant"),
    updateExpense
);

// Delete Expense
router.delete(
    "/:id",
    auth,
    authorize("Admin"),
    deleteExpense
);

module.exports = router;