import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
    getExpenses,
    deleteExpense
} from "../../services/expenseService";

const ExpenseList = () => {

    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {

        loadExpenses();

    }, []);

    const loadExpenses = async () => {

        try {

            setLoading(true);

            const response =
                await getExpenses();

            setExpenses(
                Array.isArray(response?.data)
                    ? response.data
                    : []
            );

        } catch (error) {

            console.error(
                "Expense List Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load expenses"
            );

        } finally {

            setLoading(false);

        }

    };

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this expense?"
            );

        if (!confirmDelete) {
            return;
        }

        try {

            await deleteExpense(id);

            toast.success(
                "Expense Deleted Successfully"
            );

            await loadExpenses();

        } catch (error) {

            console.error(
                "Delete Expense Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Delete Failed"
            );

        }

    };

    const filteredExpenses =
        expenses.filter((expense) => {

            const query =
                search.toLowerCase().trim();

            if (!query) {
                return true;
            }

            return (
                expense.title
                    ?.toLowerCase()
                    .includes(query) ||

                expense.category
                    ?.toLowerCase()
                    .includes(query) ||

                expense.description
                    ?.toLowerCase()
                    .includes(query)
            );

        });

    const money = (value = 0) =>
        `₹ ${Number(value).toLocaleString("en-IN")}`;

    if (loading) {

        return (
            <div style={styles.loadingPage}>

                <div style={styles.spinner}></div>

                <h3 style={styles.loadingTitle}>
                    Loading Expenses...
                </h3>

                <p style={styles.loadingText}>
                    Please wait while we fetch expense records.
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
                        EXPENSE MANAGEMENT
                    </div>

                    <h1 style={styles.title}>
                        Expenses
                    </h1>

                    <p style={styles.subtitle}>
                        Track business expenses and spending categories.
                    </p>

                </div>

                <Link
                    to="/expenses/add"
                    style={{
                        textDecoration: "none"
                    }}
                >
                    <button
                        type="button"
                        style={styles.addButton}
                    >
                        + Add Expense
                    </button>
                </Link>

            </div>


            {/* TOOLBAR */}

            <div style={styles.toolbar}>

                <div style={styles.searchWrapper}>

                    <span style={styles.searchIcon}>
                        ⌕
                    </span>

                    <input
                        type="text"
                        placeholder="Search by title, category or description..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        style={styles.searchInput}
                    />

                </div>

                <div style={styles.countBox}>
                    {filteredExpenses.length} Expenses
                </div>

            </div>


            {/* TABLE */}

            <div style={styles.tableCard}>

                <div style={styles.tableWrapper}>

                    <table style={styles.table}>

                        <thead>

                            <tr>

                                <th style={styles.th}>
                                    Expense
                                </th>

                                <th style={styles.th}>
                                    Category
                                </th>

                                <th style={styles.th}>
                                    Amount
                                </th>

                                <th style={styles.th}>
                                    Date
                                </th>

                                <th style={styles.th}>
                                    Description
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

                            {filteredExpenses.length > 0 ? (

                                filteredExpenses.map(
                                    (expense) => (

                                        <tr
                                            key={expense._id}
                                            style={styles.tr}
                                        >

                                            {/* Expense */}

                                            <td style={styles.td}>

                                                <div
                                                    style={
                                                        styles.expenseCell
                                                    }
                                                >

                                                    <div
                                                        style={
                                                            styles.icon
                                                        }
                                                    >
                                                        ₹
                                                    </div>

                                                    <div>

                                                        <div
                                                            style={
                                                                styles.expenseTitle
                                                            }
                                                        >
                                                            {
                                                                expense.title ||
                                                                "Untitled Expense"
                                                            }
                                                        </div>

                                                        <div
                                                            style={
                                                                styles.meta
                                                            }
                                                        >
                                                            Business Expense
                                                        </div>

                                                    </div>

                                                </div>

                                            </td>


                                            {/* Category */}

                                            <td style={styles.td}>

                                                <span
                                                    style={
                                                        styles.categoryBadge
                                                    }
                                                >
                                                    {
                                                        expense.category ||
                                                        "Other"
                                                    }
                                                </span>

                                            </td>


                                            {/* Amount */}

                                            <td
                                                style={{
                                                    ...styles.td,
                                                    color: "#0f172a",
                                                    fontWeight: 900,
                                                    fontSize: "14px"
                                                }}
                                            >
                                                {
                                                    money(
                                                        expense.amount
                                                    )
                                                }
                                            </td>


                                            {/* Date */}

                                            <td style={styles.td}>

                                                {
                                                    expense.expenseDate
                                                        ? new Date(
                                                            expense.expenseDate
                                                        ).toLocaleDateString(
                                                            "en-IN"
                                                        )
                                                        : "-"
                                                }

                                            </td>


                                            {/* Description */}

                                            <td
                                                style={{
                                                    ...styles.td,
                                                    maxWidth: "280px"
                                                }}
                                            >

                                                <div
                                                    style={
                                                        styles.description
                                                    }
                                                >
                                                    {
                                                        expense.description ||
                                                        "-"
                                                    }
                                                </div>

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
                                                        to={`/expenses/edit/${expense._id}`}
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
                                                                expense._id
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
                                        colSpan="6"
                                        style={styles.emptyState}
                                    >

                                        <div
                                            style={
                                                styles.emptyIcon
                                            }
                                        >
                                            💸
                                        </div>

                                        <div
                                            style={
                                                styles.emptyTitle
                                            }
                                        >
                                            No Expenses Found
                                        </div>

                                        <div
                                            style={
                                                styles.emptyText
                                            }
                                        >
                                            Try another search or add a new expense.
                                        </div>

                                        <Link
                                            to="/expenses/add"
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
                                                + Add Expense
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
        background: "#2563eb",
        color: "#ffffff",
        borderRadius: "10px",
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

    expenseCell: {
        display: "flex",
        alignItems: "center",
        gap: "12px"
    },

    icon: {
        width: "40px",
        height: "40px",
        borderRadius: "10px",
        background: "#dcfce7",
        color: "#15803d",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 950
    },

    expenseTitle: {
        color: "#0f172a",
        fontWeight: 900
    },

    meta: {
        marginTop: "3px",
        color: "#94a3b8",
        fontSize: "11px"
    },

    categoryBadge: {
        display: "inline-block",
        padding: "6px 10px",
        background: "#eff6ff",
        color: "#1d4ed8",
        borderRadius: "999px",
        fontSize: "11px",
        fontWeight: 900
    },

    description: {
        color: "#64748b",
        lineHeight: 1.5,
        overflow: "hidden",
        textOverflow: "ellipsis"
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

export default ExpenseList;