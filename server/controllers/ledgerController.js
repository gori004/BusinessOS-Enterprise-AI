const {
    getLedgerService,
    getLedgerEntryByIdService
} = require("../services/ledgerService");

// ==========================================
// GET ALL LEDGER ENTRIES
// ==========================================

const getLedger = async (req, res, next) => {

    try {

        const ledger =
            await getLedgerService(
                req.user.organization
            );

        res.status(200).json({
            success: true,
            data: ledger
        });

    } catch (error) {

        next(error);

    }

};

// ==========================================
// GET LEDGER ENTRY BY ID
// ==========================================

const getLedgerEntry = async (req, res, next) => {

    try {

        const entry =
            await getLedgerEntryByIdService(
                req.params.id,
                req.user.organization
            );

        res.status(200).json({
            success: true,
            data: entry
        });

    } catch (error) {

        next(error);

    }

};

module.exports = {
    getLedger,
    getLedgerEntry
};