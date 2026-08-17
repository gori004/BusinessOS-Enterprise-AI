const {
    getDashboardSummary,
    getRecentActivities
} = require("../repositories/dashboardRepository");

const getDashboardService = async (organization) => {
    return await getDashboardSummary(organization);
};

const getRecentActivitiesService = async (organization) => {
    return await getRecentActivities(organization);
};

module.exports = {
    getDashboardService,
    getRecentActivitiesService
};