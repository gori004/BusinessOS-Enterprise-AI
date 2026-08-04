const Sale=require("../models/Sale");

const createSale=async(data)=>{
    return await Sale.create(data);
};

module.exports={
    createSale
};