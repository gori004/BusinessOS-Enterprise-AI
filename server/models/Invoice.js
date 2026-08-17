const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema({

    organization: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required: true
    },

    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer",
        required: true
    },

    sale: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sale",
        required: true
    },

    invoiceNumber: {
        type: String,
        required: true,
        unique: true
    },

    totalAmount: {
        type: Number,
        required: true
    },

    paymentStatus: {
        type: String,
        enum: ["Paid", "Pending", "Partial"],
        default: "Pending"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Invoice", invoiceSchema);