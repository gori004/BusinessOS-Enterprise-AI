const analyticsRepository = require("../repositories/salesAnalyticsRepository");

const getSalesAnalyticsService = async (organization) => {

    return await analyticsRepository.getSalesAnalytics(
        organization
    );

};

module.exports = {
    getSalesAnalyticsService
};