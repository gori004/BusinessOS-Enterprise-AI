 const {
    createSupplierService,
    getSuppliersService,
    getSupplierByIdService,
    updateSupplierService,
    deleteSupplierService
} = require("../services/supplierService");

// Create
const createSupplier = async (req, res, next) => {

    try {

        const supplier = await createSupplierService({

            ...req.body,

            organization: req.user.organization

        });

        res.status(201).json({

            success: true,

            data: supplier

        });

    } catch (error) {

        next(error);

    }

};

// Get All
const getSuppliers = async (req, res, next) => {

    try {

        const suppliers = await getSuppliersService(

            req.user.organization

        );

        res.status(200).json({

            success: true,

            data: suppliers

        });

    } catch (error) {

        next(error);

    }

};

// Get By Id
const getSupplier = async (req, res, next) => {

    try {

        const supplier = await getSupplierByIdService(

            req.params.id

        );

        res.status(200).json({

            success: true,

            data: supplier

        });

    } catch (error) {

        next(error);

    }

};

// Update
const updateSupplier = async (req, res, next) => {

    try {

        const supplier = await updateSupplierService(

            req.params.id,

            req.body

        );

        res.status(200).json({

            success: true,

            data: supplier

        });

    } catch (error) {

        next(error);

    }

};

// Delete
const deleteSupplier = async (req, res, next) => {

    try {

        await deleteSupplierService(req.params.id);

        res.status(200).json({

            success: true,

            message: "Supplier Deleted"

        });

    } catch (error) {

        next(error);

    }

};

module.exports = {

    createSupplier,

    getSuppliers,

    getSupplier,

    updateSupplier,

    deleteSupplier

};