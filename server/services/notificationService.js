const {
    createNotification,
    getNotifications,
    markAsRead
} = require("../repositories/notificationRepository");

const createNotificationService = async (data) => {

    return await createNotification(data);

};

const getNotificationsService = async (organization) => {

    return await getNotifications(organization);

};
const markAsReadService = async (id) =>{
    return await markAsRead(id);
};

module.exports = {
    createNotificationService,
    getNotificationsService,
    markAsReadService
};