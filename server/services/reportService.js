const reportRepository = require("../repositories/reportRepository");

const getSalesReportService = async (organization) => {
    return await reportRepository.getSalesReport(organization);
};

const getPurchaseReportService = async (organization) => {
    return await reportRepository.getPurchaseReport(organization);
};

const getExpenseReportService = async (organization) => {
    return await reportRepository.getExpenseReport(organization);
};

module.exports = {
    getSalesReportService,
    getPurchaseReportService,
    getExpenseReportService
};