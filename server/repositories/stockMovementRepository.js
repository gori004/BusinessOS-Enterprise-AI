const StockMovement = require("../models/StockMovement");


// =========================
// CREATE STOCK MOVEMENT
// =========================

const createStockMovement = async (
    data,
    session
) => {

    const options = {};

    if (session) {
        options.session = session;
    }


    const stockMovement =
        await StockMovement.create(
            [data],
            options
        );


    return stockMovement[0];

};


module.exports = {

    createStockMovement

};