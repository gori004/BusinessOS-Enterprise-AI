const {
    createExpense,
    getExpenses,
    getExpenseById,
    updateExpense,
    deleteExpense
} = require("../repositories/expenseRepository");

const {
    createLedgerEntry,
    updateLedgerEntry,
    deleteLedgerEntry
} = require("../repositories/ledgerRepository");


// ==========================================
// CREATE EXPENSE
// ==========================================

const createExpenseService = async (data) => {

    const expense = await createExpense(data);

    await createLedgerEntry({

        organization: data.organization,

        type: "Expense",

        amount: Number(data.amount),

        description: data.title,

        reference: String(expense._id),

        createdBy: data.createdBy

    });

    return expense;
};


// ==========================================
// GET ALL EXPENSES
// ==========================================

const getExpensesService = async (organization) => {

    return await getExpenses(
        organization
    );

};


// ==========================================
// GET EXPENSE BY ID
// ==========================================

const getExpenseByIdService = async (id) => {

    const expense =
        await getExpenseById(id);

    if (!expense) {

        throw new Error(
            "Expense not found"
        );

    }

    return expense;

};


// ==========================================
// UPDATE EXPENSE
// ==========================================

const updateExpenseService = async (
    id,
    data
) => {

    const expense =
        await getExpenseById(id);

    if (!expense) {

        throw new Error(
            "Expense not found"
        );

    }


    const updatedExpense =
        await updateExpense(
            id,
            data
        );


    // Update corresponding ledger entry
    const updatedLedgerEntry = await updateLedgerEntry(

        String(id),

        expense.organization,

        {
            amount: Number(
                data.amount ??
                expense.amount
            ),

            description:
                data.title ??
                expense.title

        }

    );

    if (!updatedLedgerEntry) {
        throw new Error(
            "Expense was updated, but its ledger entry could not be synchronized"
        );
    }


    return updatedExpense;

};


// ==========================================
// DELETE EXPENSE
// ==========================================

const deleteExpenseService = async (id) => {

    const expense =
        await getExpenseById(id);

    if (!expense) {

        throw new Error(
            "Expense not found"
        );

    }


    // Delete corresponding ledger entry
    await deleteLedgerEntry(
        String(id)
    );


    // Delete expense
    return await deleteExpense(id);

};


// ==========================================
// EXPORTS
// ==========================================

module.exports = {

    createExpenseService,

    getExpensesService,

    getExpenseByIdService,

    updateExpenseService,

    deleteExpenseService

};