import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import SupplierForm from "../../components/SupplierForm";

import {
    getSupplierById,
    updateSupplier
} from "../../services/supplierService";

const EditSupplier = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [supplier, setSupplier] = useState(null);
    const [loading, setLoading] = useState(true);

    const loadSupplier = async () => {

        try {

            setLoading(true);

            const response =
                await getSupplierById(id);

            setSupplier(
                response?.data || null
            );

        } catch (error) {

            console.error(
                "Load Supplier Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load supplier"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadSupplier();

    }, [id]);

    const handleSubmit = async (data) => {

        try {

            await updateSupplier(id, data);

            toast.success(
                "Supplier Updated Successfully"
            );

            navigate("/suppliers");

        } catch (error) {

            console.error(
                "Update Supplier Error:",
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
                    justifyContent: "center",
                    alignItems: "center",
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
                        marginTop: "15px",
                        color: "#0f172a",
                        fontWeight: 900
                    }}
                >
                    Loading Supplier...
                </h3>
            </div>
        );

    }

    if (!supplier) {

        return (
            <div
                style={{
                    minHeight: "70vh",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "#f8fafc"
                }}
            >

                <div style={{ fontSize: "42px" }}>
                    🚚
                </div>

                <h2
                    style={{
                        color: "#0f172a",
                        fontWeight: 900
                    }}
                >
                    Supplier Not Found
                </h2>

                <button
                    type="button"
                    onClick={() => navigate("/suppliers")}
                    style={{
                        border: "none",
                        background: "#2563eb",
                        color: "#fff",
                        borderRadius: "9px",
                        padding: "11px 16px",
                        fontWeight: 800,
                        cursor: "pointer"
                    }}
                >
                    ← Back to Suppliers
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

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "25px"
                    }}
                >

                    <div>

                        <div
                            style={{
                                color: "#2563eb",
                                fontSize: "11px",
                                fontWeight: 900,
                                letterSpacing: "1.5px"
                            }}
                        >
                            SUPPLIER MANAGEMENT
                        </div>

                        <h1
                            style={{
                                margin: "7px 0 0",
                                color: "#0f172a",
                                fontSize: "32px",
                                fontWeight: 900
                            }}
                        >
                            Edit Supplier
                        </h1>

                        <p
                            style={{
                                margin: "8px 0 0",
                                color: "#64748b"
                            }}
                        >
                            Update supplier information.
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/suppliers")}
                        style={{
                            border: "1px solid #cbd5e1",
                            background: "#fff",
                            color: "#334155",
                            borderRadius: "9px",
                            padding: "10px 15px",
                            fontWeight: 800,
                            cursor: "pointer"
                        }}
                    >
                        ← Back to Suppliers
                    </button>

                </div>

                <div
                    style={{
                        background: "#fff",
                        border: "1px solid #dbe3ef",
                        borderRadius: "18px",
                        padding: "28px",
                        boxShadow:
                            "0 8px 24px rgba(15,23,42,0.05)"
                    }}
                >

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            paddingBottom: "18px",
                            marginBottom: "22px",
                            borderBottom: "1px solid #e2e8f0"
                        }}
                    >

                        <div
                            style={{
                                width: "44px",
                                height: "44px",
                                borderRadius: "50%",
                                background: "#e0f2fe",
                                color: "#0369a1",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: 900
                            }}
                        >
                            {supplier.name
                                ?.charAt(0)
                                ?.toUpperCase() || "S"}
                        </div>

                        <div>

                            <h2
                                style={{
                                    margin: 0,
                                    color: "#0f172a",
                                    fontSize: "18px",
                                    fontWeight: 900
                                }}
                            >
                                {supplier.name}
                            </h2>

                            <p
                                style={{
                                    margin: "4px 0 0",
                                    color: "#64748b",
                                    fontSize: "12px"
                                }}
                            >
                                {supplier.email || "No email"}
                            </p>

                        </div>

                    </div>

                    <SupplierForm
                        initialData={supplier}
                        onSubmit={handleSubmit}
                    />

                </div>

            </div>

        </div>
    );
};

export default EditSupplier;