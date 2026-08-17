const dashboardService =
    require("../services/dashboardService");


// =========================
// DASHBOARD
// =========================

const getDashboard =
    async (req, res, next) => {

        try {

            const dashboard =
                await dashboardService
                    .getDashboardService(
                        req.user.organization
                    );


            return res.status(200).json({

                success: true,

                data: dashboard

            });

        } catch (error) {

            next(error);

        }

    };


// =========================
// RECENT ACTIVITIES
// =========================

const getRecentActivities =
    async (req, res, next) => {

        try {

            const activities =
                await dashboardService
                    .getRecentActivitiesService(
                        req.user.organization
                    );


            return res.status(200).json({

                success: true,

                data: activities

            });

        } catch (error) {

            next(error);

        }

    };


module.exports = {

    getDashboard,

    getRecentActivities

};