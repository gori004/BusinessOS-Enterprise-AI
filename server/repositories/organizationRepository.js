const Organization = require("../models/Organization");

const createOrganization = async (organizationData) => {

    return await Organization.create(organizationData);

};

const getAllOrganizations = async () => {

    return await Organization.find();

};

module.exports = {

    createOrganization,

    getAllOrganizations

};