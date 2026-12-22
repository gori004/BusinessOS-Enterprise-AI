import { useEffect, useState } from "react";
import {
    Activity,
    ArrowDownToLine,
    ArrowUpRight,
    BadgeIndianRupee,
    Boxes,
    Receipt,
    RefreshCw
} from "lucide-react";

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

        <div className="business-dashboard" style={styles.page}>

            <style>{responsiveStyles}</style>

            {/* =========================
                HEADER
            ========================= */}

            <div className="dashboard-header" style={styles.header}>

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
                    <RefreshCw
                        size={15}
                        aria-hidden="true"
                        className={refreshing ? "dashboard-refreshing" : ""}
                    />
                    {refreshing ? "Refreshing..." : "Refresh"}
                </button>

            </div>


            {/* =========================
                MAIN STATS
            ========================= */}

            <div className="dashboard-stats" style={styles.statsGrid}>

                <div style={styles.statCard}>

                    <div
                        style={{
                            ...styles.statIcon,
                            background: "#dbeafe",
                            color: "#1d4ed8"
                        }}
                    >
                        <ArrowUpRight size={20} aria-hidden="true" />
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
                        <BadgeIndianRupee size={20} aria-hidden="true" />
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
                        <ArrowDownToLine size={20} aria-hidden="true" />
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
                        <Boxes size={20} aria-hidden="true" />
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
                        <Activity size={20} aria-hidden="true" />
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
                        <Receipt size={20} aria-hidden="true" />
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


                <div className="dashboard-summary-grid" style={styles.summaryGrid}>

                    <div
                        style={{
                            ...styles.summaryCard,
                            background: "#ffffff",
                            borderColor: "#dce3ec"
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
                            background: "#ffffff",
                            borderColor: "#dce3ec"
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
                            background: "#ffffff",
                            borderColor: "#dce3ec"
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


                <div className="dashboard-summary-grid" style={styles.summaryGrid}>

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

            <div className="dashboard-columns" style={styles.twoColumn}>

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

const responsiveStyles = `
    .business-dashboard,
    .business-dashboard * {
        box-sizing: border-box;
    }

    .business-dashboard {
        font-family: "Segoe UI", Arial, sans-serif;
    }

    .business-dashboard .dashboard-stats {
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    }

    .business-dashboard .dashboard-summary-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    }

    .business-dashboard .dashboard-columns {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    }

    .business-dashboard table th,
    .business-dashboard table td {
        padding: 13px 16px;
        text-align: left;
        white-space: nowrap;
    }

    .business-dashboard table th {
        background: #f7f9fc;
        color: #64748b;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.07em;
        text-transform: uppercase;
    }

    .business-dashboard table tbody tr + tr {
        border-top: 1px solid #edf1f6;
    }

    .business-dashboard table tbody tr:hover {
        background: #f8fbff;
    }

    .business-dashboard button:hover:not(:disabled) {
        background: #1e40af !important;
    }

    .business-dashboard button:disabled {
        cursor: wait;
        opacity: 0.75;
    }

    .dashboard-refreshing {
        animation: dashboard-spin 0.9s linear infinite;
    }

    @keyframes dashboard-spin {
        to { transform: rotate(360deg); }
    }

    @media (max-width: 1024px) {
        .business-dashboard .dashboard-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        }

        .business-dashboard .dashboard-summary-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        }

        .business-dashboard .dashboard-columns {
            grid-template-columns: minmax(0, 1fr) !important;
        }
    }

    @media (max-width: 600px) {
        .business-dashboard {
            padding: 20px 14px !important;
        }

        .business-dashboard .dashboard-header {
            align-items: flex-start !important;
            flex-direction: column;
            gap: 16px !important;
        }

        .business-dashboard .dashboard-stats,
        .business-dashboard .dashboard-summary-grid {
            grid-template-columns: minmax(0, 1fr) !important;
        }

        .business-dashboard .dashboard-columns {
            margin-top: 22px !important;
        }
    }
`;

const styles = {

    page: {
        minHeight: "100vh",
        background: "#f3f6fa",
        padding: "30px 34px",
        color: "#172b4d"
    },

    loadingPage: {
        minHeight: "80vh",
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
        border: "4px solid #dbe5f2",
        borderTopColor: "#1769aa",
        animation: "spin 1s linear infinite"
    },

    loadingTitle: {
        marginTop: "15px",
        marginBottom: "4px",
        color: "#172b4d",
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
        color: "#1769aa",
        marginBottom: "7px"
    },

    heading: {
        margin: 0,
        fontSize: "32px",
        lineHeight: 1.1,
        fontWeight: 900,
        color: "#172b4d"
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
        background: "#17365d",
        color: "#ffffff",
        borderRadius: "6px",
        padding: "10px 15px",
        fontWeight: 800,
        fontSize: "13px",
        cursor: "pointer",
        boxShadow: "0 2px 5px rgba(23,54,93,0.16)",
        display: "inline-flex",
        alignItems: "center",
        gap: "8px"
    },

    statsGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(3, minmax(0, 1fr))",
        gap: "16px",
        marginTop: "24px"
    },

    statCard: {
        background: "#ffffff",
        border: "1px solid #dce3ec",
        borderRadius: "8px",
        padding: "19px 20px",
        display: "flex",
        alignItems: "center",
        gap: "14px",
        boxShadow:
            "0 2px 8px rgba(23,43,77,0.045)"
    },

    statIcon: {
        width: "46px",
        height: "46px",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "18px",
        fontWeight: 900,
        flexShrink: 0
    },

    cardLabel: {
        fontSize: "12px",
        color: "#64748b",
        fontWeight: 800,
        marginBottom: "7px"
    },

    cardValue: {
        fontSize: "25px",
        fontWeight: 800,
        color: "#172b4d",
        lineHeight: 1.2
    },

    section: {
        marginTop: "28px"
    },

    sectionHeader: {
        marginBottom: "16px"
    },

    sectionTitle: {
        margin: 0,
        fontSize: "18px",
        fontWeight: 750,
        color: "#172b4d"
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
            "repeat(3, minmax(0, 1fr))",
        gap: "14px",
        marginTop: "16px"
    },

    summaryCard: {
        padding: "20px",
        borderRadius: "8px",
        border: "1px solid",
        boxShadow:
            "0 2px 8px rgba(23,43,77,0.035)"
    },

    summaryLabel: {
        display: "block",
        color: "#526581",
        fontSize: "12px",
        fontWeight: 800
    },

    summaryValue: {
        display: "block",
        marginTop: "9px",
        color: "#172b4d",
        fontSize: "25px",
        fontWeight: 800
    },

    netCard: {
        marginTop: "16px",
        background: "#17365d",
        borderRadius: "8px",
        padding: "24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#ffffff",
        boxShadow:
            "0 4px 12px rgba(23,54,93,0.16)"
    },

    netLabel: {
        color: "#b8c8da",
        fontSize: "11px",
        fontWeight: 900,
        letterSpacing: "1px"
    },

    netValue: {
        marginTop: "7px",
        color: "#ffffff",
        fontSize: "32px",
        fontWeight: 800,
        lineHeight: 1.1
    },

    netBadge: {
        background: "#24466d",
        color: "#e2e8f0",
        padding: "8px 12px",
        borderRadius: "4px",
        fontSize: "11px",
        fontWeight: 800
    },

    paymentCard: {
        background: "#ffffff",
        border: "1px solid #dce3ec",
        borderRadius: "8px",
        padding: "22px",
        boxShadow:
            "0 2px 8px rgba(23,43,77,0.035)"
    },

    twoColumn: {
        display: "grid",
        gridTemplateColumns:
            "repeat(2, minmax(0, 1fr))",
        gap: "18px",
        marginTop: "28px"
    },

    tableCard: {
        background: "#ffffff",
        border: "1px solid #dce3ec",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow:
            "0 2px 8px rgba(23,43,77,0.045)"
    },

    tableHeader: {
        padding: "18px 20px",
        borderBottom: "1px solid #e7edf4",
        background: "#ffffff"
    },

    tableWrapper: {
        overflowX: "auto"
    },

    table: {
        width: "100%",
        borderCollapse: "collapse",
        fontSize: "13px",
        color: "#354966"
    },

    boldText: {
        fontWeight: 800,
        color: "#172b4d"
    },

    amountText: {
        fontWeight: 900,
        color: "#1769aa"
    },

    stockBadge: {
        display: "inline-block",
        padding: "5px 9px",
        borderRadius: "4px",
        fontSize: "11px",
        fontWeight: 900
    },

    statusBadge: {
        display: "inline-block",
        padding: "5px 9px",
        borderRadius: "4px",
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