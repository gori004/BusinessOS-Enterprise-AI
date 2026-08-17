const Sale = require("../models/Sale");

const getSalesAnalytics = async (organization) => {

    const sales = await Sale.find({ organization });

    const totalSales = sales.length;

    const totalRevenue = sales.reduce(
        (sum, sale) => sum + sale.totalAmount,
        0
    );

    return {
        totalSales,
        totalRevenue,
        sales
    };
};

module.exports = {
    getSalesAnalytics
};