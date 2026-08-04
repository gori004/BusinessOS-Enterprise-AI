 const {
  createOrganizationService,
} = require("../services/organizationService");

const createOrganization = async (req, res) => {
  try {
    const organization = await createOrganizationService(req.body);

    return res.status(201).json({
      success: true,
      message: "Organization Created Successfully",
      data: organization,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createOrganization,
};