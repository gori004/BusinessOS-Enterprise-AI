import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import PurchaseItemTable from "./PurchaseItemTable";

import { getSuppliers } from "../services/supplierService";
import { getProducts } from "../services/productService";

const PurchaseForm = ({ onSubmit }) => {

    const [supplier, setSupplier] = useState("");
    const [suppliers, setSuppliers] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [items, setItems] = useState([
        {
            product: "",
            quantity: 1,
            purchasePrice: 0
        }
    ]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {

        try {

            setLoading(true);

            const [
                supplierResponse,
                productResponse
            ] = await Promise.all([
                getSuppliers(),
                getProducts()
            ]);

            setSuppliers(
                Array.isArray(supplierResponse?.data)
                    ? supplierResponse.data
                    : []
            );

            setProducts(
                Array.isArray(productResponse?.data)
                    ? productResponse.data
                    : []
            );

        } catch (error) {

            console.error(
                "Purchase Form Load Error:",
                error
            );

            toast.error(
                "Failed to load suppliers/products"
            );

        } finally {

            setLoading(false);

        }

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!supplier) {

            toast.error(
                "Please select a supplier"
            );

            return;
        }

        const validItems = items.filter(
            (item) =>
                item.product &&
                Number(item.quantity) > 0 &&
                Number(item.purchasePrice) >= 0
        );

        if (validItems.length === 0) {

            toast.error(
                "Please select at least one product"
            );

            return;
        }

        const totalAmount = validItems.reduce(
            (sum, item) =>
                sum +
                Number(item.quantity) *
                Number(item.purchasePrice),
            0
        );

        const payload = {

            supplier,

            items: validItems.map(
                (item) => ({
                    product: item.product,
                    quantity: Number(item.quantity),
                    purchasePrice:
                        Number(item.purchasePrice)
                })
            ),

            totalAmount,

            paymentStatus: "Pending"

        };

        onSubmit(payload);

    };

    const totalAmount = items.reduce(
        (sum, item) =>
            sum +
            Number(item.quantity || 0) *
            Number(item.purchasePrice || 0),
        0
    );

    if (loading) {

        return (
            <div style={styles.loadingPage}>

                <div style={styles.spinner}></div>

                <h3 style={styles.loadingTitle}>
                    Loading Purchase Form...
                </h3>

                <p style={styles.loadingText}>
                    Fetching suppliers and products.
                </p>

            </div>
        );

    }

    return (

        <form onSubmit={handleSubmit}>

            {/* Supplier */}
            <section style={styles.section}>

                <div style={styles.sectionHeader}>

                    <div>
                        <h2 style={styles.sectionTitle}>
                            Supplier
                        </h2>

                        <p style={styles.sectionText}>
                            Select the supplier for this purchase.
                        </p>
                    </div>

                </div>

                <div style={styles.field}>

                    <label style={styles.label}>
                        Supplier
                    </label>

                    <select
                        value={supplier}
                        onChange={(e) =>
                            setSupplier(e.target.value)
                        }
                        style={styles.select}
                    >

                        <option value="">
                            Select Supplier
                        </option>

                        {suppliers.map(
                            (item) => (
                                <option
                                    key={item._id}
                                    value={item._id}
                                >
                                    {item.name}
                                </option>
                            )
                        )}

                    </select>

                </div>

            </section>

            {/* Items */}
            <section style={styles.section}>

                <div style={styles.sectionHeader}>

                    <div>

                        <h2 style={styles.sectionTitle}>
                            Purchase Items
                        </h2>

                        <p style={styles.sectionText}>
                            Add products and purchase quantities.
                        </p>

                    </div>

                </div>

                <div style={styles.itemCard}>

                    <PurchaseItemTable
                        items={items}
                        setItems={setItems}
                        products={products}
                    />

                </div>

            </section>

            {/* Summary */}
            <section style={styles.summarySection}>

                <div>

                    <div style={styles.summaryLabel}>
                        TOTAL PURCHASE AMOUNT
                    </div>

                    <div style={styles.totalAmount}>
                        ₹{" "}
                        {Number(
                            totalAmount
                        ).toLocaleString("en-IN")}
                    </div>

                    <div style={styles.summaryHint}>
                        Payment Status: Pending
                    </div>

                </div>

            </section>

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
                    Save Purchase
                </button>

            </div>

        </form>
    );

};

const styles = {

    section: {
        padding: "6px 0 28px"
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

    field: {
        maxWidth: "500px"
    },

    label: {
        display: "block",
        marginBottom: "7px",
        color: "#334155",
        fontSize: "13px",
        fontWeight: 800
    },

    select: {
        width: "100%",
        boxSizing: "border-box",
        padding: "12px 14px",
        borderRadius: "10px",
        border: "1px solid #cbd5e1",
        background: "#fff",
        color: "#0f172a",
        fontSize: "14px",
        outline: "none"
    },

    itemCard: {
        border: "1px solid #e2e8f0",
        borderRadius: "14px",
        padding: "12px",
        background: "#f8fafc",
        overflowX: "auto"
    },

    summarySection: {
        marginTop: "10px",
        borderRadius: "16px",
        background: "#0f172a",
        color: "#fff",
        padding: "22px",
        display: "flex",
        justifyContent: "flex-end"
    },

    summaryLabel: {
        color: "#94a3b8",
        fontSize: "11px",
        fontWeight: 900,
        letterSpacing: "1px"
    },

    totalAmount: {
        marginTop: "6px",
        fontSize: "30px",
        fontWeight: 950,
        color: "#fff"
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
        background: "#fff",
        color: "#334155",
        borderRadius: "9px",
        padding: "11px 17px",
        fontWeight: 800,
        cursor: "pointer"
    },

    submitButton: {
        border: "none",
        background: "#2563eb",
        color: "#fff",
        borderRadius: "9px",
        padding: "11px 18px",
        fontWeight: 900,
        cursor: "pointer"
    },

    loadingPage: {
        minHeight: "300px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center"
    },

    spinner: {
        width: "34px",
        height: "34px",
        borderRadius: "50%",
        border: "4px solid #dbeafe",
        borderTopColor: "#2563eb"
    },

    loadingTitle: {
        marginTop: "14px",
        color: "#0f172a",
        fontWeight: 900
    },

    loadingText: {
        color: "#64748b"
    }

};

export default PurchaseForm;