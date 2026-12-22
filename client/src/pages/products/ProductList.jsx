import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Package,
    Pencil,
    Plus,
    Search,
    Trash2,
    X
} from "lucide-react";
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
            <div className="products-page products-page--loading" style={styles.loadingPage}>

                <style>{responsiveStyles}</style>

                <div className="products-page__spinner" style={styles.spinner} aria-hidden="true"></div>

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

        <div className="products-page" style={styles.page}>

            <style>{responsiveStyles}</style>

            {/* =========================
                HEADER
            ========================= */}

            <div className="products-page__header" style={styles.header}>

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
                    className="products-page__primary-action"
                >
                    <Plus size={17} strokeWidth={2.2} aria-hidden="true" />
                    <span>Add Product</span>
                </Link>

            </div>


            {/* =========================
                TOOLBAR
            ========================= */}

            <div className="products-page__toolbar" style={styles.toolbar}>

                <div className="products-page__search" style={styles.searchWrapper}>

                    <Search
                        size={18}
                        aria-hidden="true"
                        className="products-page__search-icon"
                    />

                    <input
                        type="text"
                        placeholder="Search by product, SKU or category..."
                        aria-label="Search products by name, SKU or category"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        className="products-page__search-input"
                        style={styles.searchInput}
                    />

                    {search && (
                        <button
                            type="button"
                            className="products-page__clear-search"
                            onClick={() => setSearch("")}
                            aria-label="Clear product search"
                            title="Clear search"
                        >
                            <X size={16} aria-hidden="true" />
                        </button>
                    )}

                </div>

                <div className="products-page__count" style={styles.countBox} aria-live="polite">
                    <Package size={16} aria-hidden="true" />
                    <span>
                        <strong>{filteredProducts.length}</strong>
                        {filteredProducts.length === 1 ? " product" : " products"}
                    </span>
                </div>

            </div>


            {/* =========================
                TABLE
            ========================= */}

            <div className="products-page__table-card" style={styles.tableCard}>

                <div style={styles.tableWrapper}>

                    <table className="products-table" style={styles.table}>

                        <caption className="products-page__sr-only">
                            Product inventory, pricing, stock and available actions
                        </caption>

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
                                                className="products-row"
                                                style={styles.tr}
                                            >

                                                {/* Product */}
                                                <td className="products-table__product" style={styles.td}>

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
                                                <td data-label="SKU" style={styles.td}>

                                                    <span
                                                        className="products-table__sku"
                                                        style={styles.skuBadge}
                                                    >
                                                        {product.sku ||
                                                            "N/A"}
                                                    </span>

                                                </td>

                                                {/* Category */}
                                                <td data-label="Category" style={styles.td}>

                                                    <span
                                                        className="products-table__category"
                                                        style={styles.categoryBadge}
                                                    >
                                                        {product.category ||
                                                            "General"}
                                                    </span>

                                                </td>

                                                {/* Purchase */}
                                                <td
                                                    data-label="Purchase Price"
                                                    style={{
                                                        ...styles.td,
                                                        fontWeight: 650,
                                                        color: "#526581"
                                                    }}
                                                >
                                                    {formatMoney(
                                                        product.purchasePrice
                                                    )}
                                                </td>

                                                {/* Selling */}
                                                <td
                                                    data-label="Selling Price"
                                                    style={{
                                                        ...styles.td,
                                                        fontWeight: 700,
                                                        color: "#172b4d"
                                                    }}
                                                >
                                                    {formatMoney(
                                                        product.sellingPrice
                                                    )}
                                                </td>

                                                {/* Stock */}
                                                <td data-label="Stock" style={styles.td}>

                                                    <span
                                                        className="products-table__stock"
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
                                                    data-label="Actions"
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
                                                            className="products-page__row-action products-page__row-action--edit"
                                                            aria-label={`Edit ${product.name || "product"}`}
                                                        >
                                                            <Pencil size={14} aria-hidden="true" />
                                                            <span>Edit</span>
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            className="products-page__row-action products-page__row-action--delete"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    product._id
                                                                )
                                                            }
                                                            aria-label={`Delete ${product.name || "product"}`}
                                                        >
                                                            <Trash2 size={14} aria-hidden="true" />
                                                            <span>Delete</span>
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        );

                                    }
                                )

                            ) : (

                                    <tr className="products-empty-row">

                                    <td
                                        colSpan="7"
                                        className="products-page__empty-state"
                                        style={styles.emptyState}
                                    >

                                        <div className="products-page__empty-icon" style={styles.emptyIcon}>
                                            <Package size={26} aria-hidden="true" />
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
                                            className="products-page__empty-action"
                                        >
                                            <Plus size={16} aria-hidden="true" />
                                            <span>Add Product</span>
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

const responsiveStyles = `
    .products-page,
    .products-page * {
        box-sizing: border-box;
    }

    .products-page {
        color: #172b4d;
        background: #f3f6fa;
        font-family: "Segoe UI", Arial, sans-serif;
    }

    .products-page__primary-action,
    .products-page__empty-action {
        display: inline-flex;
        min-height: 40px;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 0 15px;
        border: 1px solid #1769aa;
        border-radius: 6px;
        color: #ffffff;
        background: #1769aa;
        box-shadow: 0 2px 5px rgba(23, 105, 170, 0.15);
        font-size: 13px;
        font-weight: 650;
        text-decoration: none;
        transition: background-color 140ms ease, box-shadow 140ms ease;
        white-space: nowrap;
    }

    .products-page__primary-action:hover,
    .products-page__empty-action:hover {
        background: #125687;
        box-shadow: 0 3px 8px rgba(23, 105, 170, 0.2);
    }

    .products-page__search-input:focus {
        border-color: #4c9de0 !important;
        box-shadow: 0 0 0 3px rgba(76, 157, 224, 0.15);
    }

    .products-page__search-icon {
        position: absolute;
        top: 50%;
        left: 13px;
        transform: translateY(-50%);
        color: #788ba2;
        pointer-events: none;
    }

    .products-page__clear-search,
    .products-page__row-action {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
        text-decoration: none;
    }

    .products-page__clear-search {
        position: absolute;
        top: 50%;
        right: 10px;
        width: 30px;
        height: 30px;
        transform: translateY(-50%);
        border: 0;
        border-radius: 5px;
        color: #607089;
        background: transparent;
    }

    .products-page__clear-search:hover {
        color: #172b4d;
        background: #edf2f7;
    }

    .products-page__row-action {
        min-height: 32px;
        padding: 0 9px;
        border: 1px solid #dce3ec;
        border-radius: 5px;
        background: #ffffff;
        font-size: 12px;
        font-weight: 600;
    }

    .products-page__row-action--edit {
        color: #1769aa;
    }

    .products-page__row-action--edit:hover {
        border-color: #b8d3e8;
        background: #f2f8fc;
    }

    .products-page__row-action--delete {
        color: #a83232;
    }

    .products-page__row-action--delete:hover {
        border-color: #e8c2c2;
        background: #fff7f7;
    }

    .products-page__table-card {
        box-shadow: 0 2px 8px rgba(23, 43, 77, 0.045);
    }

    .products-row {
        transition: background-color 120ms ease;
    }

    .products-row:hover {
        background: #f8fbfe;
    }

    .products-table__sku {
        font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
    }

    .products-table__category {
        border: 1px solid #d8e8f5;
    }

    .products-table__stock {
        min-width: 38px;
        text-align: center;
    }

    .products-page__empty-icon {
        display: inline-grid;
        width: 48px;
        height: 48px;
        place-items: center;
        border-radius: 50%;
        color: #1769aa;
        background: #eaf3fa;
    }

    .products-page__sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        clip-path: inset(50%);
    }

    .products-page__spinner {
        animation: products-spin 0.9s linear infinite;
    }

    @keyframes products-spin {
        to { transform: rotate(360deg); }
    }

    @media (max-width: 900px) {
        .products-page__table-card {
            border-radius: 7px !important;
        }
    }

    @media (max-width: 640px) {
        .products-page {
            padding: 22px 16px !important;
        }

        .products-page__header {
            align-items: flex-start !important;
            flex-direction: column;
            gap: 16px !important;
            margin-bottom: 22px !important;
        }

        .products-page__primary-action {
            width: 100%;
        }

        .products-page__toolbar {
            align-items: stretch !important;
            flex-direction: column;
            gap: 10px !important;
        }

        .products-page__search {
            max-width: none !important;
            min-width: 0 !important;
            width: 100%;
        }

        .products-page__count {
            justify-content: flex-start;
            min-height: 38px;
        }

        .products-table {
            min-width: 0 !important;
        }

        .products-table thead {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            clip-path: inset(50%);
            white-space: nowrap;
        }

        .products-table tbody tr.products-row {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            gap: 0 14px;
            padding: 14px 16px;
            border-bottom: 1px solid #edf1f6;
        }

        .products-table tbody tr.products-row td {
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

        .products-table tbody tr.products-row td.products-table__product {
            grid-column: 1 / -1;
            justify-content: flex-start;
            padding-top: 0 !important;
            text-align: left;
        }

        .products-table tbody tr.products-row td[data-label]::before {
            flex: 0 0 auto;
            color: #718198;
            content: attr(data-label);
            font-size: 10px;
            font-weight: 650;
            text-align: left;
        }

        .products-table tbody tr.products-row td[data-label="Actions"] {
            grid-column: 1 / -1;
            justify-content: flex-end;
            padding-bottom: 0 !important;
        }

        .products-table tbody tr.products-empty-row,
        .products-table tbody tr.products-empty-row td {
            display: block;
            width: 100%;
        }

        .products-page__empty-state {
            padding: 42px 18px !important;
        }
    }

    @media (max-width: 380px) {
        .products-table tbody tr.products-row {
            grid-template-columns: minmax(0, 1fr);
        }

        .products-table tbody tr.products-row td[data-label="Actions"] {
            grid-column: 1;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .products-page *,
        .products-page *::before,
        .products-page *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
        }
    }
`;

const styles = {

    page: {
        minHeight: "100%",
        background: "#f3f6fa",
        padding: "28px 32px"
    },

    loadingPage: {
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#f3f6fa"
    },

    spinner: {
        width: "36px",
        height: "36px",
        borderRadius: "50%",
        border: "4px solid #dce8f3",
        borderTopColor: "#1769aa"
    },

    loadingTitle: {
        marginTop: "15px",
        marginBottom: "5px",
        fontSize: "18px",
        fontWeight: 750,
        color: "#172b4d"
    },

    loadingText: {
        margin: 0,
        color: "#607089"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "20px",
        marginBottom: "24px"
    },

    eyebrow: {
        fontSize: "10px",
        fontWeight: 750,
        letterSpacing: "0.08em",
        color: "#1769aa",
        marginBottom: "6px"
    },

    title: {
        margin: 0,
        color: "#172b4d",
        fontSize: "30px",
        lineHeight: 1.2,
        fontWeight: 750
    },

    subtitle: {
        margin: "7px 0 0",
        color: "#607089",
        fontSize: "13px"
    },

    toolbar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "14px",
        marginBottom: "14px",
        flexWrap: "wrap"
    },

    searchWrapper: {
        flex: 1,
        minWidth: "280px",
        maxWidth: "560px",
        position: "relative"
    },

    searchInput: {
        width: "100%",
        boxSizing: "border-box",
        padding: "10px 42px 10px 40px",
        border: "1px solid #dce3ec",
        borderRadius: "6px",
        background: "#ffffff",
        outline: "none",
        fontSize: "13px",
        lineHeight: 1.5,
        color: "#172b4d"
    },

    countBox: {
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        minHeight: "40px",
        padding: "0 12px",
        border: "1px solid #dce3ec",
        borderRadius: "6px",
        color: "#526581",
        background: "#ffffff",
        fontSize: "12px",
        fontWeight: 550
    },

    tableCard: {
        background: "#ffffff",
        border: "1px solid #dce3ec",
        borderRadius: "8px",
        overflow: "hidden"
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
        padding: "12px 14px",
        textAlign: "left",
        background: "#f7f9fc",
        color: "#63748a",
        fontSize: "10px",
        fontWeight: 750,
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        borderBottom: "1px solid #e4eaf1"
    },

    tr: {
        borderBottom: "1px solid #edf1f6"
    },

    td: {
        padding: "14px 14px",
        color: "#526581",
        verticalAlign: "middle"
    },

    productCell: {
        display: "flex",
        alignItems: "center",
        gap: "11px"
    },

    productIcon: {
        width: "38px",
        height: "38px",
        borderRadius: "8px",
        background: "#eaf3fa",
        color: "#1769aa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 750,
        fontSize: "15px",
        flexShrink: 0
    },

    productName: {
        fontWeight: 650,
        color: "#172b4d"
    },

    productMeta: {
        marginTop: "2px",
        fontSize: "11px",
        color: "#8493a7"
    },

    skuBadge: {
        display: "inline-block",
        background: "#f4f7fa",
        color: "#465a73",
        border: "1px solid #e4eaf1",
        borderRadius: "4px",
        padding: "4px 7px",
        fontSize: "11px",
        fontWeight: 600
    },

    categoryBadge: {
        display: "inline-block",
        background: "#f2f8fc",
        color: "#1769aa",
        borderRadius: "4px",
        padding: "4px 8px",
        fontSize: "11px",
        fontWeight: 650
    },

    stockBadge: {
        display: "inline-block",
        minWidth: "38px",
        borderRadius: "4px",
        padding: "4px 8px",
        fontSize: "11px",
        fontWeight: 700
    },

    actionGroup: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "6px"
    },

    emptyState: {
        padding: "54px 20px",
        textAlign: "center",
        color: "#607089"
    },

    emptyIcon: {
        margin: "0 auto 12px"
    },

    emptyTitle: {
        fontSize: "17px",
        fontWeight: 700,
        color: "#172b4d"
    },

    emptyText: {
        marginTop: "6px",
        fontSize: "13px"
    }

};

export default ProductList;