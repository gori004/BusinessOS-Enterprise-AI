const invoiceService = require("../services/invoiceService");

const getInvoices = async (req, res, next) => {

    try {

        const invoices =
            await invoiceService.getInvoicesService(
                req.user.organization
            );

        res.json({
            success: true,
            data: invoices
        });

    } catch (error) {

        next(error);

    }

};

const generateInvoice = async (req, res, next) => {

    try {

        await invoiceService.generateInvoiceService(
            req.params.id,
            res
        );

    } catch (error) {

        next(error);

    }

};

module.exports = {
    getInvoices,
    generateInvoice
};