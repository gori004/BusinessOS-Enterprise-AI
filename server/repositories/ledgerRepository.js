const Ledger = require("../models/Ledger");


// ==========================================
// CREATE
// ==========================================

const createLedgerEntry = async (data) => {

    return await Ledger.create(data);

};


// ==========================================
// GET ALL
// ==========================================

const getLedgerEntries = async (
    organization
) => {

    return await Ledger.find({
        organization
    })
        .populate(
            "createdBy",
            "name email"
        )
        .sort({
            createdAt: -1
        });

};


// ==========================================
// GET BY ID
// ==========================================

const getLedgerEntryById = async (
    id,
    organization
) => {

    return await Ledger.findOne({
        _id: id,
        organization
    })
        .populate(
            "createdBy",
            "name email"
        );

};


// ==========================================
// UPDATE
// ==========================================

const updateLedgerEntry = async (
    reference,
    organization,
    data
) => {

    return await Ledger.findOneAndUpdate(

        {
            reference,
            organization
        },

        data,

        {
            new: true,
            runValidators: true
        }

    );

};


// ==========================================
// DELETE
// ==========================================

const deleteLedgerEntry = async (
    reference,
    organization
) => {

    return await Ledger.findOneAndDelete({
        reference,
        organization
    });

};


// ==========================================
// EXPORT
// ==========================================

module.exports = {

    createLedgerEntry,

    getLedgerEntries,

    getLedgerEntryById,

    updateLedgerEntry,

    deleteLedgerEntry

};