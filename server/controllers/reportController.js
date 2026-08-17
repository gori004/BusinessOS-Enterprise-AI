const reportService = require("../services/reportService");

// Sales Report
const getSalesReport = async (req, res, next) => {
    try {

        const report = await reportService.getSalesReportService(
            req.user.organization
        );

        res.json({
            success: true,
            data: report
        });

    } catch (error) {
        next(error);
    }
};

// Purchase Report
const getPurchaseReport = async (req, res, next) => {
    try {

        const report = await reportService.getPurchaseReportService(
            req.user.organization
        );

        res.json({
            success: true,
            data: report
        });

    } catch (error) {
        next(error);
    }
};

// Expense Report
const getExpenseReport = async (req, res, next) => {
    try {

        const report = await reportService.getExpenseReportService(
            req.user.organization
        );

        res.json({
            success: true,
            data: report
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getSalesReport,
    getPurchaseReport,
    getExpenseReport
};