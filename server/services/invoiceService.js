const PDFDocument = require("pdfkit");
const Sale = require("../models/Sale");

const generateInvoiceService = async (saleId, res) => {

    const sale = await Sale.findById(saleId)
        .populate("customer", "name phone email address")
        .populate("items.product", "name sku");

    if (!sale) {
        throw new Error("Sale not found");
    }

    const doc = new PDFDocument({
        margin: 50
    });

    res.status(200);

    res.setHeader(
        "Content-Type",
        "application/pdf"
    );

    res.setHeader(
        "Content-Disposition",
        `inline; filename="Invoice-${sale.invoiceNumber}.pdf"`
    );

    doc.pipe(res);

    // Header
    doc
        .fontSize(22)
        .text("BusinessOS Enterprise", {
            align: "center"
        });

    doc.moveDown();

    doc
        .fontSize(16)
        .text("INVOICE", {
            align: "center"
        });

    doc.moveDown(2);

    // Invoice details
    doc.fontSize(12);

    doc.text(`Invoice Number: ${sale.invoiceNumber}`);

    doc.text(
        `Date: ${new Date(sale.createdAt).toLocaleDateString("en-IN")}`
    );

    doc.moveDown();

    // Customer
    doc.fontSize(14).text("Customer Details");

    doc.fontSize(12);

    doc.text(
        `Name: ${sale.customer?.name || "N/A"}`
    );

    doc.text(
        `Phone: ${sale.customer?.phone || "N/A"}`
    );

    doc.text(
        `Email: ${sale.customer?.email || "N/A"}`
    );

    doc.moveDown(2);

    // Products
    doc.fontSize(14).text("Items");

    doc.moveDown();

    sale.items.forEach((item, index) => {

        const productName =
            item.product?.name || "Product";

        doc
            .fontSize(12)
            .text(
                `${index + 1}. ${productName}`
            );

        doc.text(
            `   SKU: ${item.product?.sku || "N/A"}`
        );

        doc.text(
            `   Quantity: ${item.quantity}`
        );

        doc.text(
            `   Selling Price: INR ${item.sellingPrice}`
        );

        doc.text(
            `   Subtotal: INR ${
                item.quantity * item.sellingPrice
            }`
        );

        doc.moveDown();

    });

    doc.moveDown();

    // Total
    doc
        .fontSize(16)
        .text(
            `Total Amount: INR ${sale.totalAmount}`,
            {
                align: "right"
            }
        );

    doc.moveDown();

    doc
        .fontSize(12)
        .text(
            `Payment Status: ${sale.paymentStatus}`
        );

    doc.moveDown(3);

    doc
        .fontSize(10)
        .text(
            "Thank you for your business.",
            {
                align: "center"
            }
        );

    doc.end();
};

module.exports = {
    generateInvoiceService
};