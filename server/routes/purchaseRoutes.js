const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
    createPurchase,
    getPurchases,
    getPurchase,
    updatePurchase,
    deletePurchase
} = require("../controllers/purchaseController");


// =====================================================
// CREATE PURCHASE
// Admin + Manager
// =====================================================

router.post(
    "/",
    auth,
    authorize("Admin", "Manager"),
    createPurchase
);


// =====================================================
// GET ALL PURCHASES
// Admin + Manager + Accountant
// =====================================================

router.get(
    "/",
    auth,
    authorize(
        "Admin",
        "Manager",
        "Accountant"
    ),
    getPurchases
);


// =====================================================
// GET PURCHASE BY ID
// Admin + Manager + Accountant
// =====================================================

router.get(
    "/:id",
    auth,
    authorize(
        "Admin",
        "Manager",
        "Accountant"
    ),
    getPurchase
);


// =====================================================
// UPDATE PURCHASE
// Admin + Manager
// =====================================================

router.put(
    "/:id",
    auth,
    authorize("Admin", "Manager"),
    updatePurchase
);


// =====================================================
// DELETE PURCHASE
// Admin Only
// =====================================================

router.delete(
    "/:id",
    auth,
    authorize("Admin"),
    deletePurchase
);


module.exports = router;