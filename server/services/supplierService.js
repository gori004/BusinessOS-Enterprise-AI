const {
    createSupplier,
    getSuppliers,
    getSupplierById,
    updateSupplier,
    deleteSupplier
} = require("../repositories/supplierRepository");

// Create Supplier
const createSupplierService = async (supplierData) => {

    const suppliers = await getSuppliers(supplierData.organization);

    const exists = suppliers.find(
        supplier => supplier.phone === supplierData.phone
    );

    if (exists) {
        throw new Error("Supplier phone already exists");
    }

    supplierData.currentBalance =
        supplierData.openingBalance || 0;

    return await createSupplier(supplierData);
};

// Get All Suppliers
const getSuppliersService = async (organizationId) => {

    return await getSuppliers(organizationId);

};

// Get Supplier By ID
const getSupplierByIdService = async (id) => {

    return await getSupplierById(id);

};

// Update Supplier
const updateSupplierService = async (id, supplierData) => {

    return await updateSupplier(id, supplierData);

};

// Delete Supplier
const deleteSupplierService = async (id) => {

    return await deleteSupplier(id);

};

module.exports = {

    createSupplierService,

    getSuppliersService,

    getSupplierByIdService,

    updateSupplierService,

    deleteSupplierService

};