const analyticsService = require("../services/salesAnalyticsService");

const getAnalytics = async (req, res, next) => {

    try {

        const analytics = await analyticsService.getSalesAnalyticsService(
            req.user.organization
        );

        res.status(200).json({
            success: true,
            data: analytics
        });

    } catch (error) {

        next(error);

    }

};

module.exports = {
    getAnalytics
};