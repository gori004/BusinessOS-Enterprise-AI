import { useState } from "react";

const ProductForm = ({
    onSubmit,
    initialData = {}
}) => {

    const [form, setForm] = useState({
        name: initialData.name || "",
        sku: initialData.sku || "",
        category: initialData.category || "",
        purchasePrice: initialData.purchasePrice ?? "",
        sellingPrice: initialData.sellingPrice ?? "",
        currentStock: initialData.currentStock ?? ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: ""
        }));
    };

    const validateForm = () => {

        const newErrors = {};

        if (!form.name.trim()) {
            newErrors.name = "Product name is required";
        }

        if (!form.sku.trim()) {
            newErrors.sku = "SKU is required";
        }

        if (!form.category.trim()) {
            newErrors.category = "Category is required";
        }

        if (
            form.purchasePrice === "" ||
            Number(form.purchasePrice) < 0
        ) {
            newErrors.purchasePrice =
                "Enter a valid purchase price";
        }

        if (
            form.sellingPrice === "" ||
            Number(form.sellingPrice) < 0
        ) {
            newErrors.sellingPrice =
                "Enter a valid selling price";
        }

        if (
            form.currentStock === "" ||
            Number(form.currentStock) < 0
        ) {
            newErrors.currentStock =
                "Enter a valid stock quantity";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        onSubmit({
            ...form,
            purchasePrice: Number(form.purchasePrice),
            sellingPrice: Number(form.sellingPrice),
            currentStock: Number(form.currentStock)
        });
    };

    const inputStyle = (field) => ({
        width: "100%",
        boxSizing: "border-box",
        padding: "12px 14px",
        borderRadius: "10px",
        border:
            errors[field]
                ? "1px solid #ef4444"
                : "1px solid #cbd5e1",
        background: "#ffffff",
        color: "#0f172a",
        fontSize: "14px",
        outline: "none"
    });

    const labelStyle = {
        display: "block",
        marginBottom: "7px",
        fontSize: "13px",
        fontWeight: 800,
        color: "#334155"
    };

    return (

        <form onSubmit={handleSubmit}>

            {/* Basic Information */}
            <div style={styles.section}>

                <div style={styles.sectionHeader}>
                    <h3 style={styles.sectionTitle}>
                        Basic Information
                    </h3>

                    <p style={styles.sectionText}>
                        Enter the main details of the product.
                    </p>
                </div>

                <div style={styles.grid}>

                    <div>
                        <label style={labelStyle}>
                            Product Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            placeholder="e.g. Samsung Galaxy S24"
                            value={form.name}
                            onChange={handleChange}
                            style={inputStyle("name")}
                        />

                        {errors.name && (
                            <div style={styles.error}>
                                {errors.name}
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={labelStyle}>
                            SKU
                        </label>

                        <input
                            type="text"
                            name="sku"
                            placeholder="e.g. SAM-S24-001"
                            value={form.sku}
                            onChange={handleChange}
                            style={inputStyle("sku")}
                        />

                        {errors.sku && (
                            <div style={styles.error}>
                                {errors.sku}
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={labelStyle}>
                            Category
                        </label>

                        <input
                            type="text"
                            name="category"
                            placeholder="e.g. Electronics"
                            value={form.category}
                            onChange={handleChange}
                            style={inputStyle("category")}
                        />

                        {errors.category && (
                            <div style={styles.error}>
                                {errors.category}
                            </div>
                        )}
                    </div>

                </div>

            </div>


            {/* Pricing */}
            <div style={styles.section}>

                <div style={styles.sectionHeader}>
                    <h3 style={styles.sectionTitle}>
                        Pricing
                    </h3>

                    <p style={styles.sectionText}>
                        Set your purchase and selling prices.
                    </p>
                </div>

                <div style={styles.grid}>

                    <div>
                        <label style={labelStyle}>
                            Purchase Price
                        </label>

                        <div style={styles.inputWithPrefix}>

                            <span style={styles.prefix}>
                                ₹
                            </span>

                            <input
                                type="number"
                                name="purchasePrice"
                                min="0"
                                step="0.01"
                                placeholder="55000"
                                value={form.purchasePrice}
                                onChange={handleChange}
                                style={styles.moneyInput}
                            />

                        </div>

                        {errors.purchasePrice && (
                            <div style={styles.error}>
                                {errors.purchasePrice}
                            </div>
                        )}
                    </div>

                    <div>
                        <label style={labelStyle}>
                            Selling Price
                        </label>

                        <div style={styles.inputWithPrefix}>

                            <span style={styles.prefix}>
                                ₹
                            </span>

                            <input
                                type="number"
                                name="sellingPrice"
                                min="0"
                                step="0.01"
                                placeholder="65000"
                                value={form.sellingPrice}
                                onChange={handleChange}
                                style={styles.moneyInput}
                            />

                        </div>

                        {errors.sellingPrice && (
                            <div style={styles.error}>
                                {errors.sellingPrice}
                            </div>
                        )}
                    </div>

                </div>

            </div>


            {/* Inventory */}
            <div style={styles.section}>

                <div style={styles.sectionHeader}>
                    <h3 style={styles.sectionTitle}>
                        Inventory
                    </h3>

                    <p style={styles.sectionText}>
                        Set the available opening stock.
                    </p>
                </div>

                <div style={{ maxWidth: "50%" }}>

                    <label style={labelStyle}>
                        Current Stock
                    </label>

                    <input
                        type="number"
                        name="currentStock"
                        min="0"
                        step="1"
                        placeholder="20"
                        value={form.currentStock}
                        onChange={handleChange}
                        style={inputStyle("currentStock")}
                    />

                    {errors.currentStock && (
                        <div style={styles.error}>
                            {errors.currentStock}
                        </div>
                    )}

                </div>

            </div>


            {/* Footer */}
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
                    Save Product
                </button>

            </div>

        </form>
    );
};

const styles = {

    section: {
        padding: "22px 0",
        borderBottom: "1px solid #e2e8f0"
    },

    sectionHeader: {
        marginBottom: "18px"
    },

    sectionTitle: {
        margin: 0,
        color: "#0f172a",
        fontSize: "17px",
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

    inputWithPrefix: {
        display: "flex",
        alignItems: "center",
        border: "1px solid #cbd5e1",
        borderRadius: "10px",
        overflow: "hidden",
        background: "#ffffff"
    },

    prefix: {
        padding: "0 12px",
        color: "#475569",
        fontWeight: 900,
        background: "#f8fafc",
        alignSelf: "stretch",
        display: "flex",
        alignItems: "center",
        borderRight: "1px solid #e2e8f0"
    },

    moneyInput: {
        width: "100%",
        border: "none",
        outline: "none",
        padding: "12px 14px",
        fontSize: "14px",
        color: "#0f172a"
    },

    error: {
        marginTop: "6px",
        color: "#dc2626",
        fontSize: "12px",
        fontWeight: 700
    },

    footer: {
        paddingTop: "24px",
        display: "flex",
        justifyContent: "flex-end",
        gap: "10px"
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

export default ProductForm;