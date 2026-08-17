import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import ProductForm from "../../components/ProductForm";

import {
    getProductById,
    updateProduct
} from "../../services/productService";

const EditProduct = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    const loadProduct = async () => {

        try {

            setLoading(true);

            const response = await getProductById(id);

            setProduct(response?.data || null);

        } catch (error) {

            console.error(
                "Load Product Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load product"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadProduct();

    }, [id]);

    const handleSubmit = async (data) => {

        try {

            await updateProduct(id, data);

            toast.success(
                "Product Updated Successfully"
            );

            navigate("/products");

        } catch (error) {

            console.error(
                "Update Product Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Update Failed"
            );

        }

    };

    if (loading) {

        return (
            <div
                style={{
                    minHeight: "70vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#f8fafc"
                }}
            >

                <div
                    style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        border: "4px solid #dbeafe",
                        borderTopColor: "#2563eb"
                    }}
                />

                <h3
                    style={{
                        marginTop: "14px",
                        marginBottom: "4px",
                        color: "#0f172a",
                        fontWeight: 900
                    }}
                >
                    Loading Product...
                </h3>

                <p
                    style={{
                        margin: 0,
                        color: "#64748b"
                    }}
                >
                    Please wait.
                </p>

            </div>
        );

    }

    if (!product) {

        return (
            <div
                style={{
                    minHeight: "70vh",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "#f8fafc",
                    padding: "30px"
                }}
            >

                <div
                    style={{
                        fontSize: "42px"
                    }}
                >
                    📦
                </div>

                <h2
                    style={{
                        color: "#0f172a",
                        marginBottom: "7px"
                    }}
                >
                    Product Not Found
                </h2>

                <p
                    style={{
                        color: "#64748b"
                    }}
                >
                    The requested product could not be loaded.
                </p>

                <button
                    type="button"
                    onClick={() => navigate("/products")}
                    style={{
                        marginTop: "14px",
                        border: "none",
                        background: "#2563eb",
                        color: "#fff",
                        borderRadius: "9px",
                        padding: "11px 16px",
                        fontWeight: 800,
                        cursor: "pointer"
                    }}
                >
                    ← Back to Products
                </button>

            </div>
        );

    }

    return (

        <div
            style={{
                minHeight: "100vh",
                background: "#f8fafc",
                padding: "32px"
            }}
        >

            <div
                style={{
                    maxWidth: "1100px",
                    margin: "0 auto"
                }}
            >

                {/* Header */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "20px",
                        marginBottom: "25px"
                    }}
                >

                    <div>

                        <div
                            style={{
                                color: "#2563eb",
                                fontSize: "11px",
                                fontWeight: 900,
                                letterSpacing: "1.5px",
                                marginBottom: "7px"
                            }}
                        >
                            INVENTORY MANAGEMENT
                        </div>

                        <h1
                            style={{
                                margin: 0,
                                fontSize: "32px",
                                fontWeight: 900,
                                color: "#0f172a"
                            }}
                        >
                            Edit Product
                        </h1>

                        <p
                            style={{
                                margin: "8px 0 0",
                                color: "#64748b",
                                fontSize: "14px"
                            }}
                        >
                            Update product details, pricing and stock.
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/products")}
                        style={{
                            border: "1px solid #cbd5e1",
                            background: "#ffffff",
                            color: "#334155",
                            padding: "10px 15px",
                            borderRadius: "9px",
                            fontWeight: 800,
                            cursor: "pointer"
                        }}
                    >
                        ← Back to Products
                    </button>

                </div>


                {/* Product Form Card */}
                <div
                    style={{
                        background: "#ffffff",
                        border: "1px solid #dbe3ef",
                        borderRadius: "18px",
                        boxShadow:
                            "0 8px 24px rgba(15,23,42,0.05)",
                        padding: "28px"
                    }}
                >

                    <div
                        style={{
                            marginBottom: "22px",
                            paddingBottom: "18px",
                            borderBottom: "1px solid #e2e8f0"
                        }}
                    >

                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "12px"
                            }}
                        >

                            <div
                                style={{
                                    width: "42px",
                                    height: "42px",
                                    borderRadius: "11px",
                                    background: "#dbeafe",
                                    color: "#1d4ed8",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontWeight: 900,
                                    fontSize: "17px"
                                }}
                            >
                                {product.name
                                    ?.charAt(0)
                                    ?.toUpperCase() || "P"}
                            </div>

                            <div>

                                <h2
                                    style={{
                                        margin: 0,
                                        fontSize: "18px",
                                        color: "#0f172a",
                                        fontWeight: 900
                                    }}
                                >
                                    {product.name}
                                </h2>

                                <p
                                    style={{
                                        margin: "4px 0 0",
                                        color: "#64748b",
                                        fontSize: "12px"
                                    }}
                                >
                                    SKU: {product.sku || "N/A"}
                                </p>

                            </div>

                        </div>

                    </div>

                    <ProductForm
                        initialData={product}
                        onSubmit={handleSubmit}
                    />

                </div>

            </div>

        </div>
    );
};

export default EditProduct;