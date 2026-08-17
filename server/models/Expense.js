const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({

    organization:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Organization",
        required:true
    },

    title:{
        type:String,
        required:true,
        trim:true
    },

    category:{
        type:String,
        enum:[
            "Electricity",
            "Salary",
            "Rent",
            "Internet",
            "Transport",
            "Office",
            "Marketing",
            "Other"
        ],
        required:true
    },

    amount:{
        type:Number,
        required:true
    },

    description:{
        type:String,
        default:""
    },

    expenseDate:{
        type:Date,
        default:Date.now
    },

    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }

},{
    timestamps:true
});

module.exports = mongoose.model("Expense",expenseSchema);