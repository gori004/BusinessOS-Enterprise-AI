 const Customer = require("../models/Customer");

// Create Customer
const createCustomer = async (data) => {

    return await Customer.create(data);

};

// Get All Customers
const getCustomers = async (organization) => {

    return await Customer.find({

        organization,

        isActive: true

    });

};

// Get Customer By ID
const getCustomerById = async (id) => {

    return await Customer.findById(id);

};

// Update Customer
const updateCustomer = async (id, data) => {

    return await Customer.findByIdAndUpdate(

        id,

        data,

        {
            new: true
        }

    );

};

// Delete Customer (Soft Delete)
const deleteCustomer = async (id) => {

    return await Customer.findByIdAndUpdate(

        id,

        {
            isActive: false
        },

        {
            new: true
        }

    );

};

// Update Due Balance
const updateCustomerBalance = async (id, amount) => {

    return await Customer.findByIdAndUpdate(

        id,

        {
            $inc: {
                currentBalance: amount
            }
        },

        {
            new: true
        }

    );

};

module.exports = {

    createCustomer,

    getCustomers,

    getCustomerById,

    updateCustomer,

    deleteCustomer,

    updateCustomerBalance

};