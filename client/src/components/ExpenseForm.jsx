import { useState } from "react";
import toast from "react-hot-toast";

const categories = [
    "Electricity",
    "Salary",
    "Rent",
    "Internet",
    "Transport",
    "Office",
    "Marketing",
    "Other"
];

const ExpenseForm = ({
    onSubmit,
    initialData = null,
    submitText = "Save Expense"
}) => {

    const [title, setTitle] = useState(
        initialData?.title || ""
    );

    const [category, setCategory] = useState(
        initialData?.category || ""
    );

    const [amount, setAmount] = useState(
        initialData?.amount ?? ""
    );

    const [description, setDescription] = useState(
        initialData?.description || ""
    );

    const [expenseDate, setExpenseDate] = useState(
        initialData?.expenseDate
            ? new Date(initialData.expenseDate)
                .toISOString()
                .split("T")[0]
            : new Date()
                .toISOString()
                .split("T")[0]
    );

    const [errors, setErrors] = useState({});

    const handleChange = (field, value) => {

        if (field === "title") {
            setTitle(value);
        }

        if (field === "category") {
            setCategory(value);
        }

        if (field === "amount") {
            setAmount(value);
        }

        if (field === "description") {
            setDescription(value);
        }

        if (field === "expenseDate") {
            setExpenseDate(value);
        }

        setErrors((prev) => ({
            ...prev,
            [field]: ""
        }));
    };

    const validateForm = () => {

        const newErrors = {};

        if (!title.trim()) {
            newErrors.title =
                "Expense title is required";
        }

        if (!category) {
            newErrors.category =
                "Please select a category";
        }

        if (
            amount === "" ||
            Number(amount) <= 0
        ) {
            newErrors.amount =
                "Enter a valid amount";
        }

        if (!expenseDate) {
            newErrors.expenseDate =
                "Expense date is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!validateForm()) {

            toast.error(
                "Please fix the highlighted fields"
            );

            return;
        }

        onSubmit({

            title: title.trim(),

            category,

            amount: Number(amount),

            description: description.trim(),

            expenseDate

        });

    };

    const inputStyle = (field) => ({
        width: "100%",
        boxSizing: "border-box",
        padding: "12px 14px",
        borderRadius: "10px",
        border: errors[field]
            ? "1px solid #ef4444"
            : "1px solid #cbd5e1",
        background: "#ffffff",
        color: "#0f172a",
        fontSize: "14px",
        outline: "none",
        colorScheme: "light"
    });

    return (

        <form onSubmit={handleSubmit}>

            {/* BASIC INFORMATION */}

            <section style={styles.section}>

                <div style={styles.sectionHeader}>

                    <div>

                        <h2 style={styles.sectionTitle}>
                            Expense Information
                        </h2>

                        <p style={styles.sectionText}>
                            Enter the main details of this expense.
                        </p>

                    </div>

                </div>

                <div style={styles.grid}>

                    {/* TITLE */}

                    <div>

                        <label style={styles.label}>
                            Expense Title
                        </label>

                        <input
                            type="text"
                            placeholder="e.g. Office Rent"
                            value={title}
                            onChange={(e) =>
                                handleChange(
                                    "title",
                                    e.target.value
                                )
                            }
                            style={inputStyle("title")}
                        />

                        {errors.title && (
                            <div style={styles.error}>
                                {errors.title}
                            </div>
                        )}

                    </div>

                    {/* CATEGORY */}

                    <div>

                        <label style={styles.label}>
                            Category
                        </label>

                        <select
                            value={category}
                            onChange={(e) =>
                                handleChange(
                                    "category",
                                    e.target.value
                                )
                            }
                            style={inputStyle("category")}
                        >

                            <option value="">
                                Select Category
                            </option>

                            {categories.map(
                                (item) => (
                                    <option
                                        key={item}
                                        value={item}
                                    >
                                        {item}
                                    </option>
                                )
                            )}

                        </select>

                        {errors.category && (
                            <div style={styles.error}>
                                {errors.category}
                            </div>
                        )}

                    </div>

                    {/* AMOUNT */}

                    <div>

                        <label style={styles.label}>
                            Amount
                        </label>

                        <div style={styles.moneyWrapper}>

                            <span style={styles.currency}>
                                ₹
                            </span>

                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                placeholder="25000"
                                value={amount}
                                onChange={(e) =>
                                    handleChange(
                                        "amount",
                                        e.target.value
                                    )
                                }
                                style={styles.moneyInput}
                            />

                        </div>

                        {errors.amount && (
                            <div style={styles.error}>
                                {errors.amount}
                            </div>
                        )}

                    </div>

                    {/* DATE */}

                    <div>

                        <label style={styles.label}>
                            Expense Date
                        </label>

                        <input
                            type="date"
                            value={expenseDate}
                            onChange={(e) =>
                                handleChange(
                                    "expenseDate",
                                    e.target.value
                                )
                            }
                            style={inputStyle("expenseDate")}
                        />

                        {errors.expenseDate && (
                            <div style={styles.error}>
                                {errors.expenseDate}
                            </div>
                        )}

                    </div>

                </div>

            </section>


            {/* DESCRIPTION */}

            <section style={styles.section}>

                <div style={styles.sectionHeader}>

                    <h2 style={styles.sectionTitle}>
                        Description
                    </h2>

                    <p style={styles.sectionText}>
                        Add any additional notes about this expense.
                    </p>

                </div>

                <textarea
                    rows="5"
                    placeholder="e.g. Monthly office rent"
                    value={description}
                    onChange={(e) =>
                        handleChange(
                            "description",
                            e.target.value
                        )
                    }
                    style={{
                        ...inputStyle("description"),
                        resize: "vertical",
                        minHeight: "120px"
                    }}
                />

            </section>


            {/* SUMMARY */}

            <section style={styles.summary}>

                <div>

                    <div style={styles.summaryLabel}>
                        EXPENSE AMOUNT
                    </div>

                    <div style={styles.summaryAmount}>
                        ₹{" "}
                        {Number(
                            amount || 0
                        ).toLocaleString("en-IN")}
                    </div>

                    <div style={styles.summaryHint}>
                        Category:{" "}
                        {category || "Not selected"}
                    </div>

                </div>

            </section>


            {/* FOOTER */}

            <div style={styles.footer}>

                <button
                    type="button"
                    onClick={() =>
                        window.history.back()
                    }
                    style={styles.cancelButton}
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    style={styles.submitButton}
                >
                    {submitText}
                </button>

            </div>

        </form>
    );
};

const styles = {

    section: {
        paddingBottom: "28px",
        marginBottom: "28px",
        borderBottom: "1px solid #e2e8f0"
    },

    sectionHeader: {
        marginBottom: "18px"
    },

    sectionTitle: {
        margin: 0,
        color: "#0f172a",
        fontSize: "18px",
        fontWeight: 900
    },

    sectionText: {
        margin: "5px 0 0",
        color: "#64748b",
        fontSize: "13px"
    },

    grid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(2, minmax(0, 1fr))",
        gap: "18px"
    },

    label: {
        display: "block",
        marginBottom: "7px",
        color: "#334155",
        fontSize: "13px",
        fontWeight: 800
    },

    error: {
        marginTop: "6px",
        color: "#dc2626",
        fontSize: "12px",
        fontWeight: 700
    },

    moneyWrapper: {
        display: "flex",
        alignItems: "center",
        border: "1px solid #cbd5e1",
        borderRadius: "10px",
        overflow: "hidden",
        background: "#ffffff"
    },

    currency: {
        alignSelf: "stretch",
        display: "flex",
        alignItems: "center",
        padding: "0 12px",
        background: "#f8fafc",
        borderRight: "1px solid #e2e8f0",
        color: "#475569",
        fontWeight: 900
    },

    moneyInput: {
        width: "100%",
        padding: "12px 14px",
        border: "none",
        outline: "none",
        color: "#0f172a",
        fontSize: "14px"
    },

    summary: {
        background: "#0f172a",
        borderRadius: "16px",
        padding: "22px",
        color: "#ffffff",
        display: "flex",
        justifyContent: "flex-end"
    },

    summaryLabel: {
        color: "#94a3b8",
        fontSize: "11px",
        fontWeight: 900,
        letterSpacing: "1px"
    },

    summaryAmount: {
        marginTop: "6px",
        color: "#ffffff",
        fontSize: "30px",
        fontWeight: 950
    },

    summaryHint: {
        marginTop: "4px",
        color: "#cbd5e1",
        fontSize: "12px"
    },

    footer: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "10px",
        marginTop: "24px"
    },

    cancelButton: {
        border: "1px solid #cbd5e1",
        background: "#ffffff",
        color: "#334155",
        borderRadius: "9px",
        padding: "11px 17px",
        fontWeight: 800,
        cursor: "pointer"
    },

    submitButton: {
        border: "none",
        background: "#2563eb",
        color: "#ffffff",
        borderRadius: "9px",
        padding: "11px 18px",
        fontWeight: 900,
        cursor: "pointer",
        boxShadow:
            "0 7px 16px rgba(37,99,235,0.18)"
    }

};

export default ExpenseForm;