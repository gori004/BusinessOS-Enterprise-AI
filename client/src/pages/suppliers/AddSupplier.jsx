import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import SupplierForm from "../../components/SupplierForm";
import { createSupplier } from "../../services/supplierService";

const AddSupplier = () => {

    const navigate = useNavigate();

    const handleSubmit = async (data) => {

        try {

            await createSupplier(data);

            toast.success(
                "Supplier Created Successfully"
            );

            navigate("/suppliers");

        } catch (error) {

            console.error(
                "Create Supplier Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to create supplier"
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
                            Add Supplier
                        </h1>

                        <p
                            style={{
                                margin: "8px 0 0",
                                color: "#64748b"
                            }}
                        >
                            Create a new supplier profile.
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
                            marginBottom: "22px",
                            paddingBottom: "18px",
                            borderBottom: "1px solid #e2e8f0"
                        }}
                    >

                        <h2
                            style={{
                                margin: 0,
                                color: "#0f172a",
                                fontSize: "19px",
                                fontWeight: 900
                            }}
                        >
                            Supplier Information
                        </h2>

                        <p
                            style={{
                                margin: "5px 0 0",
                                color: "#64748b",
                                fontSize: "13px"
                            }}
                        >
                            Enter supplier contact and address details.
                        </p>

                    </div>

                    <SupplierForm
                        onSubmit={handleSubmit}
                    />

                </div>

            </div>

        </div>
    );
};

export default AddSupplier;