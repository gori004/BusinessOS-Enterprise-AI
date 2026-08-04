const {

    createOrganization

} = require("../repositories/organizationRepository");

const createOrganizationService = async (organizationData) => {

    return await createOrganization(organizationData);

};

module.exports = {

    createOrganizationService

};