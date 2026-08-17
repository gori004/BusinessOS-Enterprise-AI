 const {
    createCustomerService,
    getCustomersService,
    getCustomerByIdService,
    updateCustomerService,
    deleteCustomerService
} = require("../services/customerService");

// Create
const createCustomer = async (req, res, next) => {

    try {

        const customer = await createCustomerService({
            ...req.body,
            organization: req.user.organization
        });

        res.status(201).json({
            success: true,
            data: customer
        });

    } catch (error) {
        next(error);
    }

};

// Get All
const getCustomers = async (req, res, next) => {

    try {

        const customers = await getCustomersService(
            req.user.organization
        );

        res.json({
            success: true,
            data: customers
        });

    } catch (error) {
        next(error);
    }

};

// Get By ID
const getCustomer = async (req, res, next) => {

    try {

        const customer = await getCustomerByIdService(
            req.params.id
        );

        res.json({
            success: true,
            data: customer
        });

    } catch (error) {
        next(error);
    }

};

// Update
const updateCustomer = async (req, res, next) => {

    try {

        const customer = await updateCustomerService(
            req.params.id,
            req.body
        );

        res.json({
            success: true,
            data: customer
        });

    } catch (error) {
        next(error);
    }

};

// Delete
const deleteCustomer = async (req, res, next) => {

    try {

        await deleteCustomerService(req.params.id);

        res.json({
            success: true,
            message: "Customer Deleted Successfully"
        });

    } catch (error) {
        next(error);
    }

};

module.exports = {
    createCustomer,
    getCustomers,
    getCustomer,
    updateCustomer,
    deleteCustomer
};