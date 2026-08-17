const {
    createNotificationService,
    getNotificationsService,
    markAsReadService
} = require("../services/notificationService");

const createNotification = async (req, res, next) => {

    try {

         

        const organization =
            req.user?.organization?._id ||
            req.user?.organization;
 

        if (!organization) {

            return res.status(400).json({
                success: false,
                message: "User organization not found. Please login again."
            });

        }

        const notification = await createNotificationService({

            ...req.body,

            organization

        });

        res.status(201).json({

            success: true,

            data: notification

        });

    } catch (error) {

        next(error);

    }

};

const getNotifications = async (req, res, next) => {

    try {

        const organization =
            req.user?.organization?._id ||
            req.user?.organization;

        const notifications =
            await getNotificationsService(organization);

        res.status(200).json({

            success: true,

            data: notifications

        });

    } catch (error) {

        next(error);

    }

};

const markNotificationRead = async (req, res, next) => {

    try {

        const notification =
            await markAsReadService(req.params.id);

        res.json({

            success: true,

            data: notification

        });

    } catch (error) {

        next(error);

    }

};

module.exports = {

    createNotification,
    getNotifications,
    markNotificationRead

};