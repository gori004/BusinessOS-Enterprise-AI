import { useEffect, useState } from "react";
import {
    useNavigate,
    useParams
} from "react-router-dom";

import toast from "react-hot-toast";

import ExpenseForm from "../../components/ExpenseForm";

import {
    getExpenseById,
    updateExpense
} from "../../services/expenseService";

const EditExpense = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [expense, setExpense] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadExpense();

    }, [id]);

    const loadExpense = async () => {

        try {

            setLoading(true);

            const response =
                await getExpenseById(id);

            setExpense(
                response?.data || null
            );

        } catch (error) {

            console.error(
                "Load Expense Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load expense"
            );

            navigate("/expenses");

        } finally {

            setLoading(false);

        }

    };

    const handleSubmit = async (data) => {

        try {

            await updateExpense(
                id,
                data
            );

            toast.success(
                "Expense Updated Successfully"
            );

            navigate("/expenses");

        } catch (error) {

            console.error(
                "Update Expense Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to update expense"
            );

        }

    };

    if (loading) {

        return (
            <div style={styles.loadingPage}>

                <div style={styles.spinner}></div>

                <h3 style={styles.loadingTitle}>
                    Loading Expense...
                </h3>

                <p style={styles.loadingText}>
                    Please wait.
                </p>

            </div>
        );

    }

    if (!expense) {

        return (
            <div style={styles.notFound}>

                <div style={{ fontSize: "42px" }}>
                    💸
                </div>

                <h2 style={{ color: "#0f172a" }}>
                    Expense Not Found
                </h2>

                <button
                    type="button"
                    onClick={() =>
                        navigate("/expenses")
                    }
                    style={styles.primaryButton}
                >
                    ← Back to Expenses
                </button>

            </div>
        );

    }

    return (

        <div style={styles.page}>

            <div style={styles.container}>

                <div style={styles.header}>

                    <div>

                        <div style={styles.eyebrow}>
                            EXPENSE MANAGEMENT
                        </div>

                        <h1 style={styles.title}>
                            Edit Expense
                        </h1>

                        <p style={styles.subtitle}>
                            Update expense details and amount.
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/expenses")
                        }
                        style={styles.backButton}
                    >
                        ← Back to Expenses
                    </button>

                </div>

                <div style={styles.card}>

                    <div style={styles.profileHeader}>

                        <div style={styles.icon}>
                            ₹
                        </div>

                        <div>

                            <h2 style={styles.expenseName}>
                                {expense.title}
                            </h2>

                            <p style={styles.meta}>
                                {expense.category ||
                                    "Other"}
                            </p>

                        </div>

                    </div>

                    <ExpenseForm
                        initialData={expense}
                        onSubmit={handleSubmit}
                        submitText="Update Expense"
                    />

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

    container: {
        maxWidth: "1100px",
        margin: "0 auto"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "20px",
        marginBottom: "25px"
    },

    eyebrow: {
        color: "#2563eb",
        fontSize: "11px",
        fontWeight: 900,
        letterSpacing: "1.5px"
    },

    title: {
        margin: "7px 0 0",
        color: "#0f172a",
        fontSize: "32px",
        fontWeight: 900
    },

    subtitle: {
        margin: "8px 0 0",
        color: "#64748b",
        fontSize: "14px"
    },

    backButton: {
        border: "1px solid #cbd5e1",
        background: "#fff",
        color: "#334155",
        borderRadius: "9px",
        padding: "10px 15px",
        fontWeight: 800,
        cursor: "pointer"
    },

    card: {
        background: "#fff",
        border: "1px solid #dbe3ef",
        borderRadius: "18px",
        padding: "28px",
        boxShadow:
            "0 8px 24px rgba(15,23,42,0.05)"
    },

    profileHeader: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        paddingBottom: "20px",
        marginBottom: "22px",
        borderBottom: "1px solid #e2e8f0"
    },

    icon: {
        width: "46px",
        height: "46px",
        borderRadius: "12px",
        background: "#dcfce7",
        color: "#15803d",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 950,
        fontSize: "18px"
    },

    expenseName: {
        margin: 0,
        color: "#0f172a",
        fontSize: "18px",
        fontWeight: 900
    },

    meta: {
        margin: "4px 0 0",
        color: "#64748b",
        fontSize: "12px"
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
        color: "#64748b"
    },

    notFound: {
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f8fafc"
    },

    primaryButton: {
        border: "none",
        background: "#2563eb",
        color: "#fff",
        borderRadius: "9px",
        padding: "11px 16px",
        fontWeight: 800,
        cursor: "pointer"
    }

};

export default EditExpense;