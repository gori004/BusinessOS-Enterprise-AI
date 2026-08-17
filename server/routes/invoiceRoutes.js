const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    getInvoices,
    generateInvoice
} = require("../controllers/invoiceController");

/**
 * @swagger
 * tags:
 *   name: Invoices
 *   description: Invoice Management APIs
 */

/**
 * @swagger
 * /invoices:
 *   get:
 *     summary: Get all invoices
 *     tags: [Invoices]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Invoices fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *       401:
 *         description: Unauthorized
 */
router.get(
    "/",
    auth,
    getInvoices
);

/**
 * @swagger
 * /invoices/{id}:
 *   get:
 *     summary: Generate invoice PDF
 *     tags: [Invoices]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Invoice or Sale ID
 *         schema:
 *           type: string
 *           example: 6a72fc0d1d4072c28803f106
 *     responses:
 *       200:
 *         description: Invoice PDF generated successfully
 *         content:
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Invoice not found
 */
router.get(
    "/:id",
    auth,
    generateInvoice
);

module.exports = router;