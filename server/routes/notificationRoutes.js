const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    createNotification,
    getNotifications,
    markNotificationRead
} = require("../controllers/notificationController");

// Create Notification
router.post(
    "/",
    auth,
    createNotification
);

// Get Notifications
router.get(
    "/",
    auth,
    getNotifications
);

// Mark Notification As Read
router.put(
    "/:id/read",
    auth,
    markNotificationRead
);

module.exports = router;