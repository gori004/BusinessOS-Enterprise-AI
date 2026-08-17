import { useEffect, useState } from "react";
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
            <div style={styles.loadingPage}>

                <div style={styles.spinner}></div>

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

        <div style={styles.page}>

            {/* HEADER */}

            <div style={styles.header}>

                <div>

                    <div style={styles.eyebrow}>
                        FINANCE MANAGEMENT
                    </div>

                    <h1 style={styles.title}>
                        Ledger
                    </h1>

                    <p style={styles.subtitle}>
                        View your organization's financial transaction history.
                    </p>

                </div>

                <button
                    type="button"
                    onClick={loadLedger}
                    style={styles.refreshButton}
                >
                    ↻ Refresh
                </button>

            </div>


            {/* SUMMARY CARDS */}

            <div style={styles.summaryGrid}>

                <div style={styles.summaryCard}>

                    <div style={styles.summaryLabel}>
                        TOTAL ENTRIES
                    </div>

                    <div style={styles.summaryValue}>
                        {entries.length}
                    </div>

                </div>

                <div style={styles.summaryCard}>

                    <div style={styles.summaryLabel}>
                        TOTAL AMOUNT
                    </div>

                    <div style={styles.summaryValue}>
                        {money(totalAmount)}
                    </div>

                </div>

                <div style={styles.summaryCard}>

                    <div style={styles.summaryLabel}>
                        FILTERED
                    </div>

                    <div style={styles.summaryValue}>
                        {filteredEntries.length}
                    </div>

                </div>

            </div>


            {/* TOOLBAR */}

            <div style={styles.toolbar}>

                <div style={styles.searchWrapper}>

                    <span style={styles.searchIcon}>
                        ⌕
                    </span>

                    <input
                        type="text"
                        placeholder="Search type, description or reference..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        style={styles.searchInput}
                    />

                </div>

                <select
                    value={typeFilter}
                    onChange={(e) =>
                        setTypeFilter(
                            e.target.value
                        )
                    }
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

                <div style={styles.countBox}>
                    {filteredEntries.length} Entries
                </div>

            </div>


            {/* TABLE */}

            <div style={styles.tableCard}>

                <div style={styles.tableWrapper}>

                    <table style={styles.table}>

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
                                                style={
                                                    styles.tr
                                                }
                                            >

                                                {/* TYPE */}

                                                <td style={styles.td}>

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
                                                    style={{
                                                        ...styles.td,
                                                        color:
                                                            isOut
                                                                ? "#b91c1c"
                                                                : "#15803d",
                                                        fontWeight: 900
                                                    }}
                                                >
                                                    {isOut
                                                        ? "-"
                                                        : "+"}{" "}
                                                    {money(
                                                        entry.amount
                                                    )}
                                                </td>


                                                {/* DESCRIPTION */}

                                                <td style={styles.td}>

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

                                                <td style={styles.td}>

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

                                                <td style={styles.td}>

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

                                <tr>

                                    <td
                                        colSpan="5"
                                        style={
                                            styles.emptyState
                                        }
                                    >

                                        <div
                                            style={
                                                styles.emptyIcon
                                            }
                                        >
                                            📒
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

export default LedgerList;