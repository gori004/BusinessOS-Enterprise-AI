const dashboardRepository =
    require("../repositories/dashboardRepository");


const getDashboardService =
    async (organization) => {

        return await dashboardRepository
            .getDashboardSummary(
                organization
            );

    };


const getRecentActivitiesService =
    async (organization) => {

        return await dashboardRepository
            .getRecentActivities(
                organization
            );

    };


module.exports = {

    getDashboardService,

    getRecentActivitiesService

};