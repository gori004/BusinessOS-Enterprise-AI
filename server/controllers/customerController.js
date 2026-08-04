const {

createCustomerService,

getCustomersService

}=require("../services/customerService");

const createCustomer=async(req,res,next)=>{

try{

const customer=await createCustomerService({

...req.body,

organization:req.user.organization

});

res.status(201).json({

success:true,

data:customer

});

}catch(error){

next(error);

}

};

const getCustomers=async(req,res,next)=>{

try{

const customers=await getCustomersService(

req.user.organization

);

res.json({

success:true,

data:customers

});

}catch(error){

next(error);

}

};

module.exports={

createCustomer,

getCustomers

};