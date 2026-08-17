const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
    createCustomer,
    getCustomers,
    getCustomer,
    updateCustomer,
    deleteCustomer
} = require("../controllers/customerController");

// Create Customer
router.post(
    "/",
    auth,
    authorize("Admin", "Manager", "Salesman"),
    createCustomer
);

// Get All Customers
router.get(
    "/",
    auth,
    getCustomers
);

// Get Customer By ID
router.get(
    "/:id",
    auth,
    getCustomer
);

// Update Customer
router.put(
    "/:id",
    auth,
    authorize("Admin", "Manager"),
    updateCustomer
);

// Delete Customer
router.delete(
    "/:id",
    auth,
    authorize("Admin"),
    deleteCustomer
);

module.exports = router;