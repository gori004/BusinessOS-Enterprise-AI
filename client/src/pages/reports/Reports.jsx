import { useEffect, useState } from "react";
import {
    ArrowRight,
    Banknote,
    BarChart3,
    Printer,
    RefreshCw,
    ShoppingCart,
    Wallet
} from "lucide-react";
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
            icon: <Banknote size={20} strokeWidth={1.8} aria-hidden="true" />
        },

        {
            name: "Purchases",
            description:
                "View supplier purchases and purchase totals.",
            icon: <ShoppingCart size={20} strokeWidth={1.8} aria-hidden="true" />
        },

        {
            name: "Expenses",
            description:
                "View business expenses and spending categories.",
            icon: <Wallet size={20} strokeWidth={1.8} aria-hidden="true" />
        }

    ];


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (
            <div className="reports-page reports-page--loading" style={styles.loadingPage}>

                <style>{responsiveStyles}</style>

                <div
                    className="reports-page__spinner"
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

            <div className="reports-page" style={styles.page}>

                <style>{responsiveStyles}</style>

            <div className="reports-page__container" style={styles.container}>

                {/* HEADER */}

                <div className="reports-page__header" style={styles.header}>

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
                        className="reports-page__utility-button"
                        style={
                            styles.refreshButton
                        }
                    >
                        <RefreshCw size={15} aria-hidden="true" />
                        <span>Refresh</span>
                    </button>

                </div>


                {/* REPORT CARDS */}

                <div
                    className="reports-page__categories"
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
                                aria-pressed={activeReport === report.name}
                                className={`reports-page__category${activeReport === report.name ? " reports-page__category--active" : ""}`}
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
                                    className="reports-page__category-icon"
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
                                    className="reports-page__category-arrow"
                                    style={
                                        styles.arrow
                                    }
                                >
                                    <ArrowRight size={17} aria-hidden="true" />
                                </span>

                            </button>

                        )
                    )}

                </div>


                {/* REPORT CONTENT */}

                <div
                    className="reports-page__content-card"
                    style={
                        styles.contentCard
                    }
                >

                    <div
                        className="reports-page__content-header"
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
                            className="reports-page__utility-button reports-page__print-button"
                            style={
                                styles.printButton
                            }
                        >
                            <Printer size={16} aria-hidden="true" />
                            <span>Print Report</span>
                        </button>

                    </div>


                    <div
                        className="reports-page__content-body"
                        style={
                            styles.contentBody
                        }
                    >

                        {/* METRICS */}

                        <div
                            className="reports-page__metrics"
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
                            className="reports-page__table-card"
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
                className="reports-page__empty-icon"
                style={
                    styles.emptyIcon
                }
            >
                <BarChart3 size={26} aria-hidden="true" />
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

const responsiveStyles = `
    .reports-page,
    .reports-page * {
        box-sizing: border-box;
    }

    .reports-page {
        color: #172b4d;
        background: #f3f6fa;
        font-family: "Segoe UI", Arial, sans-serif;
    }

    .reports-page__utility-button {
        display: inline-flex;
        min-height: 38px;
        align-items: center;
        justify-content: center;
        gap: 8px;
        transition: border-color 140ms ease, background-color 140ms ease;
        white-space: nowrap;
    }

    .reports-page__utility-button:hover {
        border-color: #b8c8d8 !important;
        background: #f7f9fc !important;
    }

    .reports-page__categories {
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    }

    .reports-page__category {
        border: 1px solid #dce3ec !important;
        border-radius: 8px !important;
        box-shadow: 0 2px 8px rgba(23, 43, 77, 0.04) !important;
        transition: border-color 140ms ease, background-color 140ms ease, box-shadow 140ms ease;
    }

    .reports-page__category:hover {
        border-color: #b8cde0 !important;
        background: #fbfdff;
        box-shadow: 0 4px 12px rgba(23, 43, 77, 0.08) !important;
    }

    .reports-page__category--active {
        border: 1px solid #1769aa !important;
        background: #f7fbfe;
        box-shadow: inset 0 0 0 1px #1769aa, 0 2px 8px rgba(23, 43, 77, 0.06) !important;
    }

    .reports-page__category-icon {
        border-radius: 7px !important;
        color: #1769aa;
        background: #eaf3fa !important;
    }

    .reports-page__category-arrow {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .reports-page__content-card {
        border-radius: 8px !important;
        box-shadow: 0 2px 8px rgba(23, 43, 77, 0.045) !important;
    }

    .reports-page__content-header {
        min-height: 76px;
        background: #ffffff;
    }

    .reports-page__content-body {
        background: #ffffff;
    }

    .reports-page__metrics {
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    }

    .reports-page__table-card {
        border-radius: 7px !important;
    }

    .reports-page table th {
        padding: 12px 14px;
        border-bottom: 1px solid #e4eaf1;
        background: #f7f9fc;
        color: #63748a;
        font-size: 10px;
        font-weight: 750;
        letter-spacing: 0.06em;
    }

    .reports-page table td {
        padding: 13px 14px;
        border-bottom: 1px solid #edf1f6;
        color: #526581;
        vertical-align: middle;
    }

    .reports-page table tbody tr:hover {
        background: #f8fbfe;
    }

    .reports-page__empty-icon {
        display: grid;
        width: 50px;
        height: 50px;
        place-items: center;
        margin-bottom: 12px;
        border-radius: 50%;
        color: #1769aa;
        background: #eaf3fa;
    }

    @media (max-width: 900px) {
        .reports-page__categories,
        .reports-page__metrics {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        }
    }

    @media (max-width: 600px) {
        .reports-page {
            padding: 22px 16px !important;
        }

        .reports-page__header {
            align-items: flex-start !important;
            flex-direction: column;
            gap: 16px;
            margin-bottom: 22px !important;
        }

        .reports-page__header > .reports-page__utility-button {
            width: 100%;
        }

        .reports-page__categories,
        .reports-page__metrics {
            grid-template-columns: minmax(0, 1fr) !important;
        }

        .reports-page__content-header {
            align-items: flex-start !important;
            flex-direction: column;
            gap: 14px;
            padding: 18px !important;
        }

        .reports-page__print-button {
            width: 100%;
        }

        .reports-page__content-body {
            padding: 16px !important;
        }

        .reports-page table {
            min-width: 620px !important;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .reports-page *,
        .reports-page *::before,
        .reports-page *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
        }
    }

    @keyframes reports-spin {
        to { transform: rotate(360deg); }
    }

    .reports-page__spinner {
        animation: reports-spin 0.9s linear infinite;
    }
`;

const styles = {

    page: {
        minHeight: "100vh",
        background: "#f3f6fa",
        padding: "28px 32px"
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
        color: "#1769aa",
        fontSize: "10px",
        fontWeight: 750,
        letterSpacing: "0.08em",
        marginBottom: "6px"
    },

    title: {
        margin: 0,
        color: "#172b4d",
        fontSize: "30px",
        lineHeight: 1.2,
        fontWeight: 750
    },

    subtitle: {
        margin: "7px 0 0",
        color: "#607089",
        fontSize: "13px"
    },

    refreshButton: {
        border: "1px solid #dce3ec",
        background: "#ffffff",
        color: "#40536d",
        borderRadius: "6px",
        padding: "0 13px",
        fontWeight: 600,
        cursor: "pointer"
    },

    reportGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(3, minmax(0, 1fr))",
        gap: "14px",
        marginBottom: "20px"
    },

    reportCard: {
        position: "relative",
        textAlign: "left",
        background: "#ffffff",
        borderRadius: "8px",
        padding: "18px",
        minHeight: "142px",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow:
            "0 2px 8px rgba(23,43,77,0.04)"
    },

    reportIcon: {
        width: "40px",
        height: "40px",
        borderRadius: "7px",
        background: "#eaf3fa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "20px",
        marginBottom: "13px"
    },

    reportTitle: {
        margin: 0,
        color: "#172b4d",
        fontSize: "16px",
        fontWeight: 700
    },

    reportDescription: {
        margin: "7px 0 0",
        color: "#607089",
        fontSize: "12px",
        lineHeight: 1.5
    },

    arrow: {
        position: "absolute",
        right: "18px",
        bottom: "17px",
        color: "#1769aa",
        fontSize: "20px",
        fontWeight: 700
    },

    contentCard: {
        background: "#ffffff",
        border:
            "1px solid #dce3ec",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow:
            "0 2px 8px rgba(23,43,77,0.045)"
    },

    contentHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "19px 22px",
        borderBottom:
            "1px solid #e7edf4"
    },

    contentEyebrow: {
        color: "#718198",
        fontSize: "10px",
        fontWeight: 900,
        letterSpacing: "1px"
    },

    contentTitle: {
        margin: "6px 0 0",
        color: "#172b4d",
        fontSize: "20px",
        fontWeight: 700
    },

    printButton: {
        border:
            "1px solid #dce3ec",
        background: "#ffffff",
        color: "#40536d",
        borderRadius: "6px",
        padding: "0 13px",
        fontWeight: 600,
        cursor: "pointer"
    },

    contentBody: {
        padding: "22px"
    },

    metricGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(3, minmax(0, 1fr))",
        gap: "15px",
        marginBottom: "20px"
    },

    metricCard: {
        background: "#f7f9fc",
        border:
            "1px solid #e4eaf1",
        borderRadius: "7px",
        padding: "16px"
    },

    metricLabel: {
        color: "#718198",
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.06em"
    },

    metricValue: {
        marginTop: "7px",
        color: "#172b4d",
        fontSize: "23px",
        fontWeight: 750
    },

    tableCard: {
        border:
            "1px solid #dce3ec",
        borderRadius: "7px",
        overflow: "hidden",
        background: "#ffffff"
    },

    tableWrapper: {
        overflowX: "auto"
    },

    table: {
        width: "100%",
        minWidth: "760px",
        borderCollapse: "collapse",
        fontSize: "13px"
    },

    th: {
        padding: "14px 16px",
        textAlign: "left",
        background: "#f7f9fc",
        color: "#63748a",
        fontSize: "10px",
        fontWeight: 750,
        textTransform: "uppercase",
        letterSpacing: "0.5px",
        borderBottom:
            "1px solid #e4eaf1"
    },

    td: {
        padding: "14px 16px",
        color: "#526581",
        verticalAlign: "middle",
        borderBottom:
            "1px solid #edf1f6"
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
        color: "#172b4d",
        fontSize: "17px",
        fontWeight: 700
    },

    emptyText: {
        maxWidth: "500px",
        margin: "8px auto 0",
        color: "#607089",
        fontSize: "13px",
        lineHeight: 1.6
    },

    loadingPage: {
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#f3f6fa"
    },

    spinner: {
        width: "36px",
        height: "36px",
        borderRadius: "50%",
        border:
            "4px solid #dce8f3",
        borderTopColor:
            "#1769aa",
        animation: "reports-spin 0.9s linear infinite"
    },

    loadingTitle: {
        marginTop: "15px",
        marginBottom: "5px",
        color: "#172b4d",
        fontWeight: 750
    },

    loadingText: {
        margin: 0,
        color: "#607089"
    }

};

export default Reports;