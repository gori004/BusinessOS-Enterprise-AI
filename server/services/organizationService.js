const organizationRepository = require("../repositories/organizationRepository");

const createOrganizationService = async (data) => {
    return await organizationRepository.createOrganization(data);
};

const getOrganizationsService = async () => {
    return await organizationRepository.getOrganizations();
};

const getOrganizationByIdService = async (id) => {
    return await organizationRepository.getOrganizationById(id);
};

const updateOrganizationService = async (id, data) => {
    return await organizationRepository.updateOrganization(id, data);
};

const deleteOrganizationService = async (id) => {
    return await organizationRepository.deleteOrganization(id);
};

module.exports = {
    createOrganizationService,
    getOrganizationsService,
    getOrganizationByIdService,
    updateOrganizationService,
    deleteOrganizationService
};