import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
    getProducts,
    deleteProduct
} from "../../services/productService";

const ProductList = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const loadProducts = async () => {

        try {

            setLoading(true);

            const response = await getProducts();

            setProducts(response.data || []);

        } catch (error) {

            console.error(
                "Products Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load products"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {
        loadProducts();
    }, []);

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await deleteProduct(id);

            toast.success(
                "Product Deleted Successfully"
            );

            loadProducts();

        } catch (error) {

            console.error(
                "Delete Product Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Delete Failed"
            );

        }

    };

    const filteredProducts = products.filter(
        (product) => {

            const query =
                search.toLowerCase().trim();

            if (!query) {
                return true;
            }

            return (
                product.name
                    ?.toLowerCase()
                    .includes(query) ||

                product.sku
                    ?.toLowerCase()
                    .includes(query) ||

                product.category
                    ?.toLowerCase()
                    .includes(query)
            );

        }
    );

    const formatMoney = (value = 0) => {

        return `₹ ${Number(value).toLocaleString("en-IN")}`;

    };

    if (loading) {

        return (
            <div style={styles.loadingPage}>

                <div style={styles.spinner}></div>

                <h3 style={styles.loadingTitle}>
                    Loading Products...
                </h3>

                <p style={styles.loadingText}>
                    Please wait while we fetch your inventory.
                </p>

            </div>
        );

    }

    return (

        <div style={styles.page}>

            {/* =========================
                HEADER
            ========================= */}

            <div style={styles.header}>

                <div>

                    <div style={styles.eyebrow}>
                        INVENTORY MANAGEMENT
                    </div>

                    <h1 style={styles.title}>
                        Products
                    </h1>

                    <p style={styles.subtitle}>
                        Manage products, pricing and inventory.
                    </p>

                </div>

                <Link
                    to="/products/add"
                    style={{
                        textDecoration: "none"
                    }}
                >
                    <button
                        type="button"
                        style={styles.addButton}
                    >
                        + Add Product
                    </button>
                </Link>

            </div>


            {/* =========================
                TOOLBAR
            ========================= */}

            <div style={styles.toolbar}>

                <div style={styles.searchWrapper}>

                    <span style={styles.searchIcon}>
                        ⌕
                    </span>

                    <input
                        type="text"
                        placeholder="Search by product, SKU or category..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        style={styles.searchInput}
                    />

                </div>

                <div style={styles.countBox}>
                    {filteredProducts.length} Products
                </div>

            </div>


            {/* =========================
                TABLE
            ========================= */}

            <div style={styles.tableCard}>

                <div style={styles.tableWrapper}>

                    <table style={styles.table}>

                        <thead>

                            <tr>

                                <th style={styles.th}>
                                    Product
                                </th>

                                <th style={styles.th}>
                                    SKU
                                </th>

                                <th style={styles.th}>
                                    Category
                                </th>

                                <th style={styles.th}>
                                    Purchase Price
                                </th>

                                <th style={styles.th}>
                                    Selling Price
                                </th>

                                <th style={styles.th}>
                                    Stock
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

                            {filteredProducts.length > 0 ? (

                                filteredProducts.map(
                                    (product) => {

                                        const lowStock =
                                            Number(
                                                product.currentStock || 0
                                            ) <=
                                            Number(
                                                product.minimumStock || 5
                                            );

                                        return (

                                            <tr
                                                key={product._id}
                                                style={styles.tr}
                                            >

                                                {/* Product */}
                                                <td style={styles.td}>

                                                    <div style={styles.productCell}>

                                                        <div
                                                            style={
                                                                styles.productIcon
                                                            }
                                                        >
                                                            {product.name
                                                                ?.charAt(0)
                                                                ?.toUpperCase() || "P"}
                                                        </div>

                                                        <div>

                                                            <div
                                                                style={
                                                                    styles.productName
                                                                }
                                                            >
                                                                {
                                                                    product.name
                                                                }
                                                            </div>

                                                            <div
                                                                style={
                                                                    styles.productMeta
                                                                }
                                                            >
                                                                Product
                                                            </div>

                                                        </div>

                                                    </div>

                                                </td>

                                                {/* SKU */}
                                                <td style={styles.td}>

                                                    <span
                                                        style={
                                                            styles.skuBadge
                                                        }
                                                    >
                                                        {product.sku ||
                                                            "N/A"}
                                                    </span>

                                                </td>

                                                {/* Category */}
                                                <td style={styles.td}>

                                                    <span
                                                        style={
                                                            styles.categoryBadge
                                                        }
                                                    >
                                                        {product.category ||
                                                            "General"}
                                                    </span>

                                                </td>

                                                {/* Purchase */}
                                                <td
                                                    style={{
                                                        ...styles.td,
                                                        fontWeight: 800,
                                                        color: "#334155"
                                                    }}
                                                >
                                                    {formatMoney(
                                                        product.purchasePrice
                                                    )}
                                                </td>

                                                {/* Selling */}
                                                <td
                                                    style={{
                                                        ...styles.td,
                                                        fontWeight: 900,
                                                        color: "#0f172a"
                                                    }}
                                                >
                                                    {formatMoney(
                                                        product.sellingPrice
                                                    )}
                                                </td>

                                                {/* Stock */}
                                                <td style={styles.td}>

                                                    <span
                                                        style={{
                                                            ...styles.stockBadge,

                                                            background:
                                                                lowStock
                                                                    ? "#fee2e2"
                                                                    : "#dcfce7",

                                                            color:
                                                                lowStock
                                                                    ? "#b91c1c"
                                                                    : "#166534"
                                                        }}
                                                    >
                                                        {product.currentStock ??
                                                            0}
                                                    </span>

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
                                                            to={`/products/edit/${product._id}`}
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
                                                                    product._id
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

                                        );

                                    }
                                )

                            ) : (

                                <tr>

                                    <td
                                        colSpan="7"
                                        style={styles.emptyState}
                                    >

                                        <div
                                            style={
                                                styles.emptyIcon
                                            }
                                        >
                                            📦
                                        </div>

                                        <div
                                            style={
                                                styles.emptyTitle
                                            }
                                        >
                                            No Products Found
                                        </div>

                                        <div
                                            style={
                                                styles.emptyText
                                            }
                                        >
                                            Try changing your search
                                            or add a new product.
                                        </div>

                                        <Link
                                            to="/products/add"
                                            style={{
                                                textDecoration:
                                                    "none"
                                            }}
                                        >
                                            <button
                                                style={
                                                    styles.emptyButton
                                                }
                                            >
                                                + Add Product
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
        fontSize: "20px",
        fontWeight: 900,
        color: "#0f172a"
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
        borderRadius: "10px",
        background: "#2563eb",
        color: "#ffffff",
        padding: "12px 18px",
        fontWeight: 900,
        cursor: "pointer",
        boxShadow: "0 8px 18px rgba(37,99,235,0.2)"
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
        flex: 1,
        minWidth: "280px",
        maxWidth: "600px",
        position: "relative"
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
        outline: "none",
        fontSize: "14px",
        color: "#0f172a"
    },

    countBox: {
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "10px",
        padding: "11px 15px",
        fontSize: "13px",
        fontWeight: 800,
        color: "#475569"
    },

    tableCard: {
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "18px",
        overflow: "hidden",
        boxShadow: "0 8px 24px rgba(15,23,42,0.05)"
    },

    tableWrapper: {
        width: "100%",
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
        letterSpacing: "0.6px",
        borderBottom: "1px solid #e2e8f0"
    },

    tr: {
        borderBottom: "1px solid #eef2f7"
    },

    td: {
        padding: "16px 18px",
        color: "#334155",
        verticalAlign: "middle"
    },

    productCell: {
        display: "flex",
        alignItems: "center",
        gap: "12px"
    },

    productIcon: {
        width: "40px",
        height: "40px",
        borderRadius: "10px",
        background: "#dbeafe",
        color: "#1d4ed8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 900,
        fontSize: "16px"
    },

    productName: {
        fontWeight: 900,
        color: "#0f172a"
    },

    productMeta: {
        marginTop: "3px",
        fontSize: "11px",
        color: "#94a3b8"
    },

    skuBadge: {
        display: "inline-block",
        background: "#f1f5f9",
        color: "#334155",
        borderRadius: "7px",
        padding: "5px 8px",
        fontSize: "11px",
        fontWeight: 800
    },

    categoryBadge: {
        display: "inline-block",
        background: "#eff6ff",
        color: "#1d4ed8",
        borderRadius: "7px",
        padding: "5px 8px",
        fontSize: "11px",
        fontWeight: 800
    },

    stockBadge: {
        display: "inline-block",
        borderRadius: "999px",
        padding: "5px 10px",
        fontSize: "11px",
        fontWeight: 900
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
        fontSize: "18px",
        fontWeight: 900,
        color: "#0f172a"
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

export default ProductList;