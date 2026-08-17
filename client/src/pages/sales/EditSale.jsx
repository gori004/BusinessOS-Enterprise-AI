import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import SaleForm from "../../components/SaleForm";

import {
    getSaleById,
    updateSale
} from "../../services/salesService";

const EditSale = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [sale, setSale] = useState(null);
    const [loading, setLoading] = useState(true);

    const loadSale = async () => {

        try {

            setLoading(true);

            const response =
                await getSaleById(id);

            setSale(
                response?.data || null
            );

        } catch (error) {

            console.error(
                "Load Sale Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load sale"
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadSale();

    }, [id]);

    const handleSubmit = async (data) => {

        try {

            await updateSale(
                id,
                data
            );

            toast.success(
                "Sale Updated Successfully"
            );

            navigate("/sales");

        } catch (error) {

            console.error(
                "Update Sale Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to update sale"
            );

        }

    };

    if (loading) {

        return (
            <div style={styles.loadingPage}>
                <div style={styles.spinner}></div>

                <h3 style={styles.loadingTitle}>
                    Loading Sale...
                </h3>

                <p style={styles.loadingText}>
                    Please wait.
                </p>
            </div>
        );

    }

    if (!sale) {

        return (
            <div style={styles.notFound}>

                <div style={{ fontSize: "42px" }}>
                    💰
                </div>

                <h2 style={{ color: "#0f172a" }}>
                    Sale Not Found
                </h2>

                <button
                    type="button"
                    onClick={() => navigate("/sales")}
                    style={styles.primaryButton}
                >
                    ← Back to Sales
                </button>

            </div>
        );

    }

    return (

        <div style={styles.page}>

            <div style={styles.container}>

                <div style={styles.header}>

                    <div>

                        <div style={styles.eyebrow}>
                            SALES MANAGEMENT
                        </div>

                        <h1 style={styles.title}>
                            Edit Sale
                        </h1>

                        <p style={styles.subtitle}>
                            Update customer, products and pricing.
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
                        initialData={sale}
                        onSubmit={handleSubmit}
                    />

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

    container: {
        maxWidth: "1200px",
        margin: "0 auto"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "25px"
    },

    eyebrow: {
        color: "#2563eb",
        fontSize: "11px",
        fontWeight: 900,
        letterSpacing: "1.5px"
    },

    title: {
        margin: "7px 0 0",
        color: "#0f172a",
        fontSize: "32px",
        fontWeight: 900
    },

    subtitle: {
        margin: "8px 0 0",
        color: "#64748b",
        fontSize: "14px"
    },

    backButton: {
        border: "1px solid #cbd5e1",
        background: "#fff",
        color: "#334155",
        borderRadius: "9px",
        padding: "10px 15px",
        fontWeight: 800,
        cursor: "pointer"
    },

    card: {
        background: "#fff",
        border: "1px solid #dbe3ef",
        borderRadius: "18px",
        padding: "28px",
        boxShadow:
            "0 8px 24px rgba(15,23,42,0.05)"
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
        color: "#0f172a",
        fontWeight: 900
    },

    loadingText: {
        margin: 0,
        color: "#64748b"
    },

    notFound: {
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#f8fafc"
    },

    primaryButton: {
        border: "none",
        background: "#2563eb",
        color: "#fff",
        borderRadius: "9px",
        padding: "11px 16px",
        fontWeight: 800,
        cursor: "pointer"
    }

};

export default EditSale;