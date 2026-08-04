const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");

const {
    createProduct,
    getProducts
} = require("../controllers/productController");

router.post(
    "/",
    authMiddleware,
    authorize("Admin", "Manager"),
    createProduct
);

router.get(
    "/",
    authMiddleware,
    getProducts
);

module.exports = router;