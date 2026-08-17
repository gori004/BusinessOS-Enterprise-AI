const {
    getLedgerEntries,
    getLedgerEntryById
} = require("../repositories/ledgerRepository");

const getLedgerService = async (organization) => {

    return await getLedgerEntries(
        organization
    );

};

const getLedgerEntryByIdService = async (
    id,
    organization
) => {

    const entry =
        await getLedgerEntryById(
            id,
            organization
        );

    if (!entry) {

        throw new Error(
            "Ledger entry not found"
        );

    }

    return entry;

};

module.exports = {
    getLedgerService,
    getLedgerEntryByIdService
};