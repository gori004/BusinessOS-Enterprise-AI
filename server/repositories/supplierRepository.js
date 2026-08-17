const Supplier = require("../models/Supplier");


// =========================
// CREATE SUPPLIER
// =========================

const createSupplier = async (data) => {

    return await Supplier.create(data);

};


// =========================
// GET SUPPLIERS
// =========================

const getSuppliers = async (organization) => {

    return await Supplier.find({
        organization,
        isActive: true
    });

};


// =========================
// GET SUPPLIER BY ID
// =========================

const getSupplierById = async (id) => {

    return await Supplier.findById(id);

};


// =========================
// UPDATE SUPPLIER
// =========================

const updateSupplier = async (
    id,
    data
) => {

    return await Supplier.findByIdAndUpdate(
        id,
        data,
        {
            new: true,
            runValidators: true
        }
    );

};


// =========================
// DELETE SUPPLIER
// =========================

const deleteSupplier = async (id) => {

    return await Supplier.findByIdAndUpdate(
        id,
        {
            isActive: false
        },
        {
            new: true
        }
    );

};


// =========================
// UPDATE SUPPLIER BALANCE
// =========================

const updateSupplierBalance = async (
    id,
    amount,
    session
) => {

    return await Supplier.findByIdAndUpdate(
        id,
        {
            $inc: {
                currentBalance:
                    Number(amount)
            }
        },
        {
            new: true,
            runValidators: true,
            session
        }
    );

};


module.exports = {

    createSupplier,

    getSuppliers,

    getSupplierById,

    updateSupplier,

    deleteSupplier,

    updateSupplierBalance

};