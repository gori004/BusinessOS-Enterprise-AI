import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import CustomerForm from "../../components/CustomerForm";
import { createCustomer } from "../../services/customerService";

const AddCustomer = () => {

    const navigate = useNavigate();

    const handleSubmit = async (data) => {

        try {

            await createCustomer(data);

            toast.success(
                "Customer Created Successfully"
            );

            navigate("/customers");

        } catch (error) {

            console.error(
                "Create Customer Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to create customer"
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
                            CUSTOMER MANAGEMENT
                        </div>

                        <h1
                            style={{
                                margin: "7px 0 0",
                                color: "#0f172a",
                                fontSize: "32px",
                                fontWeight: 900
                            }}
                        >
                            Add Customer
                        </h1>

                        <p
                            style={{
                                margin: "8px 0 0",
                                color: "#64748b"
                            }}
                        >
                            Create a new customer profile.
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/customers")}
                        style={{
                            border: "1px solid #cbd5e1",
                            background: "#ffffff",
                            color: "#334155",
                            borderRadius: "9px",
                            padding: "10px 15px",
                            fontWeight: 800,
                            cursor: "pointer"
                        }}
                    >
                        ← Back to Customers
                    </button>

                </div>

                <div
                    style={{
                        background: "#ffffff",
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
                            Customer Information
                        </h2>

                        <p
                            style={{
                                margin: "5px 0 0",
                                color: "#64748b",
                                fontSize: "13px"
                            }}
                        >
                            Enter customer contact and account details.
                        </p>

                    </div>

                    <CustomerForm
                        onSubmit={handleSubmit}
                    />

                </div>

            </div>

        </div>
    );
};

export default AddCustomer;