const express=require("express");

const router=express.Router();

const auth=require("../middleware/authMiddleware");

const authorize=require("../middleware/roleMiddleware");

const{

createCustomer,

getCustomers

}=require("../controllers/customerController");

router.post(

"/",

auth,

authorize(

"Admin",

"Manager",

"Salesman"

),

createCustomer

);

router.get(

"/",

auth,

getCustomers

);

module.exports=router;