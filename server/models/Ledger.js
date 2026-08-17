const mongoose = require("mongoose");

const ledgerSchema = new mongoose.Schema({

organization:{
type:mongoose.Schema.Types.ObjectId,
ref:"Organization",
required:true
},

type:{
type:String,
enum:[
"Income",
"Expense"
],
required:true
},

amount:{
type:Number,
required:true
},

description:{
type:String,
required:true
},

reference:{
type:String
},

createdBy:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
}

},{
timestamps:true
});

module.exports=mongoose.model(
"Ledger",
ledgerSchema
);