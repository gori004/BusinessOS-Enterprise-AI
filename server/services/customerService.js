 const {
    createCustomer,
    getCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
} = require("../repositories/customerRepository");

// Create
const createCustomerService = async (data) => {
    return await createCustomer(data);
};

// Get All
const getCustomersService = async (organization) => {
    return await getCustomers(organization);
};

// Get By ID
const getCustomerByIdService = async (id) => {
    return await getCustomerById(id);
};

// Update
const updateCustomerService = async (id, data) => {
    return await updateCustomer(id, data);
};

// Delete
const deleteCustomerService = async (id) => {
    return await deleteCustomer(id);
};

module.exports = {
    createCustomerService,
    getCustomersService,
    getCustomerByIdService,
    updateCustomerService,
    deleteCustomerService
};