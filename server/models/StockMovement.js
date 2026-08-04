const mongoose = require("mongoose");

const stockMovementSchema = new mongoose.Schema(
{
    organization:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Organization",
        required:true
    },

    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product",
        required:true
    },

    type:{
        type:String,
        enum:["IN","OUT"],
        required:true
    },

    quantity:{
        type:Number,
        required:true
    },

    reason:{
        type:String,
        enum:[
            "Purchase",
            "Sale",
            "Return",
            "Adjustment"
        ],
        required:true
    },

    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }

},
{
    timestamps:true
});

module.exports = mongoose.model(
    "StockMovement",
    stockMovementSchema
);