import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import ExpenseForm from "../../components/ExpenseForm";

import {
    createExpense
} from "../../services/expenseService";

const AddExpense = () => {

    const navigate = useNavigate();

    const handleSubmit = async (data) => {

        try {

            await createExpense(data);

            toast.success(
                "Expense Created Successfully"
            );

            navigate("/expenses");

        } catch (error) {

            console.error(
                "Create Expense Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to create expense"
            );

        }

    };

    return (

        <div style={styles.page}>

            <div style={styles.container}>

                <div style={styles.header}>

                    <div>

                        <div style={styles.eyebrow}>
                            EXPENSE MANAGEMENT
                        </div>

                        <h1 style={styles.title}>
                            Add Expense
                        </h1>

                        <p style={styles.subtitle}>
                            Record a new business expense.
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

                    <ExpenseForm
                        onSubmit={handleSubmit}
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
        background: "#ffffff",
        color: "#334155",
        borderRadius: "9px",
        padding: "10px 15px",
        fontWeight: 800,
        cursor: "pointer"
    },

    card: {
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "18px",
        padding: "28px",
        boxShadow:
            "0 8px 24px rgba(15,23,42,0.05)"
    }

};

export default AddExpense;