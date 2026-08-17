const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    getSalesReport,
    getPurchaseReport,
    getExpenseReport
} = require("../controllers/reportController");

/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: Business Reports APIs
 */

/**
 * @swagger
 * /reports/sales:
 *   get:
 *     summary: Get sales report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sales report fetched successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
    "/sales",
    auth,
    getSalesReport
);

/**
 * @swagger
 * /reports/purchases:
 *   get:
 *     summary: Get purchase report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Purchase report fetched successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
    "/purchases",
    auth,
    getPurchaseReport
);

/**
 * @swagger
 * /reports/expenses:
 *   get:
 *     summary: Get expense report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Expense report fetched successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
    "/expenses",
    auth,
    getExpenseReport
);

module.exports = router;