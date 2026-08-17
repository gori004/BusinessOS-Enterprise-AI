const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    getAnalytics
} = require("../controllers/salesAnalyticsController");

/**
 * @swagger
 * tags:
 *   name: Analytics
 *   description: Sales Analytics APIs
 */

/**
 * @swagger
 * /analytics:
 *   get:
 *     summary: Get sales analytics
 *     description: Returns sales analytics for the logged-in user's organization.
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sales analytics fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal Server Error
 */
router.get(
    "/",
    auth,
    getAnalytics
);

module.exports = router;