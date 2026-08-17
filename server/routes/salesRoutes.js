const express = require("express");

const router = express.Router();

const auth =
    require("../middleware/authMiddleware");

const authorize =
    require("../middleware/roleMiddleware");

const {
    createSale,
    getSales,
    getSale,
    updateSale,
    deleteSale
} = require("../controllers/salesController");


// =====================================================
// CREATE SALE
// Admin + Manager + Salesman
// =====================================================

router.post(
    "/",
    auth,
    authorize(
        "Admin",
        "Manager",
        "Salesman"
    ),
    createSale
);


// =====================================================
// GET ALL SALES
// Admin + Manager + Salesman + Accountant
// =====================================================

router.get(
    "/",
    auth,
    authorize(
        "Admin",
        "Manager",
        "Salesman",
        "Accountant"
    ),
    getSales
);


// =====================================================
// GET SALE BY ID
// Admin + Manager + Salesman + Accountant
// =====================================================

router.get(
    "/:id",
    auth,
    authorize(
        "Admin",
        "Manager",
        "Salesman",
        "Accountant"
    ),
    getSale
);


// =====================================================
// UPDATE SALE
// Admin + Manager
// =====================================================

router.put(
    "/:id",
    auth,
    authorize(
        "Admin",
        "Manager"
    ),
    updateSale
);


// =====================================================
// DELETE SALE
// Admin Only
// =====================================================

router.delete(
    "/:id",
    auth,
    authorize("Admin"),
    deleteSale
);


module.exports = router;