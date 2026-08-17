import { useEffect, useState } from "react";

import {
    getDashboard,
    getRecentActivities
} from "../../services/dashboardService";

const Dashboard = () => {

    const [dashboard, setDashboard] = useState(null);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadDashboard = async () => {

        try {

            setRefreshing(true);

            const dashboardResponse =
                await getDashboard();

            const activityResponse =
                await getRecentActivities();

            console.log(
                "Dashboard Response:",
                dashboardResponse
            );

            console.log(
                "Activity Response:",
                activityResponse
            );

            setDashboard(
                dashboardResponse?.data || null
            );

            setActivities(
                activityResponse?.data || []
            );

        } catch (error) {

            console.error(
                "Dashboard Error:",
                error
            );

        } finally {

            setLoading(false);
            setRefreshing(false);

        }

    };

    useEffect(() => {

        loadDashboard();

    }, []);

    const money = (value = 0) => {

        return `₹ ${Number(value).toLocaleString("en-IN")}`;

    };

    if (loading) {

        return (
            <div style={styles.loadingPage}>

                <div style={styles.spinner}></div>

                <h3 style={styles.loadingTitle}>
                    Loading Dashboard...
                </h3>

                <p style={styles.loadingText}>
                    Preparing your business overview
                </p>

            </div>
        );

    }

    return (

        <div style={styles.page}>

            {/* =========================
                HEADER
            ========================= */}

            <div style={styles.header}>

                <div>

                    <div style={styles.eyebrow}>
                        BUSINESS OVERVIEW
                    </div>

                    <h1 style={styles.heading}>
                        Dashboard
                    </h1>

                    <p style={styles.subtitle}>
                        Track your business performance,
                        revenue and activity.
                    </p>

                </div>

                <button
                    type="button"
                    onClick={loadDashboard}
                    disabled={refreshing}
                    style={styles.refreshButton}
                >
                    {refreshing
                        ? "Refreshing..."
                        : "↻ Refresh"}
                </button>

            </div>


            {/* =========================
                MAIN STATS
            ========================= */}

            <div style={styles.statsGrid}>

                <div style={styles.statCard}>

                    <div
                        style={{
                            ...styles.statIcon,
                            background: "#dbeafe",
                            color: "#1d4ed8"
                        }}
                    >
                        ↗
                    </div>

                    <div>

                        <div style={styles.cardLabel}>
                            Total Sales
                        </div>

                        <div style={styles.cardValue}>
                            {dashboard?.totalSales || 0}
                        </div>

                    </div>

                </div>


                <div style={styles.statCard}>

                    <div
                        style={{
                            ...styles.statIcon,
                            background: "#dcfce7",
                            color: "#15803d"
                        }}
                    >
                        ₹
                    </div>

                    <div>

                        <div style={styles.cardLabel}>
                            Sales Revenue
                        </div>

                        <div style={styles.cardValue}>
                            {money(
                                dashboard?.totalSalesAmount
                            )}
                        </div>

                    </div>

                </div>


                <div style={styles.statCard}>

                    <div
                        style={{
                            ...styles.statIcon,
                            background: "#ede9fe",
                            color: "#6d28d9"
                        }}
                    >
                        ↓
                    </div>

                    <div>

                        <div style={styles.cardLabel}>
                            Total Purchases
                        </div>

                        <div style={styles.cardValue}>
                            {dashboard?.totalPurchases || 0}
                        </div>

                    </div>

                </div>


                <div style={styles.statCard}>

                    <div
                        style={{
                            ...styles.statIcon,
                            background: "#ffedd5",
                            color: "#c2410c"
                        }}
                    >
                        ₹
                    </div>

                    <div>

                        <div style={styles.cardLabel}>
                            Purchase Cost
                        </div>

                        <div style={styles.cardValue}>
                            {money(
                                dashboard?.totalPurchaseAmount
                            )}
                        </div>

                    </div>

                </div>


                <div style={styles.statCard}>

                    <div
                        style={{
                            ...styles.statIcon,
                            background: "#fee2e2",
                            color: "#b91c1c"
                        }}
                    >
                        !
                    </div>

                    <div>

                        <div style={styles.cardLabel}>
                            Total Expenses
                        </div>

                        <div style={styles.cardValue}>
                            {dashboard?.totalExpenses || 0}
                        </div>

                    </div>

                </div>


                <div style={styles.statCard}>

                    <div
                        style={{
                            ...styles.statIcon,
                            background: "#fce7f3",
                            color: "#be185d"
                        }}
                    >
                        ₹
                    </div>

                    <div>

                        <div style={styles.cardLabel}>
                            Expense Amount
                        </div>

                        <div style={styles.cardValue}>
                            {money(
                                dashboard?.totalExpenseAmount
                            )}
                        </div>

                    </div>

                </div>

            </div>


            {/* =========================
                BUSINESS SUMMARY
            ========================= */}

            <section style={styles.section}>

                <div style={styles.sectionHeader}>

                    <div>

                        <h2 style={styles.sectionTitle}>
                            Business Summary
                        </h2>

                        <p style={styles.sectionSubtitle}>
                            Overall financial position
                        </p>

                    </div>

                </div>


                <div style={styles.summaryGrid}>

                    <div
                        style={{
                            ...styles.summaryCard,
                            background: "#eff6ff",
                            borderColor: "#bfdbfe"
                        }}
                    >

                        <span style={styles.summaryLabel}>
                            Revenue
                        </span>

                        <strong style={styles.summaryValue}>
                            {money(
                                dashboard?.totalSalesAmount
                            )}
                        </strong>

                    </div>


                    <div
                        style={{
                            ...styles.summaryCard,
                            background: "#f5f3ff",
                            borderColor: "#ddd6fe"
                        }}
                    >

                        <span style={styles.summaryLabel}>
                            Purchase Cost
                        </span>

                        <strong style={styles.summaryValue}>
                            {money(
                                dashboard?.totalPurchaseAmount
                            )}
                        </strong>

                    </div>


                    <div
                        style={{
                            ...styles.summaryCard,
                            background: "#fef2f2",
                            borderColor: "#fecaca"
                        }}
                    >

                        <span style={styles.summaryLabel}>
                            Expenses
                        </span>

                        <strong style={styles.summaryValue}>
                            {money(
                                dashboard?.totalExpenseAmount
                            )}
                        </strong>

                    </div>

                </div>


                {/* Net Business */}
                <div style={styles.netCard}>

                    <div>

                        <div style={styles.netLabel}>
                            NET BUSINESS AMOUNT
                        </div>

                        <div style={styles.netValue}>
                            {money(
                                dashboard?.netBusinessAmount
                            )}
                        </div>

                    </div>

                    <div style={styles.netBadge}>
                        Overall
                    </div>

                </div>

            </section>


            {/* =========================
                PAYMENT SUMMARY
            ========================= */}

            <section style={styles.section}>

                <h2 style={styles.sectionTitle}>
                    Sales Payment Summary
                </h2>

                <p style={styles.sectionSubtitle}>
                    Current collection status
                </p>


                <div style={styles.summaryGrid}>

                    <div style={styles.paymentCard}>

                        <span style={styles.summaryLabel}>
                            Paid
                        </span>

                        <strong
                            style={{
                                ...styles.summaryValue,
                                color: "#15803d"
                            }}
                        >
                            {money(
                                dashboard?.paidSales
                            )}
                        </strong>

                    </div>


                    <div style={styles.paymentCard}>

                        <span style={styles.summaryLabel}>
                            Pending
                        </span>

                        <strong
                            style={{
                                ...styles.summaryValue,
                                color: "#b45309"
                            }}
                        >
                            {money(
                                dashboard?.pendingSales
                            )}
                        </strong>

                    </div>


                    <div style={styles.paymentCard}>

                        <span style={styles.summaryLabel}>
                            Partial
                        </span>

                        <strong
                            style={{
                                ...styles.summaryValue,
                                color: "#7c3aed"
                            }}
                        >
                            {money(
                                dashboard?.partialSales
                            )}
                        </strong>

                    </div>

                </div>

            </section>


            {/* =========================
                LOW STOCK + RECENT SALES
            ========================= */}

            <div style={styles.twoColumn}>

                {/* Low Stock */}
                <section style={styles.tableCard}>

                    <div style={styles.tableHeader}>

                        <div>

                            <h2 style={styles.sectionTitle}>
                                Low Stock Products
                            </h2>

                            <p style={styles.sectionSubtitle}>
                                Products that need attention
                            </p>

                        </div>

                    </div>


                    <div style={styles.tableWrapper}>

                        <table style={styles.table}>

                            <thead>

                                <tr>

                                    <th>Product</th>
                                    <th>SKU</th>
                                    <th>Stock</th>
                                    <th>Minimum</th>

                                </tr>

                            </thead>


                            <tbody>

                                {dashboard?.lowStockProducts?.length > 0
                                    ? (

                                        dashboard.lowStockProducts.map(
                                            (product) => (

                                                <tr
                                                    key={
                                                        product._id
                                                    }
                                                >

                                                    <td
                                                        style={
                                                            styles.boldText
                                                        }
                                                    >
                                                        {
                                                            product.name
                                                        }
                                                    </td>

                                                    <td>
                                                        {
                                                            product.sku ||
                                                            "N/A"
                                                        }
                                                    </td>

                                                    <td>

                                                        <span
                                                            style={{
                                                                ...styles.stockBadge,
                                                                background:
                                                                    product.currentStock <= 0
                                                                        ? "#fee2e2"
                                                                        : "#fef3c7",
                                                                color:
                                                                    product.currentStock <= 0
                                                                        ? "#b91c1c"
                                                                        : "#92400e"
                                                            }}
                                                        >
                                                            {
                                                                product.currentStock ??
                                                                0
                                                            }
                                                        </span>

                                                    </td>

                                                    <td
                                                        style={
                                                            styles.boldText
                                                        }
                                                    >
                                                        {
                                                            product.minimumStock ??
                                                            0
                                                        }
                                                    </td>

                                                </tr>

                                            )
                                        )

                                    )
                                    : (

                                        <tr>

                                            <td
                                                colSpan="4"
                                                style={styles.emptyState}
                                            >
                                                No Low Stock Products
                                            </td>

                                        </tr>

                                    )}

                            </tbody>

                        </table>

                    </div>

                </section>


                {/* Recent Sales */}
                <section style={styles.tableCard}>

                    <div style={styles.tableHeader}>

                        <div>

                            <h2 style={styles.sectionTitle}>
                                Recent Sales
                            </h2>

                            <p style={styles.sectionSubtitle}>
                                Latest sales activity
                            </p>

                        </div>

                    </div>


                    <div style={styles.tableWrapper}>

                        <table style={styles.table}>

                            <thead>

                                <tr>

                                    <th>Invoice</th>
                                    <th>Customer</th>
                                    <th>Amount</th>
                                    <th>Status</th>

                                </tr>

                            </thead>


                            <tbody>

                                {activities.length > 0
                                    ? (

                                        activities.map(
                                            (sale) => (

                                                <tr
                                                    key={
                                                        sale._id
                                                    }
                                                >

                                                    <td
                                                        style={
                                                            styles.boldText
                                                        }
                                                    >
                                                        {
                                                            sale.invoiceNumber ||
                                                            "N/A"
                                                        }
                                                    </td>

                                                    <td
                                                        style={
                                                            styles.boldText
                                                        }
                                                    >
                                                        {
                                                            sale.customer?.name ||
                                                            "N/A"
                                                        }
                                                    </td>

                                                    <td
                                                        style={
                                                            styles.amountText
                                                        }
                                                    >
                                                        {money(
                                                            sale.totalAmount
                                                        )}
                                                    </td>

                                                    <td>

                                                        <span
                                                            style={{
                                                                ...styles.statusBadge,

                                                                background:
                                                                    sale.paymentStatus ===
                                                                    "Paid"
                                                                        ? "#dcfce7"
                                                                        : sale.paymentStatus ===
                                                                          "Partial"
                                                                        ? "#ede9fe"
                                                                        : "#fef3c7",

                                                                color:
                                                                    sale.paymentStatus ===
                                                                    "Paid"
                                                                        ? "#166534"
                                                                        : sale.paymentStatus ===
                                                                          "Partial"
                                                                        ? "#6d28d9"
                                                                        : "#92400e"
                                                            }}
                                                        >
                                                            {
                                                                sale.paymentStatus ||
                                                                "Pending"
                                                            }
                                                        </span>

                                                    </td>

                                                </tr>

                                            )
                                        )

                                    )
                                    : (

                                        <tr>

                                            <td
                                                colSpan="4"
                                                style={
                                                    styles.emptyState
                                                }
                                            >
                                                No Recent Sales
                                            </td>

                                        </tr>

                                    )}

                            </tbody>

                        </table>

                    </div>

                </section>

            </div>

        </div>

    );

};


/* =========================
   STYLES
========================= */

const styles = {

    page: {
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "32px",
        color: "#0f172a"
    },

    loadingPage: {
        minHeight: "80vh",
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
        borderTopColor: "#2563eb",
        animation: "spin 1s linear infinite"
    },

    loadingTitle: {
        marginTop: "15px",
        marginBottom: "4px",
        color: "#0f172a",
        fontWeight: 900
    },

    loadingText: {
        margin: 0,
        color: "#64748b"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "20px",
        marginBottom: "30px"
    },

    eyebrow: {
        fontSize: "11px",
        fontWeight: 900,
        letterSpacing: "1.6px",
        color: "#2563eb",
        marginBottom: "7px"
    },

    heading: {
        margin: 0,
        fontSize: "34px",
        lineHeight: 1.1,
        fontWeight: 900,
        color: "#0f172a"
    },

    subtitle: {
        marginTop: "8px",
        marginBottom: 0,
        color: "#475569",
        fontSize: "14px",
        fontWeight: 500
    },

    refreshButton: {
        border: "none",
        background: "#0f172a",
        color: "#ffffff",
        borderRadius: "10px",
        padding: "11px 17px",
        fontWeight: 800,
        fontSize: "13px",
        cursor: "pointer",
        boxShadow: "0 5px 14px rgba(15,23,42,0.12)"
    },

    statsGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "16px"
    },

    statCard: {
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "16px",
        padding: "20px",
        display: "flex",
        alignItems: "center",
        gap: "14px",
        boxShadow:
            "0 8px 24px rgba(15,23,42,0.06)"
    },

    statIcon: {
        width: "46px",
        height: "46px",
        borderRadius: "12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "18px",
        fontWeight: 900,
        flexShrink: 0
    },

    cardLabel: {
        fontSize: "12px",
        color: "#475569",
        fontWeight: 800,
        marginBottom: "7px"
    },

    cardValue: {
        fontSize: "28px",
        fontWeight: 950,
        color: "#0f172a",
        lineHeight: 1.15,
        letterSpacing: "-0.4px"
    },

    section: {
        marginTop: "30px"
    },

    sectionHeader: {
        marginBottom: "16px"
    },

    sectionTitle: {
        margin: 0,
        fontSize: "20px",
        fontWeight: 900,
        color: "#0f172a"
    },

    sectionSubtitle: {
        margin: "5px 0 0",
        fontSize: "13px",
        fontWeight: 500,
        color: "#64748b"
    },

    summaryGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "16px",
        marginTop: "16px"
    },

    summaryCard: {
        padding: "22px",
        borderRadius: "16px",
        border: "1px solid",
        boxShadow:
            "0 6px 18px rgba(15,23,42,0.04)"
    },

    summaryLabel: {
        display: "block",
        color: "#475569",
        fontSize: "12px",
        fontWeight: 800
    },

    summaryValue: {
        display: "block",
        marginTop: "9px",
        color: "#0f172a",
        fontSize: "28px",
        fontWeight: 950
    },

    netCard: {
        marginTop: "16px",
        background: "#0f172a",
        borderRadius: "18px",
        padding: "24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#ffffff",
        boxShadow:
            "0 10px 24px rgba(15,23,42,0.12)"
    },

    netLabel: {
        color: "#94a3b8",
        fontSize: "11px",
        fontWeight: 900,
        letterSpacing: "1px"
    },

    netValue: {
        marginTop: "7px",
        color: "#ffffff",
        fontSize: "34px",
        fontWeight: 950,
        lineHeight: 1.1
    },

    netBadge: {
        background: "#1e293b",
        color: "#e2e8f0",
        padding: "8px 12px",
        borderRadius: "999px",
        fontSize: "11px",
        fontWeight: 800
    },

    paymentCard: {
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "16px",
        padding: "22px",
        boxShadow:
            "0 6px 18px rgba(15,23,42,0.04)"
    },

    twoColumn: {
        display: "grid",
        gridTemplateColumns:
            "repeat(auto-fit, minmax(420px, 1fr))",
        gap: "20px",
        marginTop: "30px"
    },

    tableCard: {
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "18px",
        overflow: "hidden",
        boxShadow:
            "0 8px 24px rgba(15,23,42,0.05)"
    },

    tableHeader: {
        padding: "20px 22px",
        borderBottom: "1px solid #e2e8f0",
        background: "#ffffff"
    },

    tableWrapper: {
        overflowX: "auto"
    },

    table: {
        width: "100%",
        borderCollapse: "collapse",
        fontSize: "13px",
        color: "#334155"
    },

    boldText: {
        fontWeight: 800,
        color: "#0f172a"
    },

    amountText: {
        fontWeight: 900,
        color: "#0f172a"
    },

    stockBadge: {
        display: "inline-block",
        padding: "5px 9px",
        borderRadius: "999px",
        fontSize: "11px",
        fontWeight: 900
    },

    statusBadge: {
        display: "inline-block",
        padding: "5px 9px",
        borderRadius: "999px",
        fontSize: "11px",
        fontWeight: 900
    },

    emptyState: {
        padding: "32px",
        textAlign: "center",
        color: "#64748b",
        fontWeight: 600
    }

};

export default Dashboard;