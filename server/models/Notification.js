const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({

    organization: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required: true
    },

    title: {
        type: String,
        required: true,
    },

    message: {
        type: String,
        required: true
    },
    isRead:{
        type:Boolean,
        default:true
    },
},{
    timestamps:true
            });
   

module.exports = mongoose.model(
    "Notification",
    notificationSchema
);