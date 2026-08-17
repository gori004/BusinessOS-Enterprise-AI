const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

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

    sku: {
        type: String,
        required: true,
        unique: true,
        uppercase: true
    },
    image:{

type:String,

default:""

},

    barcode: {
        type: String,
        default: ""
    },

      category: {
    type: String,
    required: true,
    trim: true
},

    brand: {
        type: String,
        default: ""
    },

    purchasePrice: {
        type: Number,
        required: true
    },

    sellingPrice: {
        type: Number,
        required: true
    },

    currentStock: {
        type: Number,
        default: 0
    },

    minimumStock: {
        type: Number,
        default: 5
    },

    gst: {
        type: Number,
        default: 18
    },

    isActive: {
        type: Boolean,
        default: true
    }

},{
    timestamps:true
});

module.exports = mongoose.model("Product", productSchema);