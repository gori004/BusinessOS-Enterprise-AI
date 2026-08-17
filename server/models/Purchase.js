const mongoose = require("mongoose");

const purchaseSchema = new mongoose.Schema({

    organization:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Organization",
        required:true
    },

    supplier:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Supplier",
        required:true
    },

    invoiceNumber:{
        type:String,
        required:true,
        unique:true
    },

    items:[{
        product:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Product",
            required:true
        },

        quantity:{
            type:Number,
            required:true
        },

        purchasePrice:{
            type:Number,
            required:true
        }
    }],

    totalAmount:{
        type:Number,
        required:true
    },

    paymentStatus:{
        type:String,
        enum:["Paid","Pending","Partial"],
        default:"Pending"
    }

},{
    timestamps:true
});

module.exports = mongoose.model("Purchase", purchaseSchema);