import { useEffect, useState } from "react";
import {
    ArrowDownLeft,
    ArrowUpRight,
    BookOpen,
    RefreshCw,
    Search,
    X
} from "lucide-react";
import toast from "react-hot-toast";

import {
    getLedger
} from "../../services/ledgerService";

const LedgerList = () => {

    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("All");

    const loadLedger = async () => {

        try {

            setLoading(true);

            const response =
                await getLedger();

            setEntries(
                Array.isArray(response?.data)
                    ? response.data
                    : []
            );

        } catch (error) {

            console.error(
                "Ledger Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load ledger"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadLedger();

    }, []);

    const filteredEntries =
        entries.filter((entry) => {

            const query =
                search.toLowerCase().trim();

            const matchesSearch =
                !query ||
                entry.type
                    ?.toLowerCase()
                    .includes(query) ||
                entry.description
                    ?.toLowerCase()
                    .includes(query) ||
                entry.reference
                    ?.toLowerCase()
                    .includes(query);

            const matchesType =
                typeFilter === "All" ||
                entry.type === typeFilter;

            return (
                matchesSearch &&
                matchesType
            );

        });

    const money = (value = 0) =>
        `₹ ${Number(
            value
        ).toLocaleString("en-IN")}`;

    const totalAmount = entries.reduce(
        (sum, entry) =>
            sum +
            Number(entry.amount || 0),
        0
    );

    if (loading) {

        return (
            <div className="ledger-page ledger-page--loading" style={styles.loadingPage}>

                <style>{responsiveStyles}</style>

                <div className="ledger-page__spinner" style={styles.spinner} aria-hidden="true"></div>

                <h3 style={styles.loadingTitle}>
                    Loading Ledger...
                </h3>

                <p style={styles.loadingText}>
                    Please wait while we fetch ledger entries.
                </p>

            </div>
        );

    }

    return (

        <div className="ledger-page" style={styles.page}>

            <style>{responsiveStyles}</style>

            {/* HEADER */}

            <div className="ledger-page__header" style={styles.header}>

                <div>

                    <div className="ledger-page__eyebrow" style={styles.eyebrow}>
                        FINANCE MANAGEMENT
                    </div>

                    <h1 className="ledger-page__title" style={styles.title}>
                        Ledger
                    </h1>

                    <p className="ledger-page__subtitle" style={styles.subtitle}>
                        View your organization's financial transaction history.
                    </p>

                </div>

                <button
                    type="button"
                    onClick={loadLedger}
                    className="ledger-page__utility-action"
                    style={styles.refreshButton}
                >
                    <RefreshCw size={15} aria-hidden="true" />
                    <span>Refresh</span>
                </button>

            </div>


            {/* SUMMARY CARDS */}

            <div className="ledger-page__summary-grid" style={styles.summaryGrid}>

                <div className="ledger-page__summary-card" style={styles.summaryCard}>

                    <div className="ledger-page__summary-label" style={styles.summaryLabel}>
                        TOTAL ENTRIES
                    </div>

                    <div className="ledger-page__summary-value" style={styles.summaryValue}>
                        {entries.length}
                    </div>

                </div>

                <div className="ledger-page__summary-card" style={styles.summaryCard}>

                    <div className="ledger-page__summary-label" style={styles.summaryLabel}>
                        TOTAL AMOUNT
                    </div>

                    <div className="ledger-page__summary-value" style={styles.summaryValue}>
                        {money(totalAmount)}
                    </div>

                </div>

                <div className="ledger-page__summary-card" style={styles.summaryCard}>

                    <div className="ledger-page__summary-label" style={styles.summaryLabel}>
                        FILTERED
                    </div>

                    <div className="ledger-page__summary-value" style={styles.summaryValue}>
                        {filteredEntries.length}
                    </div>

                </div>

            </div>


            {/* TOOLBAR */}

            <div className="ledger-page__toolbar" style={styles.toolbar}>

                <div className="ledger-page__search" style={styles.searchWrapper}>

                    <Search size={18} aria-hidden="true" className="ledger-page__search-icon" />

                    <input
                        type="text"
                        placeholder="Search type, description or reference..."
                        aria-label="Search ledger by type, description, or reference"
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        className="ledger-page__search-input"
                        style={styles.searchInput}
                    />

                    {search && (
                        <button
                            type="button"
                            className="ledger-page__clear-search"
                            onClick={() => setSearch("")}
                            aria-label="Clear ledger search"
                            title="Clear search"
                        >
                            <X size={16} aria-hidden="true" />
                        </button>
                    )}

                </div>

                <select
                    value={typeFilter}
                    onChange={(e) =>
                        setTypeFilter(
                            e.target.value
                        )
                    }
                    className="ledger-page__filter"
                    aria-label="Filter ledger by entry type"
                    style={styles.filterSelect}
                >

                    <option value="All">
                        All Types
                    </option>

                    {[...
                        new Set(
                            entries
                                .map(
                                    (entry) =>
                                        entry.type
                                )
                                .filter(Boolean)
                        )
                    ].map(
                        (type) => (

                            <option
                                key={type}
                                value={type}
                            >
                                {type}
                            </option>

                        )
                    )}

                </select>

                <div className="ledger-page__count" style={styles.countBox} aria-live="polite">
                    <BookOpen size={16} aria-hidden="true" />
                    <span>
                        <strong>{filteredEntries.length}</strong> entries
                    </span>
                </div>

            </div>


            {/* TABLE */}

            <div className="ledger-page__table-card" style={styles.tableCard}>

                <div className="ledger-page__table-wrapper" style={styles.tableWrapper}>

                    <table className="ledger-table" style={styles.table}>

                        <caption className="ledger-page__sr-only">
                            Ledger entry type, amount, description, reference, and date
                        </caption>

                        <thead>

                            <tr>

                                <th style={styles.th}>
                                    Type
                                </th>

                                <th style={styles.th}>
                                    Amount
                                </th>

                                <th style={styles.th}>
                                    Description
                                </th>

                                <th style={styles.th}>
                                    Reference
                                </th>

                                <th style={styles.th}>
                                    Date
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredEntries.length > 0 ? (

                                filteredEntries.map(
                                    (entry) => {

                                        const type =
                                            entry.type ||
                                            "Unknown";

                                        const typeUpper =
                                            type.toUpperCase();

                                        const isOut =
                                            typeUpper.includes(
                                                "OUT"
                                            ) ||
                                            typeUpper.includes(
                                                "EXPENSE"
                                            ) ||
                                            typeUpper.includes(
                                                "DEBIT"
                                            );

                                        return (

                                            <tr
                                                key={
                                                    entry._id
                                                }
                                                className="ledger-table__row"
                                                style={
                                                    styles.tr
                                                }
                                            >

                                                {/* TYPE */}

                                                <td data-label="Type" style={styles.td}>

                                                    <span
                                                        style={{
                                                            ...styles.typeBadge,

                                                            background:
                                                                isOut
                                                                    ? "#fef2f2"
                                                                    : "#ecfdf5",

                                                            color:
                                                                isOut
                                                                    ? "#b91c1c"
                                                                    : "#15803d"
                                                        }}
                                                    >
                                                        {type}
                                                    </span>

                                                </td>


                                                {/* AMOUNT */}

                                                <td
                                                    data-label={isOut ? "Debit" : "Credit"}
                                                    className="ledger-table__amount-cell"
                                                    style={{
                                                        ...styles.td,
                                                        color:
                                                            isOut
                                                                ? "#b91c1c"
                                                                : "#15803d",
                                                        fontWeight: 900
                                                    }}
                                                >
                                                    <span className="ledger-table__amount">
                                                        <span className="ledger-table__direction">
                                                            {isOut
                                                                ? <ArrowDownLeft size={14} aria-hidden="true" />
                                                                : <ArrowUpRight size={14} aria-hidden="true" />}
                                                            {isOut ? "Debit" : "Credit"}
                                                        </span>
                                                        <strong>
                                                            {isOut ? "− " : "+ "}
                                                            {money(entry.amount)}
                                                        </strong>
                                                    </span>
                                                </td>


                                                {/* DESCRIPTION */}

                                                <td data-label="Description" style={styles.td}>

                                                    <div
                                                        style={
                                                            styles.description
                                                        }
                                                    >
                                                        {
                                                            entry.description ||
                                                            "-"
                                                        }
                                                    </div>

                                                </td>


                                                {/* REFERENCE */}

                                                <td data-label="Reference" style={styles.td}>

                                                    <span
                                                        style={
                                                            styles.reference
                                                        }
                                                    >
                                                        {
                                                            entry.reference ||
                                                            "-"
                                                        }
                                                    </span>

                                                </td>


                                                {/* DATE */}

                                                <td data-label="Date" style={styles.td}>

                                                    {
                                                        entry.createdAt
                                                            ? new Date(
                                                                entry.createdAt
                                                            ).toLocaleDateString(
                                                                "en-IN"
                                                            )
                                                            : "-"
                                                    }

                                                </td>

                                            </tr>

                                        );

                                    }
                                )

                            ) : (

                                <tr className="ledger-table__empty-row">

                                    <td
                                        colSpan="5"
                                        className="ledger-page__empty-state"
                                        style={
                                            styles.emptyState
                                        }
                                    >

                                        <div className="ledger-page__empty-icon" style={styles.emptyIcon}>
                                            <BookOpen size={26} aria-hidden="true" />
                                        </div>

                                        <div
                                            style={
                                                styles.emptyTitle
                                            }
                                        >
                                            No Ledger Entries
                                        </div>

                                        <div
                                            style={
                                                styles.emptyText
                                            }
                                        >
                                            No transactions match your current filters.
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => {

                                                setSearch("");
                                                setTypeFilter(
                                                    "All"
                                                );

                                            }}
                                            style={
                                                styles.emptyButton
                                            }
                                        >
                                            Clear Filters
                                        </button>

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
        marginBottom: "24px"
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
        fontSize: "32px",
        fontWeight: 900,
        color: "#0f172a"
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
        padding: "10px 15px",
        borderRadius: "9px",
        fontWeight: 800,
        cursor: "pointer"
    },

    summaryGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(3, minmax(0, 1fr))",
        gap: "15px",
        marginBottom: "20px"
    },

    summaryCard: {
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "14px",
        padding: "20px",
        boxShadow:
            "0 6px 18px rgba(15,23,42,0.04)"
    },

    summaryLabel: {
        color: "#64748b",
        fontSize: "11px",
        fontWeight: 900,
        letterSpacing: "0.8px"
    },

    summaryValue: {
        marginTop: "8px",
        color: "#0f172a",
        fontSize: "24px",
        fontWeight: 950
    },

    toolbar: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        marginBottom: "18px",
        flexWrap: "wrap"
    },

    searchWrapper: {
        position: "relative",
        flex: 1,
        maxWidth: "560px",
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
        colorScheme: "light"
    },

    filterSelect: {
        padding: "12px 14px",
        border: "1px solid #dbe3ef",
        borderRadius: "10px",
        background: "#ffffff",
        color: "#0f172a",
        fontSize: "13px",
        fontWeight: 700,
        outline: "none",
        colorScheme: "light"
    },

    countBox: {
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "10px",
        padding: "11px 15px",
        color: "#475569",
        fontSize: "13px",
        fontWeight: 800,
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
        minWidth: "900px",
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

    typeBadge: {
        display: "inline-block",
        padding: "6px 10px",
        borderRadius: "999px",
        fontSize: "11px",
        fontWeight: 900
    },

    description: {
        color: "#334155",
        fontWeight: 600
    },

    reference: {
        color: "#64748b",
        fontWeight: 700
    },

    emptyState: {
        padding: "65px 20px",
        textAlign: "center"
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
        color: "#64748b",
        fontSize: "13px"
    },

    emptyButton: {
        marginTop: "18px",
        border: "1px solid #cbd5e1",
        background: "#ffffff",
        color: "#334155",
        borderRadius: "9px",
        padding: "10px 15px",
        fontWeight: 800,
        cursor: "pointer"
    }

};

const responsiveStyles = `
    .ledger-page,
    .ledger-page * {
        box-sizing: border-box;
    }

    .ledger-page {
        color: #172b4d;
        background: #f3f6fa !important;
        padding: 28px 32px !important;
        font-family: "Segoe UI", Arial, sans-serif;
    }

    .ledger-page__eyebrow {
        color: #1769aa !important;
        font-size: 10px !important;
        font-weight: 750 !important;
        letter-spacing: 0.08em !important;
    }

    .ledger-page__title {
        color: #172b4d !important;
        font-size: 30px !important;
        font-weight: 750 !important;
    }

    .ledger-page__subtitle {
        color: #607089 !important;
        font-size: 13px !important;
    }

    .ledger-page__utility-action {
        display: inline-flex;
        min-height: 38px;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border-radius: 6px !important;
        font-size: 13px;
        font-weight: 600 !important;
        transition: border-color 140ms ease, background-color 140ms ease;
    }

    .ledger-page__utility-action:hover {
        border-color: #b8c8d8 !important;
        background: #f7f9fc !important;
    }

    .ledger-page__summary-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
        gap: 14px !important;
    }

    .ledger-page__summary-card {
        border: 1px solid #dce3ec !important;
        border-radius: 8px !important;
        box-shadow: 0 2px 8px rgba(23, 43, 77, 0.04) !important;
    }

    .ledger-page__summary-card:first-child .ledger-page__summary-value {
        color: #1769aa;
    }

    .ledger-page__summary-label {
        color: #718198 !important;
        font-size: 10px !important;
        letter-spacing: 0.06em !important;
    }

    .ledger-page__summary-value {
        color: #172b4d !important;
        font-size: 23px !important;
        font-weight: 750 !important;
    }

    .ledger-page__search-input:focus,
    .ledger-page__filter:focus-visible {
        border-color: #4c9de0 !important;
        box-shadow: 0 0 0 3px rgba(76, 157, 224, 0.15);
    }

    .ledger-page__search-icon {
        position: absolute;
        top: 50%;
        left: 13px;
        transform: translateY(-50%);
        color: #788ba2;
        pointer-events: none;
    }

    .ledger-page__clear-search {
        position: absolute;
        top: 50%;
        right: 10px;
        display: inline-flex;
        width: 30px;
        height: 30px;
        align-items: center;
        justify-content: center;
        transform: translateY(-50%);
        border: 0;
        border-radius: 5px;
        color: #607089;
        background: transparent;
        cursor: pointer;
    }

    .ledger-page__clear-search:hover {
        color: #172b4d;
        background: #edf2f7;
    }

    .ledger-page__count {
        display: inline-flex;
        align-items: center;
        gap: 8px;
    }

    .ledger-page__table-card {
        border: 1px solid #dce3ec !important;
        border-radius: 8px !important;
        box-shadow: 0 2px 8px rgba(23, 43, 77, 0.045) !important;
    }

    .ledger-page__table-card th {
        padding: 12px 14px;
        background: #f7f9fc !important;
        color: #63748a !important;
        font-size: 10px !important;
        font-weight: 750 !important;
        letter-spacing: 0.06em !important;
    }

    .ledger-page__table-card td {
        padding: 14px;
        border-bottom: 1px solid #edf1f6;
    }

    .ledger-table__row {
        transition: background-color 120ms ease;
    }

    .ledger-table__row:hover {
        background: #f8fbfe;
    }

    .ledger-table__amount {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 3px;
        white-space: nowrap;
    }

    .ledger-table__direction {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        color: #718198;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
    }

    .ledger-page__sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        clip-path: inset(50%);
    }

    .ledger-page__empty-icon {
        display: inline-grid;
        width: 48px;
        height: 48px;
        place-items: center;
        margin-bottom: 12px;
        border-radius: 50%;
        color: #1769aa;
        background: #eaf3fa;
    }

    .ledger-page__spinner {
        animation: ledger-spin 0.9s linear infinite;
    }

    @keyframes ledger-spin {
        to { transform: rotate(360deg); }
    }

    @media (max-width: 900px) {
        .ledger-page__summary-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        }
    }

    @media (max-width: 640px) {
        .ledger-page {
            padding: 22px 16px !important;
        }

        .ledger-page__header {
            align-items: flex-start !important;
            flex-direction: column;
            gap: 16px;
            margin-bottom: 22px !important;
        }

        .ledger-page__header .ledger-page__utility-action {
            width: 100%;
        }

        .ledger-page__summary-grid {
            grid-template-columns: minmax(0, 1fr) !important;
        }

        .ledger-page__toolbar {
            align-items: stretch !important;
            flex-direction: column;
            gap: 10px !important;
        }

        .ledger-page__search {
            max-width: none !important;
            min-width: 0 !important;
            width: 100%;
        }

        .ledger-page__filter {
            width: 100%;
        }

        .ledger-page__count {
            min-height: 38px;
        }

        .ledger-table {
            min-width: 0 !important;
        }

        .ledger-table thead {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            clip-path: inset(50%);
            white-space: nowrap;
        }

        .ledger-table tbody tr.ledger-table__row {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            gap: 0 14px;
            padding: 12px 16px;
            border-bottom: 1px solid #edf1f6;
        }

        .ledger-table tbody tr.ledger-table__row td {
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

        .ledger-table tbody tr.ledger-table__row td[data-label]::before {
            flex: 0 0 auto;
            color: #718198;
            content: attr(data-label);
            font-size: 10px;
            font-weight: 650;
            text-align: left;
        }

        .ledger-table tbody tr.ledger-table__row td[data-label="Description"] {
            grid-column: 1 / -1;
            text-align: left;
        }

        .ledger-table tbody tr.ledger-table__row td[data-label="Debit"],
        .ledger-table tbody tr.ledger-table__row td[data-label="Credit"] {
            align-items: flex-end;
        }

        .ledger-table tbody tr.ledger-table__row td[data-label="Debit"]::before,
        .ledger-table tbody tr.ledger-table__row td[data-label="Credit"]::before {
            content: "Amount";
        }

        .ledger-table tbody tr.ledger-table__row td[data-label="Reference"] {
            grid-column: 1 / -1;
        }

        .ledger-table tbody tr.ledger-table__row td[data-label="Date"] {
            grid-column: 1 / -1;
        }

        .ledger-table tbody tr.ledger-table__empty-row,
        .ledger-table tbody tr.ledger-table__empty-row td {
            display: block;
            width: 100%;
        }

        .ledger-page__empty-state {
            padding: 42px 18px !important;
        }
    }

    @media (max-width: 380px) {
        .ledger-table tbody tr.ledger-table__row {
            grid-template-columns: minmax(0, 1fr);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .ledger-page *,
        .ledger-page *::before,
        .ledger-page *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
        }
    }
`;

export default LedgerList;