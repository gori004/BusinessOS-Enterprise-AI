import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Mail,
    Pencil,
    Plus,
    Search,
    Trash2,
    Truck,
    Wallet,
    X
} from "lucide-react";
import toast from "react-hot-toast";

import {
    getSuppliers,
    deleteSupplier
} from "../../services/supplierService";

const SupplierList = () => {
    const [suppliers, setSuppliers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const loadSuppliers = async () => {
        try {
            setLoading(true);
            const response = await getSuppliers();
            setSuppliers(response?.data || []);
        } catch (error) {
            console.error("Suppliers Error:", error);
            toast.error(
                error.response?.data?.message ||
                "Failed to load suppliers"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadSuppliers();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this supplier?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await deleteSupplier(id);
            toast.success("Supplier Deleted Successfully");
            loadSuppliers();
        } catch (error) {
            console.error("Delete Supplier Error:", error);
            toast.error(
                error.response?.data?.message ||
                "Delete Failed"
            );
        }
    };

    const filteredSuppliers = suppliers.filter((supplier) => {
        const query = search.toLowerCase().trim();

        if (!query) {
            return true;
        }

        return (
            supplier.name?.toLowerCase().includes(query) ||
            supplier.email?.toLowerCase().includes(query) ||
            supplier.phone?.toLowerCase().includes(query)
        );
    });

    const formatMoney = (value) =>
        `₹ ${Number(value ?? 0).toLocaleString("en-IN")}`;

    if (loading) {
        return (
            <div className="suppliers-page suppliers-page--loading" style={styles.loadingPage}>
                <style>{responsiveStyles}</style>
                <div className="suppliers-page__spinner" style={styles.spinner} aria-hidden="true" />
                <h3 style={styles.loadingTitle}>Loading Suppliers...</h3>
                <p style={styles.loadingText}>
                    Please wait while we fetch supplier data.
                </p>
            </div>
        );
    }

    return (
        <div className="suppliers-page" style={styles.page}>
            <style>{responsiveStyles}</style>

            <header className="suppliers-page__header" style={styles.header}>
                <div>
                    <div style={styles.eyebrow}>SUPPLIER MANAGEMENT</div>
                    <h1 style={styles.title}>Suppliers</h1>
                    <p style={styles.subtitle}>
                        Manage supplier contacts and account balances.
                    </p>
                </div>

                <Link to="/suppliers/add" className="suppliers-page__primary-action">
                    <Plus size={17} strokeWidth={2.2} aria-hidden="true" />
                    <span>Add Supplier</span>
                </Link>
            </header>

            <div className="suppliers-page__toolbar" style={styles.toolbar}>
                <div className="suppliers-page__search" style={styles.searchWrapper}>
                    <Search
                        size={18}
                        aria-hidden="true"
                        className="suppliers-page__search-icon"
                    />
                    <input
                        type="text"
                        placeholder="Search by name, email or phone..."
                        aria-label="Search suppliers by name, email, or phone"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        className="suppliers-page__search-input"
                        style={styles.searchInput}
                    />
                    {search && (
                        <button
                            type="button"
                            className="suppliers-page__clear-search"
                            onClick={() => setSearch("")}
                            aria-label="Clear supplier search"
                            title="Clear search"
                        >
                            <X size={16} aria-hidden="true" />
                        </button>
                    )}
                </div>

                <div className="suppliers-page__count" style={styles.countBox} aria-live="polite">
                    <Truck size={16} aria-hidden="true" />
                    <span>
                        <strong>{filteredSuppliers.length}</strong>
                        {filteredSuppliers.length === 1 ? " supplier" : " suppliers"}
                    </span>
                </div>
            </div>

            <div className="suppliers-page__table-card" style={styles.tableCard}>
                <div style={styles.tableWrapper}>
                    <table className="suppliers-table" style={styles.table}>
                        <caption className="suppliers-page__sr-only">
                            Supplier names, contact details, balances, and actions
                        </caption>
                        <thead>
                            <tr>
                                <th style={styles.th}>Supplier</th>
                                <th style={styles.th}>Email</th>
                                <th style={styles.th}>Phone</th>
                                <th style={styles.th}>Balance</th>
                                <th style={{ ...styles.th, textAlign: "right" }}>
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredSuppliers.length > 0 ? (
                                filteredSuppliers.map((supplier) => (
                                    <tr
                                        key={supplier._id}
                                        className="suppliers-row"
                                        style={styles.tr}
                                    >
                                        <td className="suppliers-table__supplier" style={styles.td}>
                                            <div style={styles.supplierCell}>
                                                <div style={styles.avatar}>
                                                    {supplier.name?.charAt(0)?.toUpperCase() || "S"}
                                                </div>
                                                <div>
                                                    <div style={styles.supplierName}>
                                                        {supplier.name || "Unnamed Supplier"}
                                                    </div>
                                                    <div style={styles.supplierMeta}>Supplier</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td data-label="Email" style={styles.td}>
                                            <span className="suppliers-table__contact">
                                                <Mail size={15} aria-hidden="true" />
                                                <span>{supplier.email || "N/A"}</span>
                                            </span>
                                        </td>
                                        <td data-label="Phone" style={styles.td}>
                                            <span className="suppliers-table__contact">
                                                <span>{supplier.phone || "N/A"}</span>
                                            </span>
                                        </td>
                                        <td data-label="Balance" style={styles.td}>
                                            <span className="suppliers-table__balance">
                                                <Wallet size={15} aria-hidden="true" />
                                                <span>
                                                    {formatMoney(
                                                        supplier.currentBalance ??
                                                        supplier.openingBalance
                                                    )}
                                                </span>
                                            </span>
                                        </td>
                                        <td data-label="Actions" style={{ ...styles.td, textAlign: "right" }}>
                                            <div style={styles.actionGroup}>
                                                <Link
                                                    to={`/suppliers/edit/${supplier._id}`}
                                                    className="suppliers-page__row-action suppliers-page__row-action--edit"
                                                    aria-label={`Edit ${supplier.name || "supplier"}`}
                                                >
                                                    <Pencil size={14} aria-hidden="true" />
                                                    <span>Edit</span>
                                                </Link>
                                                <button
                                                    type="button"
                                                    className="suppliers-page__row-action suppliers-page__row-action--delete"
                                                    onClick={() => handleDelete(supplier._id)}
                                                    aria-label={`Delete ${supplier.name || "supplier"}`}
                                                >
                                                    <Trash2 size={14} aria-hidden="true" />
                                                    <span>Delete</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr className="suppliers-empty-row">
                                    <td
                                        colSpan="5"
                                        className="suppliers-page__empty-state"
                                        style={styles.emptyState}
                                    >
                                        <div className="suppliers-page__empty-icon" style={styles.emptyIcon}>
                                            <Truck size={26} aria-hidden="true" />
                                        </div>
                                        <div style={styles.emptyTitle}>No Suppliers Found</div>
                                        <div style={styles.emptyText}>
                                            Try another search or add a new supplier.
                                        </div>
                                        <Link to="/suppliers/add" className="suppliers-page__empty-action">
                                            <Plus size={16} aria-hidden="true" />
                                            <span>Add Supplier</span>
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
    .suppliers-page,
    .suppliers-page * {
        box-sizing: border-box;
    }

    .suppliers-page {
        color: #172b4d;
        background: #f3f6fa;
        font-family: "Segoe UI", Arial, sans-serif;
    }

    .suppliers-page__primary-action,
    .suppliers-page__empty-action {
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

    .suppliers-page__primary-action:hover,
    .suppliers-page__empty-action:hover {
        background: #125687;
        box-shadow: 0 3px 8px rgba(23, 105, 170, 0.2);
    }

    .suppliers-page__search-input:focus {
        border-color: #4c9de0 !important;
        box-shadow: 0 0 0 3px rgba(76, 157, 224, 0.15);
    }

    .suppliers-page__search-icon {
        position: absolute;
        top: 50%;
        left: 13px;
        transform: translateY(-50%);
        color: #788ba2;
        pointer-events: none;
    }

    .suppliers-page__clear-search,
    .suppliers-page__row-action {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
        text-decoration: none;
    }

    .suppliers-page__clear-search {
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

    .suppliers-page__clear-search:hover {
        color: #172b4d;
        background: #edf2f7;
    }

    .suppliers-page__row-action {
        min-height: 32px;
        padding: 0 9px;
        border: 1px solid #dce3ec;
        border-radius: 5px;
        background: #ffffff;
        font-size: 12px;
        font-weight: 600;
    }

    .suppliers-page__row-action--edit {
        color: #1769aa;
    }

    .suppliers-page__row-action--edit:hover {
        border-color: #b8d3e8;
        background: #f2f8fc;
    }

    .suppliers-page__row-action--delete {
        color: #a83232;
    }

    .suppliers-page__row-action--delete:hover {
        border-color: #e8c2c2;
        background: #fff7f7;
    }

    .suppliers-page__table-card {
        box-shadow: 0 2px 8px rgba(23, 43, 77, 0.045);
    }

    .suppliers-row {
        transition: background-color 120ms ease;
    }

    .suppliers-row:hover {
        background: #f8fbfe;
    }

    .suppliers-table__contact,
    .suppliers-table__balance {
        display: inline-flex;
        align-items: center;
        gap: 8px;
    }

    .suppliers-table__contact {
        color: #526581;
    }

    .suppliers-table__contact svg {
        flex: 0 0 auto;
        color: #8a9bb0;
    }

    .suppliers-table__balance {
        color: #172b4d;
        font-weight: 700;
        white-space: nowrap;
    }

    .suppliers-table__balance svg {
        color: #718198;
    }

    .suppliers-page__empty-icon {
        display: inline-grid;
        width: 48px;
        height: 48px;
        place-items: center;
        border-radius: 50%;
        color: #1769aa;
        background: #eaf3fa;
    }

    .suppliers-page__sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        clip-path: inset(50%);
    }

    .suppliers-page__spinner {
        animation: suppliers-spin 0.9s linear infinite;
    }

    @keyframes suppliers-spin {
        to { transform: rotate(360deg); }
    }

    @media (max-width: 900px) {
        .suppliers-page__table-card {
            border-radius: 7px !important;
        }
    }

    @media (max-width: 640px) {
        .suppliers-page {
            padding: 22px 16px !important;
        }

        .suppliers-page__header {
            align-items: flex-start !important;
            flex-direction: column;
            gap: 16px !important;
            margin-bottom: 22px !important;
        }

        .suppliers-page__primary-action {
            width: 100%;
        }

        .suppliers-page__toolbar {
            align-items: stretch !important;
            flex-direction: column;
            gap: 10px !important;
        }

        .suppliers-page__search {
            max-width: none !important;
            min-width: 0 !important;
            width: 100%;
        }

        .suppliers-page__count {
            justify-content: flex-start;
            min-height: 38px;
        }

        .suppliers-table {
            min-width: 0 !important;
        }

        .suppliers-table thead {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            clip-path: inset(50%);
            white-space: nowrap;
        }

        .suppliers-table tbody tr.suppliers-row {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            gap: 0 14px;
            padding: 14px 16px;
            border-bottom: 1px solid #edf1f6;
        }

        .suppliers-table tbody tr.suppliers-row td {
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

        .suppliers-table tbody tr.suppliers-row td.suppliers-table__supplier {
            grid-column: 1 / -1;
            justify-content: flex-start;
            padding-top: 0 !important;
            text-align: left;
        }

        .suppliers-table tbody tr.suppliers-row td[data-label]::before {
            flex: 0 0 auto;
            color: #718198;
            content: attr(data-label);
            font-size: 10px;
            font-weight: 650;
            text-align: left;
        }

        .suppliers-table tbody tr.suppliers-row td[data-label="Balance"] {
            justify-content: flex-end;
        }

        .suppliers-table tbody tr.suppliers-row td[data-label="Actions"] {
            grid-column: 1 / -1;
            justify-content: flex-end;
            padding-bottom: 0 !important;
        }

        .suppliers-table tbody tr.suppliers-empty-row,
        .suppliers-table tbody tr.suppliers-empty-row td {
            display: block;
            width: 100%;
        }

        .suppliers-page__empty-state {
            padding: 42px 18px !important;
        }
    }

    @media (max-width: 380px) {
        .suppliers-table tbody tr.suppliers-row {
            grid-template-columns: minmax(0, 1fr);
        }

        .suppliers-table tbody tr.suppliers-row td[data-label="Balance"],
        .suppliers-table tbody tr.suppliers-row td[data-label="Actions"] {
            grid-column: 1;
            justify-content: space-between;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .suppliers-page *,
        .suppliers-page *::before,
        .suppliers-page *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
        }
    }
`;

const styles = {
    page: { minHeight: "100%", background: "#f3f6fa", padding: "28px 32px" },
    loadingPage: {
        minHeight: "70vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", background: "#f3f6fa"
    },
    spinner: {
        width: "36px", height: "36px", borderRadius: "50%",
        border: "4px solid #dce8f3", borderTopColor: "#1769aa"
    },
    loadingTitle: { marginTop: "15px", marginBottom: "5px", color: "#172b4d", fontWeight: 750 },
    loadingText: { margin: 0, color: "#607089" },
    header: {
        display: "flex", justifyContent: "space-between", alignItems: "center",
        gap: "20px", marginBottom: "24px"
    },
    eyebrow: {
        fontSize: "10px", fontWeight: 750, letterSpacing: "0.08em",
        color: "#1769aa", marginBottom: "6px"
    },
    title: { margin: 0, color: "#172b4d", fontSize: "30px", lineHeight: 1.2, fontWeight: 750 },
    subtitle: { margin: "7px 0 0", color: "#607089", fontSize: "13px" },
    toolbar: {
        display: "flex", justifyContent: "space-between", alignItems: "center",
        gap: "14px", marginBottom: "14px", flexWrap: "wrap"
    },
    searchWrapper: { position: "relative", flex: 1, maxWidth: "560px", minWidth: "280px" },
    searchInput: {
        width: "100%", boxSizing: "border-box", padding: "10px 42px 10px 40px",
        border: "1px solid #dce3ec", borderRadius: "6px", background: "#ffffff",
        color: "#172b4d", outline: "none", fontSize: "13px", fontWeight: 500,
        colorScheme: "light"
    },
    countBox: {
        display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "40px",
        padding: "0 12px", border: "1px solid #dce3ec", borderRadius: "6px",
        color: "#526581", background: "#ffffff", fontSize: "12px", fontWeight: 550,
        whiteSpace: "nowrap"
    },
    tableCard: {
        background: "#ffffff", border: "1px solid #dce3ec",
        borderRadius: "8px", overflow: "hidden"
    },
    tableWrapper: { overflowX: "auto" },
    table: { width: "100%", minWidth: "950px", borderCollapse: "collapse", fontSize: "13px" },
    th: {
        padding: "12px 14px", textAlign: "left", background: "#f7f9fc",
        color: "#63748a", fontSize: "10px", fontWeight: 750,
        textTransform: "uppercase", letterSpacing: "0.06em",
        borderBottom: "1px solid #e4eaf1"
    },
    tr: { borderBottom: "1px solid #edf1f6" },
    td: { padding: "14px 14px", color: "#526581", verticalAlign: "middle" },
    supplierCell: { display: "flex", alignItems: "center", gap: "11px" },
    avatar: {
        width: "38px", height: "38px", borderRadius: "8px", background: "#eaf3fa",
        color: "#1769aa", display: "flex", alignItems: "center",
        justifyContent: "center", fontWeight: 750, flexShrink: 0
    },
    supplierName: { color: "#172b4d", fontWeight: 650 },
    supplierMeta: { marginTop: "2px", color: "#8493a7", fontSize: "11px" },
    actionGroup: { display: "flex", justifyContent: "flex-end", gap: "6px" },
    emptyState: { padding: "54px 20px", textAlign: "center", color: "#607089" },
    emptyIcon: { margin: "0 auto 12px" },
    emptyTitle: { color: "#172b4d", fontSize: "17px", fontWeight: 700 },
    emptyText: { marginTop: "6px", fontSize: "13px" }
};

export default SupplierList;
