import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Eye,
    FileText,
    Pencil,
    Plus,
    Search,
    Trash2,
    UserRound,
    X
} from "lucide-react";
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
            <div className="sales-page sales-page--loading" style={styles.loadingPage}>

                <style>{responsiveStyles}</style>

                <div className="sales-page__spinner" style={styles.spinner} aria-hidden="true"></div>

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

        <div className="sales-page" style={styles.page}>

            <style>{responsiveStyles}</style>

            {/* Header */}
            <div className="sales-page__header" style={styles.header}>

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
                    className="sales-page__primary-action"
                >
                    <Plus size={17} strokeWidth={2.2} aria-hidden="true" />
                    <span>New Sale</span>
                </Link>

            </div>


            {/* Toolbar */}
            <div className="sales-page__toolbar" style={styles.toolbar}>

                <div className="sales-page__search" style={styles.searchWrapper}>

                    <Search
                        size={18}
                        aria-hidden="true"
                        className="sales-page__search-icon"
                    />

                    <input
                        type="text"
                        placeholder="Search by invoice or customer..."
                        aria-label="Search sales by invoice number or customer"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        className="sales-page__search-input"
                        style={styles.searchInput}
                    />

                    {search && (
                        <button
                            type="button"
                            className="sales-page__clear-search"
                            onClick={() => setSearch("")}
                            aria-label="Clear sales search"
                            title="Clear search"
                        >
                            <X size={16} aria-hidden="true" />
                        </button>
                    )}

                </div>

                <div className="sales-page__count" style={styles.countBox} aria-live="polite">
                    <FileText size={16} aria-hidden="true" />
                    <span>
                        <strong>{filteredSales.length}</strong>
                        {filteredSales.length === 1 ? " sale" : " sales"}
                    </span>
                </div>

            </div>


            {/* Table */}
            <div className="sales-page__table-card" style={styles.tableCard}>

                <div style={styles.tableWrapper}>

                    <table className="sales-table" style={styles.table}>

                        <caption className="sales-page__sr-only">
                            Sales invoices, customers, amounts, payment statuses, dates and actions
                        </caption>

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
                                                className="sales-row"
                                                style={styles.tr}
                                            >

                                                {/* Invoice */}
                                                <td className="sales-table__invoice" style={styles.td}>

                                                    <div
                                                        style={
                                                            styles.invoiceCell
                                                        }
                                                    >

                                                        <div className="sales-table__invoice-icon" style={styles.invoiceIcon}>
                                                            <FileText size={17} aria-hidden="true" />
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
                                                <td data-label="Customer" style={styles.td}>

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
                                                                ?.toUpperCase() || "C"}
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
                                                    data-label="Amount"
                                                    style={{
                                                        ...styles.td,
                                                        color: "#172b4d",
                                                        fontWeight: 700,
                                                        fontSize: "13px"
                                                    }}
                                                >
                                                    {money(
                                                        sale.totalAmount
                                                    )}
                                                </td>


                                                {/* Payment */}
                                                <td data-label="Payment Status" style={styles.td}>

                                                    <select
                                                        className="sales-page__status"
                                                        value={
                                                            status
                                                        }
                                                        aria-label={`Payment status for invoice ${sale.invoiceNumber || "N/A"}`}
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
                                                                                                                                        ? "#edf7f0"
                                                                    : status ===
                                                                      "Partial"
                                                                                                                                        ? "#f3f3fb"
                                                                                                                                        : "#fff8e8",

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
                                                <td data-label="Date" style={styles.td}>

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
                                                            to={`/sales/invoice/${sale._id}`}
                                                            className="sales-page__row-action sales-page__row-action--view"
                                                            aria-label={`View invoice ${sale.invoiceNumber || "N/A"}`}
                                                        >
                                                            <Eye size={14} aria-hidden="true" />
                                                            <span>View</span>
                                                        </Link>

                                                        <Link
                                                            to={`/sales/edit/${sale._id}`}
                                                            className="sales-page__row-action sales-page__row-action--edit"
                                                            aria-label={`Edit sale ${sale.invoiceNumber || "N/A"}`}
                                                        >
                                                            <Pencil size={14} aria-hidden="true" />
                                                            <span>Edit</span>
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            className="sales-page__row-action sales-page__row-action--delete"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    sale._id
                                                                )
                                                            }
                                                            aria-label={`Delete sale ${sale.invoiceNumber || "N/A"}`}
                                                        >
                                                            <Trash2 size={14} aria-hidden="true" />
                                                            <span>Delete</span>
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        );

                                    }
                                )

                            ) : (

                                <tr className="sales-empty-row">

                                    <td
                                        colSpan="6"
                                        className="sales-page__empty-state"
                                        style={styles.emptyState}
                                    >

                                        <div className="sales-page__empty-icon" style={styles.emptyIcon}>
                                            <UserRound size={26} aria-hidden="true" />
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
                                            className="sales-page__empty-action"
                                        >
                                            <Plus size={16} aria-hidden="true" />
                                            <span>New Sale</span>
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
    .sales-page,
    .sales-page * {
        box-sizing: border-box;
    }

    .sales-page {
        color: #172b4d;
        background: #f3f6fa;
        font-family: "Segoe UI", Arial, sans-serif;
    }

    .sales-page__primary-action,
    .sales-page__empty-action {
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

    .sales-page__primary-action:hover,
    .sales-page__empty-action:hover {
        background: #125687;
        box-shadow: 0 3px 8px rgba(23, 105, 170, 0.2);
    }

    .sales-page__search-input:focus {
        border-color: #4c9de0 !important;
        box-shadow: 0 0 0 3px rgba(76, 157, 224, 0.15);
    }

    .sales-page__search-icon {
        position: absolute;
        top: 50%;
        left: 13px;
        transform: translateY(-50%);
        color: #788ba2;
        pointer-events: none;
    }

    .sales-page__clear-search,
    .sales-page__row-action {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
        text-decoration: none;
    }

    .sales-page__clear-search {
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

    .sales-page__clear-search:hover {
        color: #172b4d;
        background: #edf2f7;
    }

    .sales-page__row-action {
        min-height: 32px;
        padding: 0 8px;
        border: 1px solid #dce3ec;
        border-radius: 5px;
        background: #ffffff;
        font-size: 11px;
        font-weight: 600;
    }

    .sales-page__row-action--view,
    .sales-page__row-action--edit {
        color: #1769aa;
    }

    .sales-page__row-action--view:hover,
    .sales-page__row-action--edit:hover {
        border-color: #b8d3e8;
        background: #f2f8fc;
    }

    .sales-page__row-action--delete {
        color: #a83232;
    }

    .sales-page__row-action--delete:hover {
        border-color: #e8c2c2;
        background: #fff7f7;
    }

    .sales-page__table-card {
        box-shadow: 0 2px 8px rgba(23, 43, 77, 0.045);
    }

    .sales-row {
        transition: background-color 120ms ease;
    }

    .sales-row:hover {
        background: #f8fbfe;
    }

    .sales-table__invoice-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
    }

    .sales-page__status {
        min-width: 108px;
        padding: 7px 9px;
        border: 1px solid #dce3ec;
        border-radius: 5px;
        font-size: 11px;
        font-weight: 650;
        cursor: pointer;
    }

    .sales-page__status:focus-visible {
        outline: 3px solid #4c9de0;
        outline-offset: 2px;
    }

    .sales-page__empty-icon {
        display: inline-grid;
        width: 48px;
        height: 48px;
        place-items: center;
        border-radius: 50%;
        color: #1769aa;
        background: #eaf3fa;
    }

    .sales-page__sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        clip-path: inset(50%);
    }

    .sales-page__spinner {
        animation: sales-spin 0.9s linear infinite;
    }

    @keyframes sales-spin {
        to { transform: rotate(360deg); }
    }

    @media (max-width: 900px) {
        .sales-page__table-card {
            border-radius: 7px !important;
        }

        .sales-page__row-action {
            padding: 0 7px;
        }
    }

    @media (max-width: 640px) {
        .sales-page {
            padding: 22px 16px !important;
        }

        .sales-page__header {
            align-items: flex-start !important;
            flex-direction: column;
            gap: 16px !important;
            margin-bottom: 22px !important;
        }

        .sales-page__primary-action {
            width: 100%;
        }

        .sales-page__toolbar {
            align-items: stretch !important;
            flex-direction: column;
            gap: 10px !important;
        }

        .sales-page__search {
            max-width: none !important;
            min-width: 0 !important;
            width: 100%;
        }

        .sales-page__count {
            justify-content: flex-start;
            min-height: 38px;
        }

        .sales-table {
            min-width: 0 !important;
        }

        .sales-table thead {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            clip-path: inset(50%);
            white-space: nowrap;
        }

        .sales-table tbody tr.sales-row {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            gap: 0 14px;
            padding: 14px 16px;
            border-bottom: 1px solid #edf1f6;
        }

        .sales-table tbody tr.sales-row td {
            display: flex;
            min-width: 0;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 6px 0 !important;
            text-align: right;
            white-space: normal;
            overflow-wrap: anywhere;
        }

        .sales-table tbody tr.sales-row td.sales-table__invoice {
            grid-column: 1 / -1;
            justify-content: flex-start;
            padding-top: 0 !important;
            text-align: left;
        }

        .sales-table tbody tr.sales-row td[data-label]::before {
            flex: 0 0 auto;
            color: #718198;
            content: attr(data-label);
            font-size: 10px;
            font-weight: 650;
            text-align: left;
        }

        .sales-table tbody tr.sales-row td[data-label="Actions"] {
            grid-column: 1 / -1;
            justify-content: flex-end;
            padding-bottom: 0 !important;
        }

        .sales-table tbody tr.sales-empty-row,
        .sales-table tbody tr.sales-empty-row td {
            display: block;
            width: 100%;
        }

        .sales-page__empty-state {
            padding: 42px 18px !important;
        }
    }

    @media (max-width: 380px) {
        .sales-table tbody tr.sales-row {
            grid-template-columns: minmax(0, 1fr);
        }

        .sales-table tbody tr.sales-row td[data-label="Actions"] {
            grid-column: 1;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .sales-page *,
        .sales-page *::before,
        .sales-page *::after {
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
        justifyContent: "center",
        alignItems: "center",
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
        outline: "none",
        fontSize: "13px",
        fontWeight: 500,
        colorScheme: "light"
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
        fontWeight: 550,
        whiteSpace: "nowrap"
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
        minWidth: "950px",
        borderCollapse: "collapse",
        fontSize: "13px"
    },

    th: {
        padding: "12px 14px",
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
        padding: "14px 14px",
        color: "#526581",
        verticalAlign: "middle"
    },

    invoiceCell: {
        display: "flex",
        alignItems: "center",
        gap: "10px"
    },

    invoiceIcon: {
        width: "36px",
        height: "36px",
        borderRadius: "7px",
        background: "#eaf3fa",
        color: "#1769aa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0
    },

    invoiceNumber: {
        color: "#172b4d",
        fontWeight: 700
    },

    meta: {
        marginTop: "2px",
        color: "#8493a7",
        fontSize: "11px"
    },

    customerCell: {
        display: "flex",
        alignItems: "center",
        gap: "9px"
    },

    avatar: {
        width: "34px",
        height: "34px",
        borderRadius: "8px",
        background: "#eaf3fa",
        color: "#1769aa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        flexShrink: 0
    },

    customerName: {
        color: "#172b4d",
        fontWeight: 600
    },

    statusSelect: {
        minWidth: "108px",
        padding: "7px 9px",
        borderRadius: "5px",
        border: "1px solid #dce3ec",
        fontSize: "11px",
        fontWeight: 650,
        cursor: "pointer"
    },

    actionGroup: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "5px"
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

export default SalesList;