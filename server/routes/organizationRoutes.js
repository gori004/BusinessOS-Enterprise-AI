const express = require("express");

const router = express.Router();

const organizationController = require("../controllers/organizationController");

console.log("Organization Controller:", organizationController);

const {
    createOrganization,
    getOrganizations,
    getOrganization,
    updateOrganization,
    deleteOrganization
} = organizationController;


/**
 * @swagger
 * tags:
 *   name: Organizations
 *   description: Organization Management APIs
 */


/**
 * @swagger
 * /organizations:
 *   post:
 *     summary: Create a new organization
 *     tags: [Organizations]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - businessType
 *               - email
 *               - phone
 *               - address
 *               - city
 *               - state
 *             properties:
 *               name:
 *                 type: string
 *                 example: ABC Technologies
 *               businessType:
 *                 type: string
 *                 example: Electronics
 *               email:
 *                 type: string
 *                 example: abc@test.com
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               address:
 *                 type: string
 *                 example: MG Road
 *               city:
 *                 type: string
 *                 example: Delhi
 *               state:
 *                 type: string
 *                 example: Delhi
 *               country:
 *                 type: string
 *                 example: India
 *     responses:
 *       201:
 *         description: Organization Created Successfully
 */
router.post("/", createOrganization);


/**
 * @swagger
 * /organizations:
 *   get:
 *     summary: Get all organizations
 *     tags: [Organizations]
 *     responses:
 *       200:
 *         description: Organization list fetched successfully
 */
router.get("/", getOrganizations);


/**
 * @swagger
 * /organizations/{id}:
 *   get:
 *     summary: Get organization by ID
 *     tags: [Organizations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Organization details
 */
router.get("/:id", getOrganization);


/**
 * @swagger
 * /organizations/{id}:
 *   put:
 *     summary: Update organization
 *     tags: [Organizations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Organization updated successfully
 */
router.put("/:id", updateOrganization);


/**
 * @swagger
 * /organizations/{id}:
 *   delete:
 *     summary: Delete organization
 *     tags: [Organizations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Organization deleted successfully
 */
router.delete("/:id", deleteOrganization);


module.exports = router;