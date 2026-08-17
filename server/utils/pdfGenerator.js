const PDFDocument = require("pdfkit");

const generateInvoicePDF = (invoice, res) => {

    const doc = new PDFDocument();

    res.setHeader(
        "Content-Type",
        "application/pdf"
    );

    res.setHeader(
        "Content-Disposition",
        `attachment; filename=${invoice.invoiceNumber}.pdf`
    );

    doc.pipe(res);

    doc.fontSize(22)
       .text("BusinessOS Enterprise AI", {
           align: "center"
       });

    doc.moveDown();

    doc.fontSize(18)
       .text("Invoice");

    doc.moveDown();

    doc.text(`Invoice No : ${invoice.invoiceNumber}`);

    doc.text(`Customer : ${invoice.customer.name}`);

    doc.text(`Amount : ₹${invoice.totalAmount}`);

    doc.text(`Status : ${invoice.paymentStatus}`);

    doc.moveDown();

    doc.text("Thank You");

    doc.end();

};

module.exports = {

generateInvoicePDF

};