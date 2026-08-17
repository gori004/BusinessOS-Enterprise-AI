const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");
const validate = require("../middleware/validationMiddleware");

const productSchema = require("../validators/productValidator");

const {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Product Management APIs
 */

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - sku
 *               - category
 *               - purchasePrice
 *               - sellingPrice
 *             properties:
 *               name:
 *                 type: string
 *                 example: Dell Laptop
 *               sku:
 *                 type: string
 *                 example: DELL001
 *               category:
 *                 type: string
 *                 example: Electronics
 *               purchasePrice:
 *                 type: number
 *                 example: 45000
 *               sellingPrice:
 *                 type: number
 *                 example: 50000
 *               currentStock:
 *                 type: number
 *                 example: 10
 *               minimumStock:
 *                 type: number
 *                 example: 5
 *               gst:
 *                 type: number
 *                 example: 18
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Product created successfully
 */
router.post(
    "/",
    auth,
    authorize("Admin", "Manager"),
    upload.single("image"),
    validate(productSchema),
    createProduct
);

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Product list fetched successfully
 */
router.get(
    "/",
    auth,
    authorize("Admin", "Manager", "Salesman", "Accountant"),
    getProducts
);

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get product by ID
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product details
 */
router.get(
    "/:id",
    auth,
    authorize("Admin", "Manager", "Salesman", "Accountant"),
    getProduct
);

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Update product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               purchasePrice:
 *                 type: number
 *               sellingPrice:
 *                 type: number
 *               currentStock:
 *                 type: number
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Product updated successfully
 */
router.put(
    "/:id",
    auth,
    authorize("Admin", "Manager"),
    upload.single("image"),
    updateProduct
);

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Delete product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product deleted successfully
 */
router.delete(
    "/:id",
    auth,
    authorize("Admin"),
    deleteProduct
);

module.exports = router;