const mongoose = require("mongoose");

const organizationSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true,
        trim: true
    },

    businessType: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    phone: {
        type: String,
        required: true
    },

    address: {
        type: String,
        default: ""
    },

    city: {
        type: String,
        default: ""
    },

    state: {
        type: String,
        default: ""
    },

    country: {
        type: String,
        default: "India"
    },

    currency: {
        type: String,
        default: "INR"
    },

    isActive: {
        type: Boolean,
        default: true
    }

},
{
    timestamps: true
});

module.exports = mongoose.model(
    "Organization",
    organizationSchema
);