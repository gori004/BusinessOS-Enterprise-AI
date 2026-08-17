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

    useEffect(() => {

        loadReports();

    }, []);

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

    const money = (value = 0) =>
        `₹ ${Number(value).toLocaleString("en-IN", {
            minimumFractionDigits: 2
        })}`;

    const totalSales = sales.reduce(
        (sum, sale) =>
            sum +
            Number(sale.totalAmount || 0),
        0
    );

    const totalPurchases = purchases.reduce(
        (sum, purchase) =>
            sum +
            Number(purchase.totalAmount || 0),
        0
    );

    const totalExpenses = expenses.reduce(
        (sum, expense) =>
            sum +
            Number(expense.amount || 0),
        0
    );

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

    const renderSalesReport = () => {

        if (sales.length === 0) {

            return (
                <EmptyReport
                    title="No Sales Data"
                    text="There are no sales records available for this organization."
                />
            );

        }

        return (
            <div>

                <div style={styles.metricGrid}>

                    <MetricCard
                        label="TOTAL SALES"
                        value={money(totalSales)}
                    />

                    <MetricCard
                        label="TOTAL INVOICES"
                        value={sales.length}
                    />

                    <MetricCard
                        label="AVERAGE SALE"
                        value={money(
                            totalSales /
                            sales.length
                        )}
                    />

                </div>

                <div style={styles.tableCard}>

                    <div style={styles.tableWrapper}>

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
                                            key={sale._id}
                                            style={styles.tr}
                                        >

                                            <td style={styles.td}>
                                                {sale.invoiceNumber ||
                                                    "N/A"}
                                            </td>

                                            <td style={styles.td}>
                                                {sale.customer?.name ||
                                                    "N/A"}
                                            </td>

                                            <td
                                                style={{
                                                    ...styles.td,
                                                    color: "#0f172a",
                                                    fontWeight: 900
                                                }}
                                            >
                                                {money(
                                                    sale.totalAmount
                                                )}
                                            </td>

                                            <td style={styles.td}>
                                                <span
                                                    style={{
                                                        ...styles.badge,
                                                        background:
                                                            sale.paymentStatus ===
                                                            "Paid"
                                                                ? "#dcfce7"
                                                                : "#fef3c7",
                                                        color:
                                                            sale.paymentStatus ===
                                                            "Paid"
                                                                ? "#166534"
                                                                : "#92400e"
                                                    }}
                                                >
                                                    {sale.paymentStatus ||
                                                        "Pending"}
                                                </span>
                                            </td>

                                            <td style={styles.td}>
                                                {sale.createdAt
                                                    ? new Date(
                                                        sale.createdAt
                                                    ).toLocaleDateString(
                                                        "en-IN"
                                                    )
                                                    : "-"}
                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>
        );

    };

    const renderPurchaseReport = () => {

        if (purchases.length === 0) {

            return (
                <EmptyReport
                    title="No Purchase Data"
                    text="There are no purchase records available for this organization."
                />
            );

        }

        return (
            <div>

                <div style={styles.metricGrid}>

                    <MetricCard
                        label="TOTAL PURCHASES"
                        value={money(totalPurchases)}
                    />

                    <MetricCard
                        label="TOTAL RECORDS"
                        value={purchases.length}
                    />

                    <MetricCard
                        label="AVERAGE PURCHASE"
                        value={money(
                            totalPurchases /
                            purchases.length
                        )}
                    />

                </div>

                <div style={styles.tableCard}>

                    <div style={styles.tableWrapper}>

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
                                            style={styles.tr}
                                        >

                                            <td style={styles.td}>
                                                {
                                                    purchase.invoiceNumber ||
                                                    "N/A"
                                                }
                                            </td>

                                            <td style={styles.td}>
                                                {
                                                    purchase.supplier?.name ||
                                                    "N/A"
                                                }
                                            </td>

                                            <td
                                                style={{
                                                    ...styles.td,
                                                    color: "#0f172a",
                                                    fontWeight: 900
                                                }}
                                            >
                                                {money(
                                                    purchase.totalAmount
                                                )}
                                            </td>

                                            <td style={styles.td}>

                                                <span
                                                    style={{
                                                        ...styles.badge,
                                                        background:
                                                            purchase.paymentStatus ===
                                                            "Paid"
                                                                ? "#dcfce7"
                                                                : "#fef3c7",
                                                        color:
                                                            purchase.paymentStatus ===
                                                            "Paid"
                                                                ? "#166534"
                                                                : "#92400e"
                                                    }}
                                                >
                                                    {
                                                        purchase.paymentStatus ||
                                                        "Pending"
                                                    }
                                                </span>

                                            </td>

                                            <td style={styles.td}>
                                                {purchase.createdAt
                                                    ? new Date(
                                                        purchase.createdAt
                                                    ).toLocaleDateString(
                                                        "en-IN"
                                                    )
                                                    : "-"}
                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>
        );

    };

    const renderExpenseReport = () => {

        if (expenses.length === 0) {

            return (
                <EmptyReport
                    title="No Expense Data"
                    text="There are no expense records available for this organization."
                />
            );

        }

        return (
            <div>

                <div style={styles.metricGrid}>

                    <MetricCard
                        label="TOTAL EXPENSES"
                        value={money(totalExpenses)}
                    />

                    <MetricCard
                        label="TOTAL RECORDS"
                        value={expenses.length}
                    />

                    <MetricCard
                        label="AVERAGE EXPENSE"
                        value={money(
                            totalExpenses /
                            expenses.length
                        )}
                    />

                </div>

                <div style={styles.tableCard}>

                    <div style={styles.tableWrapper}>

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
                                            style={styles.tr}
                                        >

                                            <td style={styles.td}>
                                                {
                                                    expense.title ||
                                                    "N/A"
                                                }
                                            </td>

                                            <td style={styles.td}>

                                                <span
                                                    style={
                                                        styles.categoryBadge
                                                    }
                                                >
                                                    {
                                                        expense.category ||
                                                        "Other"
                                                    }
                                                </span>

                                            </td>

                                            <td
                                                style={{
                                                    ...styles.td,
                                                    color: "#0f172a",
                                                    fontWeight: 900
                                                }}
                                            >
                                                {money(
                                                    expense.amount
                                                )}
                                            </td>

                                            <td style={styles.td}>
                                                {
                                                    expense.description ||
                                                    "-"
                                                }
                                            </td>

                                            <td style={styles.td}>
                                                {expense.expenseDate
                                                    ? new Date(
                                                        expense.expenseDate
                                                    ).toLocaleDateString(
                                                        "en-IN"
                                                    )
                                                    : "-"}
                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>
        );

    };

    const renderActiveReport = () => {

        if (activeReport === "Sales") {
            return renderSalesReport();
        }

        if (activeReport === "Purchases") {
            return renderPurchaseReport();
        }

        return renderExpenseReport();

    };

    if (loading) {

        return (
            <div style={styles.loadingPage}>

                <div style={styles.spinner}></div>

                <h3 style={styles.loadingTitle}>
                    Loading Reports...
                </h3>

                <p style={styles.loadingText}>
                    Fetching sales, purchases and expenses.
                </p>

            </div>
        );

    }

    return (

        <div style={styles.page}>

            <div style={styles.container}>

                {/* HEADER */}

                <div style={styles.header}>

                    <div>

                        <div style={styles.eyebrow}>
                            BUSINESS REPORTING
                        </div>

                        <h1 style={styles.title}>
                            Reports
                        </h1>

                        <p style={styles.subtitle}>
                            Analyze sales, purchases and business expenses.
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={loadReports}
                        style={styles.refreshButton}
                    >
                        ↻ Refresh
                    </button>

                </div>


                {/* REPORT SELECTOR */}

                <div style={styles.reportGrid}>

                    {reports.map((report) => (

                        <button
                            key={report.name}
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

                            <div style={styles.reportIcon}>
                                {report.icon}
                            </div>

                            <div>

                                <h3 style={styles.reportTitle}>
                                    {report.name} Report
                                </h3>

                                <p style={styles.reportDescription}>
                                    {report.description}
                                </p>

                            </div>

                            <span style={styles.arrow}>
                                →
                            </span>

                        </button>

                    ))}

                </div>


                {/* REPORT CONTENT */}

                <div style={styles.contentCard}>

                    <div style={styles.contentHeader}>

                        <div>

                            <div style={styles.contentEyebrow}>
                                LIVE REPORT
                            </div>

                            <h2 style={styles.contentTitle}>
                                {activeReport} Report
                            </h2>

                        </div>

                        <button
                            type="button"
                            onClick={() =>
                                window.print()
                            }
                            style={styles.printButton}
                        >
                            🖨 Print
                        </button>

                    </div>

                    <div style={styles.contentBody}>

                        {renderActiveReport()}

                    </div>

                </div>

            </div>

        </div>
    );
};


// =====================================================
// COMPONENTS
// =====================================================

const MetricCard = ({
    label,
    value
}) => {

    return (
        <div style={styles.metricCard}>

            <div style={styles.metricLabel}>
                {label}
            </div>

            <div style={styles.metricValue}>
                {value}
            </div>

        </div>
    );

};


const EmptyReport = ({
    title,
    text
}) => {

    return (
        <div style={styles.emptyState}>

            <div style={styles.emptyIcon}>
                📊
            </div>

            <h3 style={styles.emptyTitle}>
                {title}
            </h3>

            <p style={styles.emptyText}>
                {text}
            </p>

        </div>
    );

};


// =====================================================
// STYLES
// =====================================================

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
        border: "1px solid #dbe3ef",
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
        borderBottom: "1px solid #e2e8f0"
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
        border: "1px solid #cbd5e1",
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
        border: "1px solid #e2e8f0",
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
        border: "1px solid #e2e8f0",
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
        borderBottom: "1px solid #e2e8f0"
    },

    tr: {
        borderBottom: "1px solid #eef2f7"
    },

    td: {
        padding: "14px 16px",
        color: "#334155",
        verticalAlign: "middle"
    },

    badge: {
        display: "inline-block",
        padding: "6px 10px",
        borderRadius: "999px",
        fontSize: "11px",
        fontWeight: 900
    },

    categoryBadge: {
        display: "inline-block",
        padding: "6px 10px",
        borderRadius: "999px",
        background: "#eff6ff",
        color: "#1d4ed8",
        fontSize: "11px",
        fontWeight: 900
    },

    emptyState: {
        minHeight: "320px",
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
        border: "4px solid #dbeafe",
        borderTopColor: "#2563eb"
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