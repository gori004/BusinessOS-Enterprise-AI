import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import SaleForm from "../../components/SaleForm";
import { createSale } from "../../services/salesService";

const AddSale = () => {

    const navigate = useNavigate();

    const handleSubmit = async (data) => {

        try {

            await createSale(data);

            toast.success(
                "Sale Created Successfully"
            );

            navigate("/sales");

        } catch (error) {

            console.error(
                "Create Sale Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Sale Failed"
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
                            SALES MANAGEMENT
                        </div>

                        <h1
                            style={{
                                margin: "7px 0 0",
                                color: "#0f172a",
                                fontSize: "32px",
                                fontWeight: 900
                            }}
                        >
                            Create Sale
                        </h1>

                        <p
                            style={{
                                margin: "8px 0 0",
                                color: "#64748b",
                                fontSize: "14px"
                            }}
                        >
                            Create a new sales invoice for your customer.
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/sales")}
                        style={styles.backButton}
                    >
                        ← Back to Sales
                    </button>

                </div>

                <div style={styles.card}>

                    <SaleForm
                        onSubmit={handleSubmit}
                    />

                </div>

            </div>

        </div>
    );
};

const styles = {

    backButton: {
        border: "1px solid #cbd5e1",
        background: "#ffffff",
        color: "#334155",
        borderRadius: "9px",
        padding: "10px 15px",
        fontWeight: 800,
        cursor: "pointer"
    },

    card: {
        background: "#ffffff",
        border: "1px solid #dbe3ef",
        borderRadius: "18px",
        padding: "28px",
        boxShadow:
            "0 8px 24px rgba(15,23,42,0.05)"
    }

};

export default AddSale;