const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    getDashboard,
    getRecentActivities
} = require("../controllers/dashboardController");

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Business Dashboard APIs
 */

/**
 * @swagger
 * /dashboard:
 *   get:
 *     summary: Get dashboard summary
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard summary fetched successfully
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
 *                   properties:
 *                     totalSales:
 *                       type: number
 *                       example: 10
 *                     totalSalesAmount:
 *                       type: number
 *                       example: 500000
 *                     paidSales:
 *                       type: number
 *                       example: 350000
 *                     pendingSales:
 *                       type: number
 *                       example: 100000
 *                     partialSales:
 *                       type: number
 *                       example: 50000
 *                     totalPurchases:
 *                       type: number
 *                       example: 8
 *                     totalPurchaseAmount:
 *                       type: number
 *                       example: 300000
 *                     totalExpenses:
 *                       type: number
 *                       example: 15
 *                     totalExpenseAmount:
 *                       type: number
 *                       example: 75000
 *                     netBusinessAmount:
 *                       type: number
 *                       example: 125000
 *                     lowStockProducts:
 *                       type: array
 *                       items:
 *                         type: object
 *       401:
 *         description: Unauthorized
 */
router.get(
    "/",
    auth,
    getDashboard
);

/**
 * @swagger
 * /dashboard/activities:
 *   get:
 *     summary: Get recent dashboard activities
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Recent activities fetched successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
    "/recent-activities",
    auth,
    getRecentActivities
);

module.exports = router;