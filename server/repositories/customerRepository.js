const Customer = require("../models/Customer");

const createCustomer = async (data) => {

    return await Customer.create(data);

};

const getCustomers = async (organization) => {

    return await Customer.find({

        organization,

        isActive: true

    });

};

module.exports = {

    createCustomer,

    getCustomers

};