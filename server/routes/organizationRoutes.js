const express = require("express");

const router = express.Router();
const validateOrganization = require("../validators/organizationValidator");

const {

    createOrganization

} = require("../controllers/organizationController");

 router.post(

    "/",

    validateOrganization,

    createOrganization

);

module.exports = router;