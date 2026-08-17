const {
    createOrganizationService,
    getOrganizationsService,
    getOrganizationByIdService,
    updateOrganizationService,
    deleteOrganizationService
} = require("../services/organizationService");

// Create
const createOrganization = async (req, res, next) => {
    try {
        const organization = await createOrganizationService(req.body);

        res.status(201).json({
            success: true,
            data: organization
        });

    } catch (error) {
        next(error);
    }
};

// Get All
const getOrganizations = async (req, res, next) => {
    try {
        const organizations = await getOrganizationsService();

        res.json({
            success: true,
            data: organizations
        });

    } catch (error) {
        next(error);
    }
};

// Get By ID
const getOrganization = async (req, res, next) => {
    try {
        const organization = await getOrganizationByIdService(req.params.id);

        res.json({
            success: true,
            data: organization
        });

    } catch (error) {
        next(error);
    }
};

// Update
const updateOrganization = async (req, res, next) => {
    try {
        const organization = await updateOrganizationService(
            req.params.id,
            req.body
        );

        res.json({
            success: true,
            data: organization
        });

    } catch (error) {
        next(error);
    }
};

// Delete
const deleteOrganization = async (req, res, next) => {
    try {
        await deleteOrganizationService(req.params.id);

        res.json({
            success: true,
            message: "Organization Deleted Successfully"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createOrganization,
    getOrganizations,
    getOrganization,
    updateOrganization,
    deleteOrganization
};