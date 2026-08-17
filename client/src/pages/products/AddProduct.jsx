import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import ProductForm from "../../components/ProductForm";
import { createProduct } from "../../services/productService";

const AddProduct = () => {

    const navigate = useNavigate();

    const handleSubmit = async (data) => {

        try {

            await createProduct(data);

            toast.success("Product Created Successfully");

            navigate("/products");

        } catch (error) {

            console.error(
                "Create Product Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to create product"
            );

        }

    };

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
                            Add Product
                        </h1>

                        <p
                            style={{
                                margin: "8px 0 0",
                                color: "#64748b",
                                fontSize: "14px"
                            }}
                        >
                            Create a new product for your inventory.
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


                {/* Form Card */}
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

                        <h2
                            style={{
                                margin: 0,
                                fontSize: "19px",
                                fontWeight: 900,
                                color: "#0f172a"
                            }}
                        >
                            Product Information
                        </h2>

                        <p
                            style={{
                                margin: "5px 0 0",
                                color: "#64748b",
                                fontSize: "13px"
                            }}
                        >
                            Enter product details, pricing and stock information.
                        </p>

                    </div>

                    <ProductForm
                        onSubmit={handleSubmit}
                    />

                </div>

            </div>

        </div>
    );
};

export default AddProduct;