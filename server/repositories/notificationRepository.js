const Notification = require("../models/Notification");

const createNotification = async (data) => {
    return await Notification.create(data);
};

const getNotifications = async (organization) => {
    return await Notification.find({ organization })
        .sort({ createdAt: -1 });
};

const markAsRead = async (id) => {
    return await Notification.findByIdAndUpdate(
        id,
        { isRead: true },
        { new: true }
    );
};

module.exports = {
    createNotification,
    getNotifications,
    markAsRead
};