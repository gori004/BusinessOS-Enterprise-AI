import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
    getCustomers,
    deleteCustomer
} from "../../services/customerService";

const CustomerList = () => {

    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const loadCustomers = async () => {

        try {

            setLoading(true);

            const response = await getCustomers();

            setCustomers(response?.data || []);

        } catch (error) {

            console.error(
                "Customers Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load customers"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {
        loadCustomers();
    }, []);

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this customer?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await deleteCustomer(id);

            toast.success(
                "Customer Deleted Successfully"
            );

            loadCustomers();

        } catch (error) {

            console.error(
                "Delete Customer Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Delete Failed"
            );

        }

    };

    const filteredCustomers =
        customers.filter((customer) => {

            const query =
                search.toLowerCase().trim();

            if (!query) {
                return true;
            }

            return (
                customer.name
                    ?.toLowerCase()
                    .includes(query) ||

                customer.email
                    ?.toLowerCase()
                    .includes(query) ||

                customer.phone
                    ?.toLowerCase()
                    .includes(query)
            );

        });

    if (loading) {

        return (
            <div style={styles.loadingPage}>

                <div style={styles.spinner}></div>

                <h3 style={styles.loadingTitle}>
                    Loading Customers...
                </h3>

                <p style={styles.loadingText}>
                    Please wait while we fetch customer data.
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
                        CUSTOMER MANAGEMENT
                    </div>

                    <h1 style={styles.title}>
                        Customers
                    </h1>

                    <p style={styles.subtitle}>
                        Manage customers, contact details and accounts.
                    </p>

                </div>

                <Link
                    to="/customers/add"
                    style={{
                        textDecoration: "none"
                    }}
                >
                    <button
                        type="button"
                        style={styles.addButton}
                    >
                        + Add Customer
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
                        placeholder="Search by name, email or phone..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        style={styles.searchInput}
                    />

                </div>

                <div style={styles.countBox}>
                    {filteredCustomers.length} Customers
                </div>

            </div>

            {/* Table */}

            <div style={styles.tableCard}>

                <div style={styles.tableWrapper}>

                    <table style={styles.table}>

                        <thead>

                            <tr>

                                <th style={styles.th}>
                                    Customer
                                </th>

                                <th style={styles.th}>
                                    Email
                                </th>

                                <th style={styles.th}>
                                    Phone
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

                            {filteredCustomers.length > 0 ? (

                                filteredCustomers.map(
                                    (customer) => (

                                        <tr
                                            key={customer._id}
                                            style={styles.tr}
                                        >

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
                                                        {customer.name
                                                            ?.charAt(0)
                                                            ?.toUpperCase() ||
                                                            "C"}
                                                    </div>

                                                    <div>

                                                        <div
                                                            style={
                                                                styles.customerName
                                                            }
                                                        >
                                                            {customer.name ||
                                                                "Unnamed Customer"}
                                                        </div>

                                                        <div
                                                            style={
                                                                styles.customerMeta
                                                            }
                                                        >
                                                            Customer
                                                        </div>

                                                    </div>

                                                </div>

                                            </td>

                                            <td style={styles.td}>
                                                {customer.email || "N/A"}
                                            </td>

                                            <td
                                                style={{
                                                    ...styles.td,
                                                    fontWeight: 700,
                                                    color: "#0f172a"
                                                }}
                                            >
                                                {customer.phone || "N/A"}
                                            </td>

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
                                                        to={`/customers/edit/${customer._id}`}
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
                                                                customer._id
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

                                    )
                                )

                            ) : (

                                <tr>

                                    <td
                                        colSpan="4"
                                        style={
                                            styles.emptyState
                                        }
                                    >

                                        <div
                                            style={
                                                styles.emptyIcon
                                            }
                                        >
                                            👥
                                        </div>

                                        <div
                                            style={
                                                styles.emptyTitle
                                            }
                                        >
                                            No Customers Found
                                        </div>

                                        <div
                                            style={
                                                styles.emptyText
                                            }
                                        >
                                            Try another search or add a new customer.
                                        </div>

                                        <Link
                                            to="/customers/add"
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
                                                + Add Customer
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
        boxShadow: "0 8px 18px rgba(37,99,235,0.2)"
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
        fontSize: "14px"
    },

    countBox: {
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "10px",
        padding: "11px 15px",
        fontSize: "13px",
        fontWeight: 800,
        color: "#475569"
    },

    tableCard: {
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "18px",
        overflow: "hidden",
        boxShadow: "0 8px 24px rgba(15,23,42,0.05)"
    },

    tableWrapper: {
        overflowX: "auto"
    },

    table: {
        width: "100%",
        minWidth: "800px",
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
        borderBottom: "1px solid #e2e8f0"
    },

    tr: {
        borderBottom: "1px solid #eef2f7"
    },

    td: {
        padding: "16px 18px",
        color: "#334155",
        verticalAlign: "middle"
    },

    customerCell: {
        display: "flex",
        alignItems: "center",
        gap: "12px"
    },

    avatar: {
        width: "40px",
        height: "40px",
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
        fontWeight: 900
    },

    customerMeta: {
        marginTop: "3px",
        color: "#94a3b8",
        fontSize: "11px"
    },

    actionGroup: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "8px"
    },

    editButton: {
        border: "1px solid #bfdbfe",
        background: "#eff6ff",
        color: "#1d4ed8",
        borderRadius: "8px",
        padding: "7px 11px",
        fontWeight: 800,
        cursor: "pointer"
    },

    deleteButton: {
        border: "1px solid #fecaca",
        background: "#fef2f2",
        color: "#b91c1c",
        borderRadius: "8px",
        padding: "7px 11px",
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

export default CustomerList;