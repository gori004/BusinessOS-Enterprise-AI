import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
    getSales,
    deleteSale,
    updateSale
} from "../../services/salesService";

const SalesList = () => {

    const [sales, setSales] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSales();
    }, []);

    const loadSales = async () => {

        try {

            setLoading(true);

            const response = await getSales();

            setSales(
                Array.isArray(response?.data)
                    ? response.data
                    : []
            );

        } catch (error) {

            console.error(
                "Sales Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load sales"
            );

        } finally {

            setLoading(false);

        }

    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this sale?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await deleteSale(id);

            toast.success(
                "Sale Deleted Successfully"
            );

            loadSales();

        } catch (error) {

            console.error(
                "Delete Sale Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Delete Failed"
            );

        }

    };

    const handlePaymentStatusChange = async (
        id,
        status
    ) => {

        try {

            await updateSale(
                id,
                {
                    paymentStatus: status
                }
            );

            toast.success(
                "Payment Status Updated"
            );

            loadSales();

        } catch (error) {

            console.error(
                "Payment Status Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to update payment status"
            );

        }

    };

    const filteredSales = sales.filter(
        (sale) => {

            const invoiceNumber =
                sale.invoiceNumber
                    ?.toLowerCase() || "";

            const customerName =
                sale.customer?.name
                    ?.toLowerCase() || "";

            const searchValue =
                search.toLowerCase().trim();

            if (!searchValue) {
                return true;
            }

            return (
                invoiceNumber.includes(
                    searchValue
                ) ||
                customerName.includes(
                    searchValue
                )
            );

        }
    );

    const money = (value = 0) =>
        `₹ ${Number(value).toLocaleString("en-IN")}`;

    if (loading) {

        return (
            <div style={styles.loadingPage}>

                <div style={styles.spinner}></div>

                <h3 style={styles.loadingTitle}>
                    Loading Sales...
                </h3>

                <p style={styles.loadingText}>
                    Please wait while we fetch sales invoices.
                </p>

            </div>
        );

    }

    return (

        <div style={styles.page}>

            {/* Header */}
            <div style={styles.header}>

                <div>

                    <div style={styles.eyebrow}>
                        SALES MANAGEMENT
                    </div>

                    <h1 style={styles.title}>
                        Sales
                    </h1>

                    <p style={styles.subtitle}>
                        Manage sales invoices, payments and customers.
                    </p>

                </div>

                <Link
                    to="/sales/add"
                    style={{
                        textDecoration: "none"
                    }}
                >
                    <button
                        type="button"
                        style={styles.addButton}
                    >
                        + Create Sale
                    </button>
                </Link>

            </div>


            {/* Toolbar */}
            <div style={styles.toolbar}>

                <div style={styles.searchWrapper}>

                    <span style={styles.searchIcon}>
                        ⌕
                    </span>

                    <input
                        type="text"
                        placeholder="Search by invoice or customer..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        style={styles.searchInput}
                    />

                </div>

                <div style={styles.countBox}>
                    {filteredSales.length} Sales
                </div>

            </div>


            {/* Table */}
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
                                    Total
                                </th>

                                <th style={styles.th}>
                                    Payment
                                </th>

                                <th style={styles.th}>
                                    Date
                                </th>

                                <th
                                    style={{
                                        ...styles.th,
                                        textAlign: "right"
                                    }}
                                >
                                    Actions
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredSales.length > 0 ? (

                                filteredSales.map(
                                    (sale) => {

                                        const status =
                                            sale.paymentStatus ||
                                            "Pending";

                                        return (

                                            <tr
                                                key={sale._id}
                                                style={styles.tr}
                                            >

                                                {/* Invoice */}
                                                <td style={styles.td}>

                                                    <div
                                                        style={
                                                            styles.invoiceCell
                                                        }
                                                    >

                                                        <div
                                                            style={
                                                                styles.invoiceIcon
                                                            }
                                                        >
                                                            #
                                                        </div>

                                                        <div>

                                                            <div
                                                                style={
                                                                    styles.invoiceNumber
                                                                }
                                                            >
                                                                {sale.invoiceNumber ||
                                                                    "N/A"}
                                                            </div>

                                                            <div
                                                                style={
                                                                    styles.meta
                                                                }
                                                            >
                                                                Sales Invoice
                                                            </div>

                                                        </div>

                                                    </div>

                                                </td>


                                                {/* Customer */}
                                                <td style={styles.td}>

                                                    <div
                                                        style={
                                                            styles.customerCell
                                                        }
                                                    >

                                                        <div
                                                            style={
                                                                styles.avatar
                                                            }
                                                        >
                                                            {sale.customer?.name
                                                                ?.charAt(0)
                                                                ?.toUpperCase() ||
                                                                "C"}
                                                        </div>

                                                        <div
                                                            style={
                                                                styles.customerName
                                                            }
                                                        >
                                                            {sale.customer?.name ||
                                                                "N/A"}
                                                        </div>

                                                    </div>

                                                </td>


                                                {/* Total */}
                                                <td
                                                    style={{
                                                        ...styles.td,
                                                        color: "#0f172a",
                                                        fontWeight: 900,
                                                        fontSize: "14px"
                                                    }}
                                                >
                                                    {money(
                                                        sale.totalAmount
                                                    )}
                                                </td>


                                                {/* Payment */}
                                                <td style={styles.td}>

                                                    <select
                                                        value={
                                                            status
                                                        }
                                                        onChange={(e) =>
                                                            handlePaymentStatusChange(
                                                                sale._id,
                                                                e.target.value
                                                            )
                                                        }
                                                        style={{
                                                            ...styles.statusSelect,

                                                            background:
                                                                status ===
                                                                "Paid"
                                                                    ? "#f0fdf4"
                                                                    : status ===
                                                                      "Partial"
                                                                    ? "#f5f3ff"
                                                                    : "#fffbeb",

                                                            color:
                                                                status ===
                                                                "Paid"
                                                                    ? "#166534"
                                                                    : status ===
                                                                      "Partial"
                                                                    ? "#6d28d9"
                                                                    : "#92400e"
                                                        }}
                                                    >

                                                        <option value="Pending">
                                                            Pending
                                                        </option>

                                                        <option value="Partial">
                                                            Partial
                                                        </option>

                                                        <option value="Paid">
                                                            Paid
                                                        </option>

                                                    </select>

                                                </td>


                                                {/* Date */}
                                                <td style={styles.td}>

                                                    {sale.createdAt
                                                        ? new Date(
                                                            sale.createdAt
                                                        ).toLocaleDateString(
                                                            "en-IN"
                                                        )
                                                        : "N/A"}

                                                </td>


                                                {/* Actions */}
                                                <td
                                                    style={{
                                                        ...styles.td,
                                                        textAlign: "right"
                                                    }}
                                                >

                                                    <div
                                                        style={
                                                            styles.actionGroup
                                                        }
                                                    >

                                                        <Link
                                                            to={`/sales/invoice/${sale._id}`}
                                                            style={{
                                                                textDecoration:
                                                                    "none"
                                                            }}
                                                        >
                                                            <button
                                                                type="button"
                                                                style={
                                                                    styles.viewButton
                                                                }
                                                            >
                                                                View
                                                            </button>
                                                        </Link>

                                                        <Link
                                                            to={`/sales/edit/${sale._id}`}
                                                            style={{
                                                                textDecoration:
                                                                    "none"
                                                            }}
                                                        >
                                                            <button
                                                                type="button"
                                                                style={
                                                                    styles.editButton
                                                                }
                                                            >
                                                                Edit
                                                            </button>
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    sale._id
                                                                )
                                                            }
                                                            style={
                                                                styles.deleteButton
                                                            }
                                                        >
                                                            Delete
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        );

                                    }
                                )

                            ) : (

                                <tr>

                                    <td
                                        colSpan="6"
                                        style={styles.emptyState}
                                    >

                                        <div
                                            style={
                                                styles.emptyIcon
                                            }
                                        >
                                            💰
                                        </div>

                                        <div
                                            style={
                                                styles.emptyTitle
                                            }
                                        >
                                            No Sales Found
                                        </div>

                                        <div
                                            style={
                                                styles.emptyText
                                            }
                                        >
                                            Try another search or create a new sale.
                                        </div>

                                        <Link
                                            to="/sales/add"
                                            style={{
                                                textDecoration:
                                                    "none"
                                            }}
                                        >
                                            <button
                                                type="button"
                                                style={
                                                    styles.emptyButton
                                                }
                                            >
                                                + Create Sale
                                            </button>
                                        </Link>

                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

};

const styles = {

    page: {
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "32px"
    },

    loadingPage: {
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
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
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "20px",
        marginBottom: "25px"
    },

    eyebrow: {
        fontSize: "11px",
        fontWeight: 900,
        letterSpacing: "1.5px",
        color: "#2563eb",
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

    addButton: {
        border: "none",
        borderRadius: "10px",
        background: "#2563eb",
        color: "#ffffff",
        padding: "12px 18px",
        fontWeight: 900,
        cursor: "pointer",
        boxShadow:
            "0 8px 18px rgba(37,99,235,0.2)"
    },

    toolbar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "15px",
        marginBottom: "18px",
        flexWrap: "wrap"
    },

    searchWrapper: {
        position: "relative",
        flex: 1,
        maxWidth: "600px",
        minWidth: "280px"
    },

    searchIcon: {
        position: "absolute",
        left: "14px",
        top: "50%",
        transform: "translateY(-50%)",
        color: "#64748b",
        fontSize: "20px"
    },

    searchInput: {
        width: "100%",
        boxSizing: "border-box",
        padding: "13px 16px 13px 43px",
        border: "1px solid #dbe3ef",
        borderRadius: "11px",
        background: "#ffffff",
        color: "#0f172a",
        outline: "none",
        fontSize: "14px",
        fontWeight: 500,
        colorScheme: "light",
        boxShadow:
            "0 2px 8px rgba(15,23,42,0.03)"
    },

    countBox: {
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "10px",
        padding: "11px 15px",
        fontSize: "13px",
        fontWeight: 800,
        color: "#475569",
        whiteSpace: "nowrap"
    },

    tableCard: {
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "18px",
        overflow: "hidden",
        boxShadow:
            "0 8px 24px rgba(15,23,42,0.05)"
    },

    tableWrapper: {
        overflowX: "auto"
    },

    table: {
        width: "100%",
        minWidth: "1050px",
        borderCollapse: "collapse",
        fontSize: "13px"
    },

    th: {
        padding: "15px 18px",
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

    tr: {
        borderBottom:
            "1px solid #eef2f7"
    },

    td: {
        padding: "16px 18px",
        color: "#334155",
        verticalAlign: "middle"
    },

    invoiceCell: {
        display: "flex",
        alignItems: "center",
        gap: "12px"
    },

    invoiceIcon: {
        width: "40px",
        height: "40px",
        borderRadius: "10px",
        background: "#dbeafe",
        color: "#1d4ed8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 900
    },

    invoiceNumber: {
        color: "#0f172a",
        fontWeight: 900
    },

    meta: {
        marginTop: "3px",
        color: "#94a3b8",
        fontSize: "11px"
    },

    customerCell: {
        display: "flex",
        alignItems: "center",
        gap: "10px"
    },

    avatar: {
        width: "36px",
        height: "36px",
        borderRadius: "50%",
        background: "#dbeafe",
        color: "#1d4ed8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 900
    },

    customerName: {
        color: "#0f172a",
        fontWeight: 800
    },

    statusSelect: {
        minWidth: "105px",
        padding: "7px 10px",
        borderRadius: "999px",
        border: "1px solid #dbe3ef",
        fontSize: "11px",
        fontWeight: 900,
        outline: "none",
        cursor: "pointer"
    },

    actionGroup: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "7px"
    },

    viewButton: {
        border: "1px solid #cbd5e1",
        background: "#f8fafc",
        color: "#334155",
        borderRadius: "8px",
        padding: "7px 10px",
        fontWeight: 800,
        cursor: "pointer"
    },

    editButton: {
        border: "1px solid #bfdbfe",
        background: "#eff6ff",
        color: "#1d4ed8",
        borderRadius: "8px",
        padding: "7px 10px",
        fontWeight: 800,
        cursor: "pointer"
    },

    deleteButton: {
        border: "1px solid #fecaca",
        background: "#fef2f2",
        color: "#b91c1c",
        borderRadius: "8px",
        padding: "7px 10px",
        fontWeight: 800,
        cursor: "pointer"
    },

    emptyState: {
        padding: "65px 20px",
        textAlign: "center",
        color: "#64748b"
    },

    emptyIcon: {
        fontSize: "42px",
        marginBottom: "10px"
    },

    emptyTitle: {
        color: "#0f172a",
        fontSize: "18px",
        fontWeight: 900
    },

    emptyText: {
        marginTop: "6px",
        fontSize: "13px"
    },

    emptyButton: {
        marginTop: "18px",
        border: "none",
        background: "#2563eb",
        color: "#ffffff",
        borderRadius: "9px",
        padding: "10px 15px",
        fontWeight: 800,
        cursor: "pointer"
    }

};

export default SalesList;