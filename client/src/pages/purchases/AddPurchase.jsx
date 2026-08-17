import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import PurchaseForm from "../../components/PurchaseForm";

import {
    createPurchase
} from "../../services/purchaseService";

const AddPurchase = () => {

    const navigate = useNavigate();

    const handleSubmit = async (data) => {

        try {

            await createPurchase(data);

            toast.success(
                "Purchase Created Successfully"
            );

            navigate("/purchases");

        } catch (error) {

            console.error(
                "Create Purchase Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to create purchase"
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
                    maxWidth: "1200px",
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
                            PROCUREMENT MANAGEMENT
                        </div>

                        <h1
                            style={{
                                margin: "7px 0 0",
                                color: "#0f172a",
                                fontSize: "32px",
                                fontWeight: 900
                            }}
                        >
                            Add Purchase
                        </h1>

                        <p
                            style={{
                                margin: "8px 0 0",
                                color: "#64748b",
                                fontSize: "14px"
                            }}
                        >
                            Create a new supplier purchase.
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/purchases")}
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
                        ← Back to Purchases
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

                    <PurchaseForm
                        onSubmit={handleSubmit}
                    />

                </div>

            </div>
        </div>
    );
};

export default AddPurchase;