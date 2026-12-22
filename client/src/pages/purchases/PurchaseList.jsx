import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    FileText,
    Pencil,
    Plus,
    Search,
    ShoppingCart,
    Trash2,
    X
} from "lucide-react";
import toast from "react-hot-toast";

import {
    getPurchases,
    deletePurchase
} from "../../services/purchaseService";

const PurchaseList = () => {

    const [purchases, setPurchases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const loadPurchases = async () => {

        try {

            setLoading(true);

            const response = await getPurchases();

            setPurchases(
                Array.isArray(response?.data)
                    ? response.data
                    : []
            );

        } catch (error) {

            console.error(
                "Purchase List Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load purchases"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {
        loadPurchases();
    }, []);

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this purchase?"
        );

        if (!confirmDelete) return;

        try {

            await deletePurchase(id);

            toast.success(
                "Purchase Deleted Successfully"
            );

            loadPurchases();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Delete Failed"
            );

        }

    };

    const filteredPurchases = purchases.filter(
        (purchase) => {

            const query =
                search.toLowerCase().trim();

            if (!query) return true;

            return (
                purchase.invoiceNumber
                    ?.toLowerCase()
                    .includes(query) ||

                purchase.supplier?.name
                    ?.toLowerCase()
                    .includes(query) ||

                purchase.paymentStatus
                    ?.toLowerCase()
                    .includes(query)
            );
        }
    );

    const money = (value = 0) =>
        `₹ ${Number(value).toLocaleString("en-IN")}`;

    if (loading) {

        return (
            <div className="purchases-page purchases-page--loading" style={styles.loadingPage}>

                <style>{responsiveStyles}</style>

                <div className="purchases-page__spinner" style={styles.spinner} aria-hidden="true"></div>

                <h3 style={styles.loadingTitle}>
                    Loading Purchases...
                </h3>

                <p style={styles.loadingText}>
                    Please wait while we fetch purchase records.
                </p>

            </div>
        );

    }

    return (

        <div className="purchases-page" style={styles.page}>

            <style>{responsiveStyles}</style>

            {/* HEADER */}
            <div className="purchases-page__header" style={styles.header}>

                <div>

                    <div style={styles.eyebrow}>
                        PROCUREMENT MANAGEMENT
                    </div>

                    <h1 style={styles.title}>
                        Purchases
                    </h1>

                    <p style={styles.subtitle}>
                        Manage supplier purchases and payment status.
                    </p>

                </div>

                <Link
                    to="/purchases/add"
                    className="purchases-page__primary-action"
                >
                    <Plus size={17} strokeWidth={2.2} aria-hidden="true" />
                    <span>New Purchase</span>
                </Link>

            </div>


            {/* TOOLBAR */}
            <div className="purchases-page__toolbar" style={styles.toolbar}>

                <div className="purchases-page__search" style={styles.searchWrapper}>

                    <Search
                        size={18}
                        aria-hidden="true"
                        className="purchases-page__search-icon"
                    />

                    <input
                        type="text"
                        placeholder="Search by invoice, supplier or status..."
                        aria-label="Search purchases by invoice, supplier, or payment status"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        className="purchases-page__search-input"
                        style={styles.searchInput}
                    />

                    {search && (
                        <button
                            type="button"
                            className="purchases-page__clear-search"
                            onClick={() => setSearch("")}
                            aria-label="Clear purchase search"
                            title="Clear search"
                        >
                            <X size={16} aria-hidden="true" />
                        </button>
                    )}

                </div>

                <div className="purchases-page__count" style={styles.countBox} aria-live="polite">
                    <ShoppingCart size={16} aria-hidden="true" />
                    <span>
                        <strong>{filteredPurchases.length}</strong>
                        {filteredPurchases.length === 1 ? " purchase" : " purchases"}
                    </span>
                </div>

            </div>


            {/* TABLE */}
            <div className="purchases-page__table-card" style={styles.tableCard}>

                <div style={styles.tableWrapper}>

                    <table className="purchases-table" style={styles.table}>

                        <caption className="purchases-page__sr-only">
                            Purchase invoices, suppliers, amounts, payment statuses, dates and actions
                        </caption>

                        <thead>

                            <tr>

                                <th style={styles.th}>
                                    Invoice
                                </th>

                                <th style={styles.th}>
                                    Supplier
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

                            {filteredPurchases.length > 0 ? (

                                filteredPurchases.map(
                                    (purchase) => {

                                        const status =
                                            purchase.paymentStatus ||
                                            "Pending";

                                        return (

                                            <tr
                                                key={purchase._id}
                                                className="purchases-row"
                                                style={styles.tr}
                                            >

                                                <td className="purchases-table__invoice" style={styles.td}>

                                                    <div
                                                        style={
                                                            styles.invoiceCell
                                                        }
                                                    >

                                                        <div className="purchases-table__invoice-icon" style={styles.invoiceIcon}>
                                                            <FileText size={17} aria-hidden="true" />
                                                        </div>

                                                        <div>

                                                            <div
                                                                style={
                                                                    styles.invoiceNumber
                                                                }
                                                            >
                                                                {
                                                                    purchase.invoiceNumber ||
                                                                    "N/A"
                                                                }
                                                            </div>

                                                            <div
                                                                style={
                                                                    styles.meta
                                                                }
                                                            >
                                                                Purchase
                                                            </div>

                                                        </div>

                                                    </div>

                                                </td>

                                                <td
                                                    data-label="Supplier"
                                                    style={{
                                                        ...styles.td,
                                                        fontWeight: 700,
                                                        color: "#0f172a"
                                                    }}
                                                >
                                                    {
                                                        purchase.supplier?.name ||
                                                        "N/A"
                                                    }
                                                </td>

                                                <td
                                                    data-label="Amount"
                                                    style={{
                                                        ...styles.td,
                                                        fontWeight: 900,
                                                        color: "#0f172a"
                                                    }}
                                                >
                                                    {money(
                                                        purchase.totalAmount
                                                    )}
                                                </td>

                                                <td data-label="Payment Status" style={styles.td}>

                                                    <span
                                                        className="purchases-page__status-badge"
                                                        style={{
                                                            ...styles.statusBadge,
                                                            background:
                                                                status === "Paid"
                                                                    ? "#dcfce7"
                                                                    : status === "Partial"
                                                                    ? "#ede9fe"
                                                                    : "#fef3c7",
                                                            color:
                                                                status === "Paid"
                                                                    ? "#166534"
                                                                    : status === "Partial"
                                                                    ? "#6d28d9"
                                                                    : "#92400e"
                                                        }}
                                                    >
                                                        {status}
                                                    </span>

                                                </td>

                                                <td data-label="Date" style={styles.td}>
                                                    {
                                                        purchase.createdAt
                                                            ? new Date(
                                                                purchase.createdAt
                                                            ).toLocaleDateString(
                                                                "en-IN"
                                                            )
                                                            : "N/A"
                                                    }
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
                                                            to={`/purchases/edit/${purchase._id}`}
                                                            className="purchases-page__row-action purchases-page__row-action--edit"
                                                            aria-label={`Edit purchase ${purchase.invoiceNumber || "N/A"}`}
                                                        >
                                                            <Pencil size={14} aria-hidden="true" />
                                                            <span>Edit</span>
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            className="purchases-page__row-action purchases-page__row-action--delete"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    purchase._id
                                                                )
                                                            }
                                                            aria-label={`Delete purchase ${purchase.invoiceNumber || "N/A"}`}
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

                                <tr className="purchases-empty-row">

                                    <td
                                        colSpan="6"
                                        className="purchases-page__empty-state"
                                        style={styles.emptyState}
                                    >

                                        <div className="purchases-page__empty-icon" style={styles.emptyIcon}>
                                            <ShoppingCart size={26} aria-hidden="true" />
                                        </div>

                                        <div style={styles.emptyTitle}>
                                            No Purchases Found
                                        </div>

                                        <div style={styles.emptyText}>
                                            Try another search or create a new purchase.
                                        </div>

                                        <Link
                                            to="/purchases/add"
                                            className="purchases-page__empty-action"
                                        >
                                            <Plus size={16} aria-hidden="true" />
                                            <span>New Purchase</span>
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
    .purchases-page,
    .purchases-page * {
        box-sizing: border-box;
    }

    .purchases-page {
        color: #172b4d;
        background: #f3f6fa;
        font-family: "Segoe UI", Arial, sans-serif;
    }

    .purchases-page__primary-action,
    .purchases-page__empty-action {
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

    .purchases-page__primary-action:hover,
    .purchases-page__empty-action:hover {
        background: #125687;
        box-shadow: 0 3px 8px rgba(23, 105, 170, 0.2);
    }

    .purchases-page__search-input:focus {
        border-color: #4c9de0 !important;
        box-shadow: 0 0 0 3px rgba(76, 157, 224, 0.15);
    }

    .purchases-page__search-icon {
        position: absolute;
        top: 50%;
        left: 13px;
        transform: translateY(-50%);
        color: #788ba2;
        pointer-events: none;
    }

    .purchases-page__clear-search,
    .purchases-page__row-action {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
        text-decoration: none;
    }

    .purchases-page__clear-search {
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

    .purchases-page__clear-search:hover {
        color: #172b4d;
        background: #edf2f7;
    }

    .purchases-page__row-action {
        min-height: 32px;
        padding: 0 9px;
        border: 1px solid #dce3ec;
        border-radius: 5px;
        background: #ffffff;
        font-size: 12px;
        font-weight: 600;
    }

    .purchases-page__row-action--edit {
        color: #1769aa;
    }

    .purchases-page__row-action--edit:hover {
        border-color: #b8d3e8;
        background: #f2f8fc;
    }

    .purchases-page__row-action--delete {
        color: #a83232;
    }

    .purchases-page__row-action--delete:hover {
        border-color: #e8c2c2;
        background: #fff7f7;
    }

    .purchases-page__table-card {
        box-shadow: 0 2px 8px rgba(23, 43, 77, 0.045);
    }

    .purchases-row {
        transition: background-color 120ms ease;
    }

    .purchases-row:hover {
        background: #f8fbfe;
    }

    .purchases-page__status-badge {
        display: inline-flex;
        min-height: 26px;
        align-items: center;
        border: 1px solid rgba(23, 43, 77, 0.06);
        border-radius: 5px;
        padding: 0 8px;
        white-space: nowrap;
    }

    .purchases-table__invoice-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
    }

    .purchases-page__empty-icon {
        display: inline-grid;
        width: 48px;
        height: 48px;
        place-items: center;
        border-radius: 50%;
        color: #1769aa;
        background: #eaf3fa;
    }

    .purchases-page__sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        clip-path: inset(50%);
    }

    .purchases-page__spinner {
        animation: purchases-spin 0.9s linear infinite;
    }

    @keyframes purchases-spin {
        to { transform: rotate(360deg); }
    }

    @media (max-width: 900px) {
        .purchases-page__table-card {
            border-radius: 7px !important;
        }
    }

    @media (max-width: 640px) {
        .purchases-page {
            padding: 22px 16px !important;
        }

        .purchases-page__header {
            align-items: flex-start !important;
            flex-direction: column;
            gap: 16px !important;
            margin-bottom: 22px !important;
        }

        .purchases-page__primary-action {
            width: 100%;
        }

        .purchases-page__toolbar {
            align-items: stretch !important;
            flex-direction: column;
            gap: 10px !important;
        }

        .purchases-page__search {
            max-width: none !important;
            min-width: 0 !important;
            width: 100%;
        }

        .purchases-page__count {
            justify-content: flex-start;
            min-height: 38px;
        }

        .purchases-table {
            min-width: 0 !important;
        }

        .purchases-table thead {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            clip-path: inset(50%);
            white-space: nowrap;
        }

        .purchases-table tbody tr.purchases-row {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            gap: 0 14px;
            padding: 14px 16px;
            border-bottom: 1px solid #edf1f6;
        }

        .purchases-table tbody tr.purchases-row td {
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

        .purchases-table tbody tr.purchases-row td.purchases-table__invoice {
            grid-column: 1 / -1;
            justify-content: flex-start;
            padding-top: 0 !important;
            text-align: left;
        }

        .purchases-table tbody tr.purchases-row td[data-label]::before {
            flex: 0 0 auto;
            color: #718198;
            content: attr(data-label);
            font-size: 10px;
            font-weight: 650;
            text-align: left;
        }

        .purchases-table tbody tr.purchases-row td[data-label="Actions"] {
            grid-column: 1 / -1;
            justify-content: flex-end;
            padding-bottom: 0 !important;
        }

        .purchases-table tbody tr.purchases-empty-row,
        .purchases-table tbody tr.purchases-empty-row td {
            display: block;
            width: 100%;
        }

        .purchases-page__empty-state {
            padding: 42px 18px !important;
        }
    }

    @media (max-width: 380px) {
        .purchases-table tbody tr.purchases-row {
            grid-template-columns: minmax(0, 1fr);
        }

        .purchases-table tbody tr.purchases-row td[data-label="Actions"] {
            grid-column: 1;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .purchases-page *,
        .purchases-page *::before,
        .purchases-page *::after {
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
        backgroundColor: "#ffffff",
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
        minWidth: "900px",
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
        fontWeight: 700,
        color: "#172b4d"
    },

    meta: {
        marginTop: "2px",
        color: "#8493a7",
        fontSize: "11px"
    },

    statusBadge: {
        display: "inline-flex",
        minHeight: "26px",
        alignItems: "center",
        padding: "0 8px",
        borderRadius: "5px",
        fontSize: "11px",
        fontWeight: 650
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

export default PurchaseList;