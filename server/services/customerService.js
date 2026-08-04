const {

createCustomer,

getCustomers

} = require("../repositories/customerRepository");

const createCustomerService = async (data)=>{

    return await createCustomer(data);

};

const getCustomersService = async (organization)=>{

    return await getCustomers(organization);

};

module.exports={

createCustomerService,

getCustomersService

};