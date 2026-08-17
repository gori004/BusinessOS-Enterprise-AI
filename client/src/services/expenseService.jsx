import api from "./api";

// =========================
// GET ALL EXPENSES
// =========================

export const getExpenses = async () => {

    const response =
        await api.get("/expenses");

    return response.data;
};


// =========================
// GET EXPENSE BY ID
// =========================

export const getExpenseById = async (id) => {

    const response =
        await api.get(`/expenses/${id}`);

    return response.data;
};


// =========================
// CREATE EXPENSE
// =========================

export const createExpense = async (data) => {

    const response =
        await api.post("/expenses", data);

    return response.data;
};


// =========================
// UPDATE EXPENSE
// =========================

export const updateExpense = async (
    id,
    data
) => {

    const response =
        await api.put(
            `/expenses/${id}`,
            data
        );

    return response.data;
};


// =========================
// DELETE EXPENSE
// =========================

export const deleteExpense = async (id) => {

    const response =
        await api.delete(
            `/expenses/${id}`
        );

    return response.data;
};