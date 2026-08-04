const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({

    organization: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required: true
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    phone: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        default: "",
        lowercase: true
    },

    address: {
        type: String,
        default: ""
    },

    gstNumber: {
        type: String,
        default: ""
    },

    openingBalance: {
        type: Number,
        default: 0
    },

    currentBalance: {
        type: Number,
        default: 0
    },

    isActive: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Customer", customerSchema);