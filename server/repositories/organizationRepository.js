const Organization = require("../models/Organization");

const createOrganization = async (data) => {
    return await Organization.create(data);
};

const getOrganizations = async () => {
    return await Organization.find();
};

const getOrganizationById = async (id) => {
    return await Organization.findById(id);
};

const updateOrganization = async (id, data) => {
    return await Organization.findByIdAndUpdate(
        id,
        data,
        { new: true }
    );
};

const deleteOrganization = async (id) => {
    return await Organization.findByIdAndDelete(id);
};

module.exports = {
    createOrganization,
    getOrganizations,
    getOrganizationById,
    updateOrganization,
    deleteOrganization
};