import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import SaleItemTable from "./SaleItemTable";

import { getCustomers } from "../services/customerService";
import { getProducts } from "../services/productService";

const SaleForm = ({
    onSubmit,
    initialData = null
}) => {

    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);

    const [customer, setCustomer] = useState(
        initialData?.customer?._id ||
        initialData?.customer ||
        ""
    );

    const [items, setItems] = useState(
        initialData?.items?.map(
            (item) => ({
                product:
                    item.product?._id ||
                    item.product ||
                    "",

                quantity:
                    item.quantity ?? 1,

                sellingPrice:
                    item.sellingPrice ?? 0
            })
        ) || [
            {
                product: "",
                quantity: 1,
                sellingPrice: 0
            }
        ]
    );

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            setLoading(true);

            const [
                customerResponse,
                productResponse
            ] = await Promise.all([
                getCustomers(),
                getProducts()
            ]);

            setCustomers(
                Array.isArray(
                    customerResponse?.data
                )
                    ? customerResponse.data
                    : []
            );

            setProducts(
                Array.isArray(
                    productResponse?.data
                )
                    ? productResponse.data
                    : []
            );

        } catch (error) {

            console.error(
                "Sale Form Load Error:",
                error
            );

            toast.error(
                "Failed to load customers/products"
            );

        } finally {

            setLoading(false);

        }

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!customer) {

            toast.error(
                "Please select a customer"
            );

            return;
        }

        const invalidItem =
            items.some(
                (item) =>
                    !item.product ||
                    Number(item.quantity) <= 0 ||
                    Number(item.sellingPrice) < 0
            );

        if (invalidItem) {

            toast.error(
                "Please select product and enter valid quantity"
            );

            return;
        }

        const totalAmount =
            items.reduce(
                (sum, item) =>
                    sum +
                    Number(
                        item.quantity || 0
                    ) *
                    Number(
                        item.sellingPrice || 0
                    ),
                0
            );

        onSubmit({

            customer,

            items: items.map(
                (item) => ({
                    product: item.product,
                    quantity:
                        Number(item.quantity),
                    sellingPrice:
                        Number(item.sellingPrice)
                })
            ),

            totalAmount,

            paymentStatus:
                initialData?.paymentStatus ||
                "Pending"

        });

    };

    const totalAmount =
        items.reduce(
            (sum, item) =>
                sum +
                Number(item.quantity || 0) *
                Number(item.sellingPrice || 0),
            0
        );

    if (loading) {

        return (
            <div style={styles.loadingPage}>

                <div style={styles.spinner}></div>

                <h3 style={styles.loadingTitle}>
                    Loading Sale Form...
                </h3>

                <p style={styles.loadingText}>
                    Fetching customers and products.
                </p>

            </div>
        );

    }

    return (

        <form onSubmit={handleSubmit}>

            {/* CUSTOMER */}

            <section style={styles.section}>

                <div style={styles.sectionHeader}>

                    <h2 style={styles.sectionTitle}>
                        Customer
                    </h2>

                    <p style={styles.sectionText}>
                        Select the customer for this sale.
                    </p>

                </div>

                <div style={styles.field}>

                    <label style={styles.label}>
                        Customer
                    </label>

                    <select
                        value={customer}
                        onChange={(e) =>
                            setCustomer(
                                e.target.value
                            )
                        }
                        style={styles.select}
                    >

                        <option value="">
                            Select Customer
                        </option>

                        {customers.map(
                            (customerItem) => (

                                <option
                                    key={
                                        customerItem._id
                                    }
                                    value={
                                        customerItem._id
                                    }
                                >
                                    {
                                        customerItem.name
                                    }
                                </option>

                            )
                        )}

                    </select>

                </div>

            </section>


            {/* ITEMS */}

            <section style={styles.section}>

                <div style={styles.sectionHeader}>

                    <h2 style={styles.sectionTitle}>
                        Sale Items
                    </h2>

                    <p style={styles.sectionText}>
                        Add products, quantities and selling prices.
                    </p>

                </div>

                <div style={styles.itemCard}>

                    <SaleItemTable
                        items={items}
                        setItems={setItems}
                        products={products}
                    />

                </div>

            </section>


            {/* TOTAL */}

            <section style={styles.summarySection}>

                <div>

                    <div style={styles.summaryLabel}>
                        TOTAL SALE AMOUNT
                    </div>

                    <div style={styles.totalAmount}>
                        ₹{" "}
                        {Number(
                            totalAmount
                        ).toLocaleString("en-IN")}
                    </div>

                    <div style={styles.summaryHint}>
                        Payment Status:{" "}
                        {initialData?.paymentStatus ||
                            "Pending"}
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
                    {initialData
                        ? "Update Sale"
                        : "Save Sale"}
                </button>

            </div>

        </form>
    );
};

const styles = {

    section: {
        paddingBottom: "28px"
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
        marginTop: "5px",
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

export default SaleForm;