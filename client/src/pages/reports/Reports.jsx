import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import api from "../../services/api";

const Reports = () => {

    const [activeReport, setActiveReport] =
        useState("Sales");

    const [sales, setSales] = useState([]);
    const [purchases, setPurchases] = useState([]);
    const [expenses, setExpenses] = useState([]);

    const [loading, setLoading] = useState(true);

    // ==========================================
    // LOAD REPORTS
    // ==========================================

    const loadReports = async () => {

        try {

            setLoading(true);

            const [
                salesResponse,
                purchaseResponse,
                expenseResponse
            ] = await Promise.all([

                api.get("/reports/sales"),

                api.get("/reports/purchases"),

                api.get("/reports/expenses")

            ]);

            setSales(
                Array.isArray(
                    salesResponse?.data?.data
                )
                    ? salesResponse.data.data
                    : []
            );

            setPurchases(
                Array.isArray(
                    purchaseResponse?.data?.data
                )
                    ? purchaseResponse.data.data
                    : []
            );

            setExpenses(
                Array.isArray(
                    expenseResponse?.data?.data
                )
                    ? expenseResponse.data.data
                    : []
            );

        } catch (error) {

            console.error(
                "Reports Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load reports"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadReports();

    }, []);


    // ==========================================
    // HELPERS
    // ==========================================

    const money = (value = 0) => {

        return `₹ ${Number(
            value
        ).toLocaleString(
            "en-IN",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        )}`;

    };

    const today =
        new Date().toLocaleDateString(
            "en-IN"
        );

    const totalSales =
        sales.reduce(
            (sum, sale) =>
                sum +
                Number(
                    sale.totalAmount || 0
                ),
            0
        );

    const totalPurchases =
        purchases.reduce(
            (sum, purchase) =>
                sum +
                Number(
                    purchase.totalAmount || 0
                ),
            0
        );

    const totalExpenses =
        expenses.reduce(
            (sum, expense) =>
                sum +
                Number(
                    expense.amount || 0
                ),
            0
        );


    // ==========================================
    // PRINT REPORT
    // ==========================================

    const printReport = () => {

        let reportTitle = activeReport;

        let metric1 = "";
        let metric2 = "";
        let metric3 = "";

        let tableHeaders = [];
        let tableRows = [];

        // -----------------------------
        // SALES
        // -----------------------------

        if (activeReport === "Sales") {

            reportTitle =
                "Sales Report";

            metric1 =
                `₹ ${Number(
                    totalSales
                ).toLocaleString(
                    "en-IN",
                    {
                        minimumFractionDigits: 2
                    }
                )}`;

            metric2 =
                sales.length;

            metric3 =
                sales.length > 0
                    ? money(
                        totalSales /
                        sales.length
                    )
                    : "₹ 0.00";

            tableHeaders = [
                "Invoice",
                "Customer",
                "Amount",
                "Payment",
                "Date"
            ];

            tableRows =
                sales.map(
                    (sale) => [

                        sale.invoiceNumber ||
                        "N/A",

                        sale.customer?.name ||
                        "N/A",

                        money(
                            sale.totalAmount
                        ),

                        sale.paymentStatus ||
                        "Pending",

                        sale.createdAt
                            ? new Date(
                                sale.createdAt
                            ).toLocaleDateString(
                                "en-IN"
                            )
                            : "-"

                    ]
                );

        }

        // -----------------------------
        // PURCHASES
        // -----------------------------

        if (
            activeReport ===
            "Purchases"
        ) {

            reportTitle =
                "Purchase Report";

            metric1 =
                money(
                    totalPurchases
                );

            metric2 =
                purchases.length;

            metric3 =
                purchases.length > 0
                    ? money(
                        totalPurchases /
                        purchases.length
                    )
                    : "₹ 0.00";

            tableHeaders = [
                "Invoice",
                "Supplier",
                "Amount",
                "Payment",
                "Date"
            ];

            tableRows =
                purchases.map(
                    (purchase) => [

                        purchase.invoiceNumber ||
                        "N/A",

                        purchase.supplier?.name ||
                        "N/A",

                        money(
                            purchase.totalAmount
                        ),

                        purchase.paymentStatus ||
                        "Pending",

                        purchase.createdAt
                            ? new Date(
                                purchase.createdAt
                            ).toLocaleDateString(
                                "en-IN"
                            )
                            : "-"

                    ]
                );

        }

        // -----------------------------
        // EXPENSES
        // -----------------------------

        if (
            activeReport ===
            "Expenses"
        ) {

            reportTitle =
                "Expense Report";

            metric1 =
                money(
                    totalExpenses
                );

            metric2 =
                expenses.length;

            metric3 =
                expenses.length > 0
                    ? money(
                        totalExpenses /
                        expenses.length
                    )
                    : "₹ 0.00";

            tableHeaders = [
                "Title",
                "Category",
                "Amount",
                "Description",
                "Date"
            ];

            tableRows =
                expenses.map(
                    (expense) => [

                        expense.title ||
                        "N/A",

                        expense.category ||
                        "Other",

                        money(
                            expense.amount
                        ),

                        expense.description ||
                        "-",

                        expense.expenseDate
                            ? new Date(
                                expense.expenseDate
                            ).toLocaleDateString(
                                "en-IN"
                            )
                            : "-"

                    ]
                );

        }

        const printWindow =
            window.open(
                "",
                "_blank",
                "width=1200,height=900"
            );

        if (!printWindow) {

            toast.error(
                "Please allow popups to print the report."
            );

            return;

        }

        const rowsHTML =
            tableRows.map(
                (row) => `
                    <tr>
                        ${row.map(
                            (cell) => `
                                <td>${escapeHTML(
                                    String(cell)
                                )}</td>
                            `
                        ).join("")}
                    </tr>
                `
            ).join("");

        printWindow.document.write(`
            <!DOCTYPE html>

            <html>

            <head>

                <title>${escapeHTML(
                    reportTitle
                )}</title>

                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1.0"
                />

                <style>

                    @page {
                        size: A4 portrait;
                        margin: 12mm;
                    }

                    * {
                        box-sizing: border-box;
                    }

                    html,
                    body {
                        margin: 0;
                        padding: 0;
                        background: #ffffff;
                        color: #0f172a;
                        font-family:
                            Arial,
                            Helvetica,
                            sans-serif;
                    }

                    body {
                        padding: 0;
                    }

                    .report {
                        width: 100%;
                    }

                    .brand {
                        font-size: 24px;
                        font-weight: 900;
                        margin: 0;
                        color: #0f172a;
                    }

                    .brand span {
                        color: #2563eb;
                    }

                    .report-title {
                        margin-top: 7px;
                        font-size: 21px;
                        font-weight: 900;
                        color: #0f172a;
                    }

                    .report-date {
                        margin-top: 4px;
                        font-size: 11px;
                        color: #64748b;
                    }

                    .divider {
                        margin: 18px 0;
                        height: 2px;
                        background: #0f172a;
                    }

                    .metrics {
                        display: grid;
                        grid-template-columns:
                            repeat(3, 1fr);
                        gap: 12px;
                        margin-bottom: 20px;
                    }

                    .metric {
                        border: 1px solid #dbe3ef;
                        border-radius: 10px;
                        padding: 14px;
                        background: #f8fafc;
                        page-break-inside: avoid;
                    }

                    .metric-label {
                        font-size: 9px;
                        font-weight: 900;
                        color: #64748b;
                        letter-spacing: 0.7px;
                    }

                    .metric-value {
                        margin-top: 7px;
                        font-size: 20px;
                        font-weight: 900;
                        color: #0f172a;
                    }

                    .table-container {
                        width: 100%;
                        overflow: visible;
                    }

                    table {
                        width: 100%;
                        border-collapse: collapse;
                        table-layout: fixed;
                        font-size: 10px;
                    }

                    thead {
                        display: table-header-group;
                    }

                    tr {
                        page-break-inside: avoid;
                    }

                    th {
                        text-align: left;
                        padding: 9px;
                        background: #f1f5f9;
                        border:
                            1px solid #cbd5e1;
                        color: #334155;
                        font-size: 9px;
                        font-weight: 900;
                        text-transform: uppercase;
                    }

                    td {
                        padding: 9px;
                        border:
                            1px solid #e2e8f0;
                        color: #334155;
                        vertical-align: top;
                        word-break: break-word;
                    }

                    tbody tr:nth-child(even) {
                        background: #fafafa;
                    }

                    .footer {
                        margin-top: 20px;
                        padding-top: 12px;
                        border-top:
                            1px solid #e2e8f0;
                        font-size: 9px;
                        color: #64748b;
                        text-align: center;
                    }

                    @media print {

                        body {
                            -webkit-print-color-adjust:
                                exact;
                            print-color-adjust:
                                exact;
                        }

                    }

                </style>

            </head>

            <body>

                <div class="report">

                    <h1 class="brand">
                        Business<span>OS</span>
                    </h1>

                    <div class="report-title">
                        ${escapeHTML(
                            reportTitle
                        )}
                    </div>

                    <div class="report-date">
                        Generated on ${escapeHTML(
                            today
                        )}
                    </div>

                    <div class="divider"></div>

                    <div class="metrics">

                        <div class="metric">

                            <div class="metric-label">
                                ${
                                    activeReport ===
                                    "Sales"
                                        ? "TOTAL SALES"
                                        : activeReport ===
                                          "Purchases"
                                        ? "TOTAL PURCHASES"
                                        : "TOTAL EXPENSES"
                                }
                            </div>

                            <div class="metric-value">
                                ${escapeHTML(
                                    String(metric1)
                                )}
                            </div>

                        </div>

                        <div class="metric">

                            <div class="metric-label">
                                ${
                                    activeReport ===
                                    "Sales"
                                        ? "TOTAL INVOICES"
                                        : "TOTAL RECORDS"
                                }
                            </div>

                            <div class="metric-value">
                                ${escapeHTML(
                                    String(metric2)
                                )}
                            </div>

                        </div>

                        <div class="metric">

                            <div class="metric-label">
                                ${
                                    activeReport ===
                                    "Sales"
                                        ? "AVERAGE SALE"
                                        : activeReport ===
                                          "Purchases"
                                        ? "AVERAGE PURCHASE"
                                        : "AVERAGE EXPENSE"
                                }
                            </div>

                            <div class="metric-value">
                                ${escapeHTML(
                                    String(metric3)
                                )}
                            </div>

                        </div>

                    </div>

                    <div class="table-container">

                        <table>

                            <thead>

                                <tr>
                                    ${tableHeaders.map(
                                        (header) =>
                                            `
                                                <th>
                                                    ${escapeHTML(
                                                        header
                                                    )}
                                                </th>
                                            `
                                    ).join("")}
                                </tr>

                            </thead>

                            <tbody>

                                ${rowsHTML}

                            </tbody>

                        </table>

                    </div>

                    <div class="footer">
                        BusinessOS Enterprise
                        • Computer-generated report
                    </div>

                </div>

                <script>

                    window.onload = function () {

                        setTimeout(
                            function () {

                                window.focus();
                                window.print();

                            },
                            300
                        );

                    };

                    window.onafterprint =
                        function () {

                            window.close();

                        };

                </script>

            </body>

            </html>
        `);

        printWindow.document.close();

    };


    // ==========================================
    // ESCAPE HTML
    // ==========================================

    const escapeHTML = (value) => {

        return value
            .replace(
                /&/g,
                "&amp;"
            )
            .replace(
                /</g,
                "&lt;"
            )
            .replace(
                />/g,
                "&gt;"
            )
            .replace(
                /"/g,
                "&quot;"
            )
            .replace(
                /'/g,
                "&#039;"
            );

    };


    // ==========================================
    // REPORT DATA
    // ==========================================

    const reports = [

        {
            name: "Sales",
            description:
                "View sales transactions and invoice performance.",
            icon: "💰"
        },

        {
            name: "Purchases",
            description:
                "View supplier purchases and purchase totals.",
            icon: "🧾"
        },

        {
            name: "Expenses",
            description:
                "View business expenses and spending categories.",
            icon: "💸"
        }

    ];


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (
            <div style={styles.loadingPage}>

                <div
                    style={
                        styles.spinner
                    }
                />

                <h3
                    style={
                        styles.loadingTitle
                    }
                >
                    Loading Reports...
                </h3>

                <p
                    style={
                        styles.loadingText
                    }
                >
                    Fetching sales, purchases and expenses.
                </p>

            </div>
        );

    }


    // ==========================================
    // CURRENT METRICS
    // ==========================================

    const currentData = {

        Sales: {
            total:
                totalSales,
            count:
                sales.length,
            average:
                sales.length
                    ? totalSales /
                      sales.length
                    : 0
        },

        Purchases: {
            total:
                totalPurchases,
            count:
                purchases.length,
            average:
                purchases.length
                    ? totalPurchases /
                      purchases.length
                    : 0
        },

        Expenses: {
            total:
                totalExpenses,
            count:
                expenses.length,
            average:
                expenses.length
                    ? totalExpenses /
                      expenses.length
                    : 0
        }

    };

    const selected =
        currentData[
            activeReport
        ];


    // ==========================================
    // CURRENT TABLE
    // ==========================================

    const renderCurrentTable = () => {

        if (
            activeReport ===
            "Sales"
        ) {

            if (!sales.length) {

                return (
                    <EmptyReport />
                );

            }

            return (

                <table style={styles.table}>

                    <thead>

                        <tr>

                            <th style={styles.th}>
                                Invoice
                            </th>

                            <th style={styles.th}>
                                Customer
                            </th>

                            <th style={styles.th}>
                                Amount
                            </th>

                            <th style={styles.th}>
                                Payment
                            </th>

                            <th style={styles.th}>
                                Date
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {sales.map(
                            (sale) => (

                                <tr
                                    key={
                                        sale._id
                                    }
                                >

                                    <td
                                        style={
                                            styles.td
                                        }
                                    >
                                        {
                                            sale.invoiceNumber ||
                                            "N/A"
                                        }
                                    </td>

                                    <td
                                        style={
                                            styles.td
                                        }
                                    >
                                        {
                                            sale.customer?.name ||
                                            "N/A"
                                        }
                                    </td>

                                    <td
                                        style={
                                            styles.td
                                        }
                                    >
                                        {money(
                                            sale.totalAmount
                                        )}
                                    </td>

                                    <td
                                        style={
                                            styles.td
                                        }
                                    >
                                        {
                                            sale.paymentStatus ||
                                            "Pending"
                                        }
                                    </td>

                                    <td
                                        style={
                                            styles.td
                                        }
                                    >
                                        {
                                            sale.createdAt
                                                ? new Date(
                                                    sale.createdAt
                                                ).toLocaleDateString(
                                                    "en-IN"
                                                )
                                                : "-"
                                        }
                                    </td>

                                </tr>

                            )
                        )}

                    </tbody>

                </table>

            );

        }


        if (
            activeReport ===
            "Purchases"
        ) {

            if (!purchases.length) {

                return (
                    <EmptyReport />
                );

            }

            return (

                <table style={styles.table}>

                    <thead>

                        <tr>

                            <th style={styles.th}>
                                Invoice
                            </th>

                            <th style={styles.th}>
                                Supplier
                            </th>

                            <th style={styles.th}>
                                Amount
                            </th>

                            <th style={styles.th}>
                                Payment
                            </th>

                            <th style={styles.th}>
                                Date
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {purchases.map(
                            (purchase) => (

                                <tr
                                    key={
                                        purchase._id
                                    }
                                >

                                    <td
                                        style={
                                            styles.td
                                        }
                                    >
                                        {
                                            purchase.invoiceNumber ||
                                            "N/A"
                                        }
                                    </td>

                                    <td
                                        style={
                                            styles.td
                                        }
                                    >
                                        {
                                            purchase.supplier?.name ||
                                            "N/A"
                                        }
                                    </td>

                                    <td
                                        style={
                                            styles.td
                                        }
                                    >
                                        {money(
                                            purchase.totalAmount
                                        )}
                                    </td>

                                    <td
                                        style={
                                            styles.td
                                        }
                                    >
                                        {
                                            purchase.paymentStatus ||
                                            "Pending"
                                        }
                                    </td>

                                    <td
                                        style={
                                            styles.td
                                        }
                                    >
                                        {
                                            purchase.createdAt
                                                ? new Date(
                                                    purchase.createdAt
                                                ).toLocaleDateString(
                                                    "en-IN"
                                                )
                                                : "-"
                                        }
                                    </td>

                                </tr>

                            )
                        )}

                    </tbody>

                </table>

            );

        }


        if (!expenses.length) {

            return (
                <EmptyReport />
            );

        }

        return (

            <table style={styles.table}>

                <thead>

                    <tr>

                        <th style={styles.th}>
                            Title
                        </th>

                        <th style={styles.th}>
                            Category
                        </th>

                        <th style={styles.th}>
                            Amount
                        </th>

                        <th style={styles.th}>
                            Description
                        </th>

                        <th style={styles.th}>
                            Date
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {expenses.map(
                        (expense) => (

                            <tr
                                key={
                                    expense._id
                                }
                            >

                                <td
                                    style={
                                        styles.td
                                    }
                                >
                                    {
                                        expense.title ||
                                        "N/A"
                                    }
                                </td>

                                <td
                                    style={
                                        styles.td
                                    }
                                >
                                    {
                                        expense.category ||
                                        "Other"
                                    }
                                </td>

                                <td
                                    style={
                                        styles.td
                                    }
                                >
                                    {money(
                                        expense.amount
                                    )}
                                </td>

                                <td
                                    style={
                                        styles.td
                                    }
                                >
                                    {
                                        expense.description ||
                                        "-"
                                    }
                                </td>

                                <td
                                    style={
                                        styles.td
                                    }
                                >
                                    {
                                        expense.expenseDate
                                            ? new Date(
                                                expense.expenseDate
                                            ).toLocaleDateString(
                                                "en-IN"
                                            )
                                            : "-"
                                    }
                                </td>

                            </tr>

                        )
                    )}

                </tbody>

            </table>

        );

    };


    // ==========================================
    // PAGE
    // ==========================================

    return (

        <div style={styles.page}>

            <div style={styles.container}>

                {/* HEADER */}

                <div style={styles.header}>

                    <div>

                        <div
                            style={
                                styles.eyebrow
                            }
                        >
                            BUSINESS REPORTING
                        </div>

                        <h1
                            style={
                                styles.title
                            }
                        >
                            Reports
                        </h1>

                        <p
                            style={
                                styles.subtitle
                            }
                        >
                            Analyze sales,
                            purchases and
                            business expenses.
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={
                            loadReports
                        }
                        style={
                            styles.refreshButton
                        }
                    >
                        ↻ Refresh
                    </button>

                </div>


                {/* REPORT CARDS */}

                <div
                    style={
                        styles.reportGrid
                    }
                >

                    {reports.map(
                        (report) => (

                            <button
                                key={
                                    report.name
                                }
                                type="button"
                                onClick={() =>
                                    setActiveReport(
                                        report.name
                                    )
                                }
                                style={{
                                    ...styles.reportCard,

                                    border:
                                        activeReport ===
                                        report.name
                                            ? "2px solid #2563eb"
                                            : "1px solid #dbe3ef"
                                }}
                            >

                                <div
                                    style={
                                        styles.reportIcon
                                    }
                                >
                                    {
                                        report.icon
                                    }
                                </div>

                                <div>

                                    <h3
                                        style={
                                            styles.reportTitle
                                        }
                                    >
                                        {
                                            report.name
                                        } Report
                                    </h3>

                                    <p
                                        style={
                                            styles.reportDescription
                                        }
                                    >
                                        {
                                            report.description
                                        }
                                    </p>

                                </div>

                                <span
                                    style={
                                        styles.arrow
                                    }
                                >
                                    →
                                </span>

                            </button>

                        )
                    )}

                </div>


                {/* REPORT CONTENT */}

                <div
                    style={
                        styles.contentCard
                    }
                >

                    <div
                        style={
                            styles.contentHeader
                        }
                    >

                        <div>

                            <div
                                style={
                                    styles.contentEyebrow
                                }
                            >
                                LIVE REPORT
                            </div>

                            <h2
                                style={
                                    styles.contentTitle
                                }
                            >
                                {
                                    activeReport
                                } Report
                            </h2>

                        </div>

                        <button
                            type="button"
                            onClick={
                                printReport
                            }
                            style={
                                styles.printButton
                            }
                        >
                            🖨 Print Report
                        </button>

                    </div>


                    <div
                        style={
                            styles.contentBody
                        }
                    >

                        {/* METRICS */}

                        <div
                            style={
                                styles.metricGrid
                            }
                        >

                            <MetricCard
                                label={
                                    activeReport ===
                                    "Sales"
                                        ? "TOTAL SALES"
                                        : activeReport ===
                                          "Purchases"
                                        ? "TOTAL PURCHASES"
                                        : "TOTAL EXPENSES"
                                }
                                value={
                                    money(
                                        selected.total
                                    )
                                }
                            />

                            <MetricCard
                                label={
                                    activeReport ===
                                    "Sales"
                                        ? "TOTAL INVOICES"
                                        : "TOTAL RECORDS"
                                }
                                value={
                                    selected.count
                                }
                            />

                            <MetricCard
                                label={
                                    activeReport ===
                                    "Sales"
                                        ? "AVERAGE SALE"
                                        : activeReport ===
                                          "Purchases"
                                        ? "AVERAGE PURCHASE"
                                        : "AVERAGE EXPENSE"
                                }
                                value={
                                    money(
                                        selected.average
                                    )
                                }
                            />

                        </div>


                        {/* TABLE */}

                        <div
                            style={
                                styles.tableCard
                            }
                        >

                            <div
                                style={
                                    styles.tableWrapper
                                }
                            >
                                {renderCurrentTable()}
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};


// ==========================================
// METRIC CARD
// ==========================================

const MetricCard = ({
    label,
    value
}) => {

    return (

        <div
            style={
                styles.metricCard
            }
        >

            <div
                style={
                    styles.metricLabel
                }
            >
                {label}
            </div>

            <div
                style={
                    styles.metricValue
                }
            >
                {value}
            </div>

        </div>

    );

};


// ==========================================
// EMPTY REPORT
// ==========================================

const EmptyReport = () => {

    return (

        <div
            style={
                styles.emptyState
            }
        >

            <div
                style={
                    styles.emptyIcon
                }
            >
                📊
            </div>

            <h3
                style={
                    styles.emptyTitle
                }
            >
                No Report Data
            </h3>

            <p
                style={
                    styles.emptyText
                }
            >
                No records are available for
                this report.
            </p>

        </div>

    );

};


// ==========================================
// STYLES
// ==========================================

const styles = {

    page: {
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "32px"
    },

    container: {
        maxWidth: "1450px",
        margin: "0 auto"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "25px"
    },

    eyebrow: {
        color: "#2563eb",
        fontSize: "11px",
        fontWeight: 900,
        letterSpacing: "1.5px",
        marginBottom: "7px"
    },

    title: {
        margin: 0,
        color: "#0f172a",
        fontSize: "32px",
        fontWeight: 900
    },

    subtitle: {
        margin: "8px 0 0",
        color: "#64748b",
        fontSize: "14px"
    },

    refreshButton: {
        border: "1px solid #cbd5e1",
        background: "#ffffff",
        color: "#334155",
        borderRadius: "9px",
        padding: "10px 15px",
        fontWeight: 800,
        cursor: "pointer"
    },

    reportGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(3, minmax(0, 1fr))",
        gap: "16px",
        marginBottom: "22px"
    },

    reportCard: {
        position: "relative",
        textAlign: "left",
        background: "#ffffff",
        borderRadius: "16px",
        padding: "20px",
        minHeight: "150px",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow:
            "0 6px 18px rgba(15,23,42,0.04)"
    },

    reportIcon: {
        width: "44px",
        height: "44px",
        borderRadius: "12px",
        background: "#eff6ff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "20px",
        marginBottom: "15px"
    },

    reportTitle: {
        margin: 0,
        color: "#0f172a",
        fontSize: "17px",
        fontWeight: 900
    },

    reportDescription: {
        margin: "7px 0 0",
        color: "#64748b",
        fontSize: "12px",
        lineHeight: 1.5
    },

    arrow: {
        position: "absolute",
        right: "18px",
        bottom: "17px",
        color: "#2563eb",
        fontSize: "20px",
        fontWeight: 900
    },

    contentCard: {
        background: "#ffffff",
        border:
            "1px solid #dbe3ef",
        borderRadius: "18px",
        overflow: "hidden",
        boxShadow:
            "0 8px 24px rgba(15,23,42,0.05)"
    },

    contentHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "22px 26px",
        borderBottom:
            "1px solid #e2e8f0"
    },

    contentEyebrow: {
        color: "#64748b",
        fontSize: "10px",
        fontWeight: 900,
        letterSpacing: "1px"
    },

    contentTitle: {
        margin: "6px 0 0",
        color: "#0f172a",
        fontSize: "22px",
        fontWeight: 900
    },

    printButton: {
        border:
            "1px solid #cbd5e1",
        background: "#ffffff",
        color: "#334155",
        borderRadius: "9px",
        padding: "10px 14px",
        fontWeight: 800,
        cursor: "pointer"
    },

    contentBody: {
        padding: "24px"
    },

    metricGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(3, minmax(0, 1fr))",
        gap: "15px",
        marginBottom: "20px"
    },

    metricCard: {
        background: "#f8fafc",
        border:
            "1px solid #e2e8f0",
        borderRadius: "14px",
        padding: "18px"
    },

    metricLabel: {
        color: "#64748b",
        fontSize: "11px",
        fontWeight: 900,
        letterSpacing: "0.7px"
    },

    metricValue: {
        marginTop: "7px",
        color: "#0f172a",
        fontSize: "24px",
        fontWeight: 950
    },

    tableCard: {
        border:
            "1px solid #e2e8f0",
        borderRadius: "14px",
        overflow: "hidden",
        background: "#ffffff"
    },

    tableWrapper: {
        overflowX: "auto"
    },

    table: {
        width: "100%",
        minWidth: "850px",
        borderCollapse: "collapse",
        fontSize: "13px"
    },

    th: {
        padding: "14px 16px",
        textAlign: "left",
        background: "#f8fafc",
        color: "#475569",
        fontSize: "11px",
        fontWeight: 900,
        textTransform: "uppercase",
        letterSpacing: "0.5px",
        borderBottom:
            "1px solid #e2e8f0"
    },

    td: {
        padding: "14px 16px",
        color: "#334155",
        verticalAlign: "middle",
        borderBottom:
            "1px solid #eef2f7"
    },

    emptyState: {
        minHeight: "260px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center"
    },

    emptyIcon: {
        fontSize: "48px",
        marginBottom: "10px"
    },

    emptyTitle: {
        margin: 0,
        color: "#0f172a",
        fontSize: "18px",
        fontWeight: 900
    },

    emptyText: {
        maxWidth: "500px",
        margin: "8px auto 0",
        color: "#64748b",
        fontSize: "13px",
        lineHeight: 1.6
    },

    loadingPage: {
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#f8fafc"
    },

    spinner: {
        width: "36px",
        height: "36px",
        borderRadius: "50%",
        border:
            "4px solid #dbeafe",
        borderTopColor:
            "#2563eb"
    },

    loadingTitle: {
        marginTop: "15px",
        marginBottom: "5px",
        color: "#0f172a",
        fontWeight: 900
    },

    loadingText: {
        margin: 0,
        color: "#64748b"
    }

};

export default Reports;