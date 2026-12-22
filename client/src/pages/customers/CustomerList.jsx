import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Mail,
    Pencil,
    Phone,
    Plus,
    Search,
    Trash2,
    UserRound,
    UsersRound,
    X
} from "lucide-react";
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
            <div className="customers-page customers-page--loading" style={styles.loadingPage}>

                <style>{responsiveStyles}</style>

                <div className="customers-page__spinner" style={styles.spinner} aria-hidden="true"></div>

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

        <div className="customers-page" style={styles.page}>

            <style>{responsiveStyles}</style>

            {/* Header */}

            <div className="customers-page__header" style={styles.header}>

                <div>

                    <div className="customers-page__eyebrow" style={styles.eyebrow}>
                        CUSTOMER MANAGEMENT
                    </div>

                    <h1 className="customers-page__title" style={styles.title}>
                        Customers
                    </h1>

                    <p style={styles.subtitle}>
                        Manage customers, contact details and accounts.
                    </p>

                </div>

                <Link
                    to="/customers/add"
                    className="customers-page__primary-action"
                >
                    <Plus size={17} strokeWidth={2.2} aria-hidden="true" />
                    <span>Add Customer</span>
                </Link>

            </div>

            {/* Toolbar */}

            <div className="customers-page__toolbar" style={styles.toolbar}>

                <div className="customers-page__search" style={styles.searchWrapper}>

                    <Search
                        size={18}
                        aria-hidden="true"
                        className="customers-page__search-icon"
                    />

                    <input
                        type="text"
                        placeholder="Search by name, email or phone..."
                        aria-label="Search customers by name, email or phone"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        className="customers-page__search-input"
                        style={styles.searchInput}
                    />

                    {search && (
                        <button
                            type="button"
                            className="customers-page__clear-search"
                            onClick={() => setSearch("")}
                            aria-label="Clear customer search"
                            title="Clear search"
                        >
                            <X size={16} aria-hidden="true" />
                        </button>
                    )}

                </div>

                <div className="customers-page__count" style={styles.countBox} aria-live="polite">
                    <UsersRound size={16} aria-hidden="true" />
                    <span>
                        <strong>{filteredCustomers.length}</strong>
                        {filteredCustomers.length === 1 ? " customer" : " customers"}
                    </span>
                </div>

            </div>

            {/* Table */}

            <div className="customers-page__table-card" style={styles.tableCard}>

                <div style={styles.tableWrapper}>

                    <table className="customers-table" style={styles.table}>

                        <caption className="customers-page__sr-only">
                            Customer records and available actions
                        </caption>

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
                                            className="customers-row"
                                            style={styles.tr}
                                        >

                                                    <td className="customers-table__customer" style={styles.td}>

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

                                            <td data-label="Email" style={styles.td}>
                                                <span className="customers-table__contact">
                                                    <Mail size={15} aria-hidden="true" />
                                                    <span>{customer.email || "N/A"}</span>
                                                </span>
                                            </td>

                                            <td
                                                data-label="Phone"
                                                style={{
                                                    ...styles.td,
                                                    fontWeight: 700,
                                                    color: "#172b4d"
                                                }}
                                            >
                                                <span className="customers-table__contact">
                                                    <Phone size={15} aria-hidden="true" />
                                                    <span>{customer.phone || "N/A"}</span>
                                                </span>
                                            </td>

                                            <td
                                                data-label="Actions"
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
                                                        className="customers-page__row-action customers-page__row-action--edit"
                                                        aria-label={`Edit ${customer.name || "customer"}`}
                                                    >
                                                        <Pencil size={14} aria-hidden="true" />
                                                        <span>Edit</span>
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        className="customers-page__row-action customers-page__row-action--delete"
                                                        onClick={() =>
                                                            handleDelete(
                                                                customer._id
                                                            )
                                                        }
                                                        aria-label={`Delete ${customer.name || "customer"}`}
                                                    >
                                                        <Trash2 size={14} aria-hidden="true" />
                                                        <span>Delete</span>
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    )
                                )

                            ) : (

                                        <tr className="customers-empty-row">

                                    <td
                                        colSpan="4"
                                                className="customers-page__empty-state"
                                                style={styles.emptyState}
                                    >

                                                <div className="customers-page__empty-icon" style={styles.emptyIcon}>
                                                    <UserRound size={26} aria-hidden="true" />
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
                                                    className="customers-page__empty-action"
                                        >
                                                    <Plus size={16} aria-hidden="true" />
                                                    <span>Add Customer</span>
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

const responsiveStyles = `
    .customers-page,
    .customers-page * {
        box-sizing: border-box;
    }

    .customers-page {
        color: #172b4d;
        background: #f3f6fa;
        font-family: "Segoe UI", Arial, sans-serif;
    }

    .customers-page__primary-action,
    .customers-page__empty-action {
        display: inline-flex;
        min-height: 40px;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 0 15px;
        border: 1px solid #1769aa;
        border-radius: 6px;
        color: #ffffff;
        background: #1769aa;
        box-shadow: 0 2px 5px rgba(23, 105, 170, 0.15);
        font-size: 13px;
        font-weight: 650;
        text-decoration: none;
        transition: background-color 140ms ease, box-shadow 140ms ease;
        white-space: nowrap;
    }

    .customers-page__primary-action:hover,
    .customers-page__empty-action:hover {
        background: #125687;
        box-shadow: 0 3px 8px rgba(23, 105, 170, 0.2);
    }

    .customers-page__search-input:focus {
        border-color: #4c9de0 !important;
        box-shadow: 0 0 0 3px rgba(76, 157, 224, 0.15);
    }

    .customers-page__search-icon {
        position: absolute;
        top: 50%;
        left: 13px;
        transform: translateY(-50%);
        color: #788ba2;
        pointer-events: none;
    }

    .customers-page__clear-search,
    .customers-page__row-action {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
        text-decoration: none;
    }

    .customers-page__clear-search {
        position: absolute;
        top: 50%;
        right: 10px;
        width: 30px;
        height: 30px;
        transform: translateY(-50%);
        border: 0;
        border-radius: 5px;
        color: #607089;
        background: transparent;
    }

    .customers-page__clear-search:hover {
        color: #172b4d;
        background: #edf2f7;
    }

    .customers-page__row-action {
        min-height: 32px;
        padding: 0 9px;
        border: 1px solid #dce3ec;
        border-radius: 5px;
        background: #ffffff;
        font-size: 12px;
        font-weight: 600;
    }

    .customers-page__row-action--edit {
        color: #1769aa;
    }

    .customers-page__row-action--edit:hover {
        border-color: #b8d3e8;
        background: #f2f8fc;
    }

    .customers-page__row-action--delete {
        color: #a83232;
    }

    .customers-page__row-action--delete:hover {
        border-color: #e8c2c2;
        background: #fff7f7;
    }

    .customers-page__table-card {
        box-shadow: 0 2px 8px rgba(23, 43, 77, 0.045);
    }

    .customers-row {
        transition: background-color 120ms ease;
    }

    .customers-row:hover {
        background: #f8fbfe;
    }

    .customers-table__contact {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        color: #526581;
    }

    .customers-table__contact svg {
        flex: 0 0 auto;
        color: #8a9bb0;
    }

    .customers-page__empty-icon {
        display: inline-grid;
        width: 48px;
        height: 48px;
        place-items: center;
        border-radius: 50%;
        color: #1769aa;
        background: #eaf3fa;
    }

    .customers-page__sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        clip-path: inset(50%);
    }

    .customers-page--loading .customers-page__sr-only {
        display: none;
    }

    .customers-page--loading .customers-page__title {
        margin: 0;
    }

    .customers-page--loading .customers-page__subtitle {
        margin: 0;
    }

    .customers-page__spinner {
        animation: customers-spin 0.9s linear infinite;
    }

    @keyframes customers-spin {
        to { transform: rotate(360deg); }
    }

    @media (max-width: 760px) {
        .customers-page__header {
            align-items: flex-start !important;
        }

        .customers-page__table-card {
            border-radius: 7px !important;
        }
    }

    @media (max-width: 640px) {
        .customers-page {
            padding: 22px 16px !important;
        }

        .customers-page__header {
            flex-direction: column;
            gap: 16px !important;
            margin-bottom: 22px !important;
        }

        .customers-page__primary-action {
            width: 100%;
        }

        .customers-page__toolbar {
            align-items: stretch !important;
            flex-direction: column;
            gap: 10px !important;
        }

        .customers-page__search {
            max-width: none !important;
            min-width: 0 !important;
            width: 100%;
        }

        .customers-page__count {
            justify-content: flex-start;
            min-height: 38px;
        }

        .customers-table {
            min-width: 0 !important;
        }

        .customers-table thead {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            clip-path: inset(50%);
            white-space: nowrap;
        }

        .customers-table tbody tr.customers-row {
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto;
            gap: 0 14px;
            padding: 14px 16px;
            border-bottom: 1px solid #edf1f6;
        }

        .customers-table tbody tr.customers-row td {
            display: flex;
            min-width: 0;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 6px 0 !important;
            text-align: right !important;
            white-space: normal;
            overflow-wrap: anywhere;
        }

        .customers-table tbody tr.customers-row td:first-child {
            grid-column: 1 / -1;
            justify-content: flex-start;
            padding-top: 0 !important;
            text-align: left !important;
        }

        .customers-table tbody tr.customers-row td[data-label]::before {
            flex: 0 0 auto;
            color: #718198;
            content: attr(data-label);
            font-size: 11px;
            font-weight: 650;
            text-align: left;
        }

        .customers-table tbody tr.customers-row td:last-child {
            grid-column: 1 / -1;
            justify-content: flex-end;
            padding-bottom: 0 !important;
        }

        .customers-table tbody tr.customers-empty-row,
        .customers-table tbody tr.customers-empty-row td {
            display: block;
            width: 100%;
        }

        .customers-page__empty-state {
            padding: 42px 18px !important;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .customers-page *,
        .customers-page *::before,
        .customers-page *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
        }
    }
`;

const styles = {

    page: {
        minHeight: "100%",
        background: "#f3f6fa",
        padding: "28px 32px"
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
        border: "4px solid #dce8f3",
        borderTopColor: "#1769aa"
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
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "20px",
        marginBottom: "24px"
    },

    eyebrow: {
        fontSize: "10px",
        fontWeight: 750,
        letterSpacing: "0.08em",
        color: "#1769aa",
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

    toolbar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "14px",
        marginBottom: "14px",
        flexWrap: "wrap"
    },

    searchWrapper: {
        position: "relative",
        flex: 1,
        maxWidth: "560px",
        minWidth: "280px"
    },

    searchInput: {
        width: "100%",
        boxSizing: "border-box",
        padding: "10px 42px 10px 40px",
        border: "1px solid #dce3ec",
        borderRadius: "6px",
        background: "#ffffff",
        color: "#172b4d",
        fontSize: "13px",
        lineHeight: 1.5
    },

    countBox: {
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        minHeight: "40px",
        padding: "0 12px",
        border: "1px solid #dce3ec",
        borderRadius: "6px",
        color: "#526581",
        background: "#ffffff",
        fontSize: "12px",
        fontWeight: 550
    },

    tableCard: {
        background: "#ffffff",
        border: "1px solid #dce3ec",
        borderRadius: "8px",
        overflow: "hidden"
    },

    tableWrapper: {
        overflowX: "auto"
    },

    table: {
        width: "100%",
        minWidth: "740px",
        borderCollapse: "collapse",
        fontSize: "13px"
    },

    th: {
        padding: "12px 16px",
        textAlign: "left",
        background: "#f7f9fc",
        color: "#63748a",
        fontSize: "10px",
        fontWeight: 750,
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        borderBottom: "1px solid #e4eaf1"
    },

    tr: {
        borderBottom: "1px solid #edf1f6"
    },

    td: {
        padding: "14px 16px",
        color: "#526581",
        verticalAlign: "middle"
    },

    customerCell: {
        display: "flex",
        alignItems: "center",
        gap: "11px"
    },

    avatar: {
        width: "38px",
        height: "38px",
        borderRadius: "8px",
        background: "#eaf3fa",
        color: "#1769aa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 750,
        flexShrink: 0
    },

    customerName: {
        color: "#172b4d",
        fontWeight: 650
    },

    customerMeta: {
        marginTop: "2px",
        color: "#8493a7",
        fontSize: "11px"
    },

    actionGroup: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "6px"
    },

    emptyState: {
        padding: "54px 20px",
        textAlign: "center",
        color: "#607089"
    },

    emptyIcon: {
        margin: "0 auto 12px"
    },

    emptyTitle: {
        color: "#172b4d",
        fontSize: "17px",
        fontWeight: 700
    },

    emptyText: {
        marginTop: "6px",
        fontSize: "13px"
    }
};

export default CustomerList;