const Sale = require("../models/Sale");
const Purchase = require("../models/Purchase");
const Expense = require("../models/Expense");
const Product = require("../models/Product");


// =====================================================
// DASHBOARD SUMMARY
// =====================================================

const getDashboardSummary = async (organization) => {

    // =========================
    // SALES
    // =========================

    const sales = await Sale.find({
        organization
    });

    const totalSales =
        sales.length;


    const totalSalesAmount =
        sales.reduce(
            (sum, sale) => {

                return (
                    sum +
                    Number(
                        sale.totalAmount || 0
                    )
                );

            },
            0
        );


    const paidSales =
        sales
            .filter(
                (sale) =>
                    sale.paymentStatus === "Paid"
            )
            .reduce(
                (sum, sale) => {

                    return (
                        sum +
                        Number(
                            sale.totalAmount || 0
                        )
                    );

                },
                0
            );


    const pendingSales =
        sales
            .filter(
                (sale) =>
                    sale.paymentStatus === "Pending"
            )
            .reduce(
                (sum, sale) => {

                    return (
                        sum +
                        Number(
                            sale.totalAmount || 0
                        )
                    );

                },
                0
            );


    const partialSales =
        sales
            .filter(
                (sale) =>
                    sale.paymentStatus === "Partial"
            )
            .reduce(
                (sum, sale) => {

                    return (
                        sum +
                        Number(
                            sale.totalAmount || 0
                        )
                    );

                },
                0
            );


    // =========================
    // PURCHASES
    // =========================

    const purchases =
        await Purchase.find({
            organization
        });


    const totalPurchases =
        purchases.length;


    const totalPurchaseAmount =
        purchases.reduce(
            (sum, purchase) => {

                return (
                    sum +
                    Number(
                        purchase.totalAmount || 0
                    )
                );

            },
            0
        );


    // =========================
    // EXPENSES
    // =========================

    const expenses =
        await Expense.find({
            organization
        });


    const totalExpenses =
        expenses.length;


    const totalExpenseAmount =
        expenses.reduce(
            (sum, expense) => {

                return (
                    sum +
                    Number(
                        expense.amount || 0
                    )
                );

            },
            0
        );


    // =========================
    // NET BUSINESS AMOUNT
    // =========================

    const netBusinessAmount =
        totalSalesAmount -
        totalPurchaseAmount -
        totalExpenseAmount;


    // =========================
    // LOW STOCK
    // =========================

    const lowStockProducts =
        await Product.find({

            organization,

            $expr: {
                $lte: [
                    "$currentStock",
                    "$minimumStock"
                ]
            }

        })
            .select(
                "name sku currentStock minimumStock"
            )
            .sort({
                currentStock: 1
            })
            .limit(10);


    // =========================
    // RETURN
    // =========================

    return {

        totalSales,

        totalSalesAmount,

        paidSales,

        pendingSales,

        partialSales,

        totalPurchases,

        totalPurchaseAmount,

        totalExpenses,

        totalExpenseAmount,

        netBusinessAmount,

        lowStockProducts

    };

};


// =====================================================
// RECENT ACTIVITIES
// =====================================================

const getRecentActivities =
    async (organization) => {

        return await Sale.find({
            organization
        })
            .populate(
                "customer",
                "name"
            )
            .sort({
                createdAt: -1
            })
            .limit(5);

    };


module.exports = {

    getDashboardSummary,

    getRecentActivities

};