const express = require("express");

const router = express.Router();

const auth =
    require("../middleware/authMiddleware");

const {
    getLedger,
    getLedgerEntry
} = require("../controllers/ledgerController");


// ==========================================
// GET ALL LEDGER
// ==========================================

router.get(
    "/",
    auth,
    getLedger
);


// ==========================================
// GET LEDGER BY ID
// ==========================================

router.get(
    "/:id",
    auth,
    getLedgerEntry
);


module.exports = router;