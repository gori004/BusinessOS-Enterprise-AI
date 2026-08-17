import api from "./api";


// ==========================================
// GET ALL LEDGER
// ==========================================

export const getLedger = async () => {

    const response =
        await api.get("/ledger");

    return response.data;

};


// ==========================================
// GET LEDGER BY ID
// ==========================================

export const getLedgerById = async (id) => {

    const response =
        await api.get(
            `/ledger/${id}`
        );

    return response.data;

};