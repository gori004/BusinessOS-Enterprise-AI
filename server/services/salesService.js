const {
createSale
}=require("../repositories/salesRepository");

const createSaleService=async(data)=>{

    return await createSale(data);

};

module.exports={
createSaleService
};