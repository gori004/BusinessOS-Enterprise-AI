import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { getSaleById } from "../../services/salesService";

const SaleInvoice = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [sale, setSale] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadSale();

    }, [id]);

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
                "Invoice Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load invoice"
            );

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (
            <div style={styles.loadingPage}>

                <h3 style={styles.loadingTitle}>
                    Loading Invoice...
                </h3>

            </div>
        );

    }

    if (!sale) {

        return (
            <div style={styles.loadingPage}>

                <div style={{ fontSize: "42px" }}>
                    🧾
                </div>

                <h2 style={{ color: "#0f172a" }}>
                    Invoice Not Found
                </h2>

                <button
                    onClick={() => navigate("/sales")}
                    style={styles.primaryButton}
                >
                    ← Back to Sales
                </button>

            </div>
        );

    }

    const invoiceDate =
        sale.createdAt
            ? new Date(
                sale.createdAt
            ).toLocaleDateString("en-IN")
            : "-";

    const money = (value = 0) =>
        `₹ ${Number(value).toLocaleString("en-IN", {
            minimumFractionDigits: 2
        })}`;

    return (

        <div style={styles.page}>

            <div
                className="no-print"
                style={styles.actions}
            >

                <button
                    type="button"
                    onClick={() =>
                        navigate("/sales")
                    }
                    style={styles.backButton}
                >
                    ← Back
                </button>

                <button
                    type="button"
                    onClick={() =>
                        window.print()
                    }
                    style={styles.printButton}
                >
                    🖨 Print Invoice
                </button>

            </div>

            <div
                id="invoice"
                style={styles.invoice}
            >

                {/* HEADER */}

                <div style={styles.invoiceHeader}>

                    <div>

                        <h1 style={styles.brand}>
                            Business
                            <span style={{ color: "#2563eb" }}>
                                OS
                            </span>
                        </h1>

                        <p style={styles.brandSub}>
                            Enterprise Business Management
                        </p>

                    </div>

                    <div
                        style={{
                            textAlign: "right"
                        }}
                    >

                        <div style={styles.invoiceTitle}>
                            INVOICE
                        </div>

                        <div style={styles.invoiceNumber}>
                            {sale.invoiceNumber}
                        </div>

                        <div style={styles.date}>
                            Date: {invoiceDate}
                        </div>

                    </div>

                </div>


                {/* CUSTOMER */}

                <div style={styles.customerSection}>

                    <div style={styles.billLabel}>
                        BILL TO
                    </div>

                    <div style={styles.customerName}>
                        {sale.customer?.name ||
                            "N/A"}
                    </div>

                    {sale.customer?.email && (
                        <div style={styles.customerDetail}>
                            {sale.customer.email}
                        </div>
                    )}

                    {sale.customer?.phone && (
                        <div style={styles.customerDetail}>
                            {sale.customer.phone}
                        </div>
                    )}

                </div>


                {/* ITEMS */}

                <div style={styles.tableWrapper}>

                    <table style={styles.table}>

                        <thead>

                            <tr>

                                <th style={styles.th}>
                                    #
                                </th>

                                <th style={styles.th}>
                                    Product
                                </th>

                                <th
                                    style={{
                                        ...styles.th,
                                        textAlign: "center"
                                    }}
                                >
                                    Qty
                                </th>

                                <th
                                    style={{
                                        ...styles.th,
                                        textAlign: "right"
                                    }}
                                >
                                    Price
                                </th>

                                <th
                                    style={{
                                        ...styles.th,
                                        textAlign: "right"
                                    }}
                                >
                                    Amount
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {sale.items?.map(
                                (item, index) => {

                                    const amount =
                                        Number(
                                            item.quantity || 0
                                        ) *
                                        Number(
                                            item.sellingPrice || 0
                                        );

                                    return (

                                        <tr
                                            key={index}
                                        >

                                            <td style={styles.td}>
                                                {index + 1}
                                            </td>

                                            <td
                                                style={{
                                                    ...styles.td,
                                                    fontWeight: 800
                                                }}
                                            >
                                                {
                                                    item.product?.name ||
                                                    "N/A"
                                                }
                                            </td>

                                            <td
                                                style={{
                                                    ...styles.td,
                                                    textAlign: "center"
                                                }}
                                            >
                                                {item.quantity}
                                            </td>

                                            <td
                                                style={{
                                                    ...styles.td,
                                                    textAlign: "right"
                                                }}
                                            >
                                                {money(
                                                    item.sellingPrice
                                                )}
                                            </td>

                                            <td
                                                style={{
                                                    ...styles.td,
                                                    textAlign: "right",
                                                    fontWeight: 900
                                                }}
                                            >
                                                {money(amount)}
                                            </td>

                                        </tr>

                                    );

                                }
                            )}

                        </tbody>

                    </table>

                </div>


                {/* TOTAL */}

                <div style={styles.totalBox}>

                    <div style={styles.totalRow}>

                        <span>
                            Total Amount
                        </span>

                        <strong>
                            {money(
                                sale.totalAmount
                            )}
                        </strong>

                    </div>

                    <div style={styles.totalRow}>

                        <span>
                            Payment Status
                        </span>

                        <strong
                            style={{
                                color:
                                    sale.paymentStatus ===
                                    "Paid"
                                        ? "#15803d"
                                        : sale.paymentStatus ===
                                          "Partial"
                                        ? "#7c3aed"
                                        : "#b45309"
                            }}
                        >
                            {sale.paymentStatus ||
                                "Pending"}
                        </strong>

                    </div>

                </div>


                {/* FOOTER */}

                <div style={styles.footer}>

                    <p>
                        Thank you for your business!
                    </p>

                    <small>
                        This is a computer-generated invoice.
                    </small>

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

    actions: {
        maxWidth: "850px",
        margin: "0 auto 18px",
        display: "flex",
        justifyContent: "space-between"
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

    printButton: {
        border: "none",
        background: "#2563eb",
        color: "#fff",
        borderRadius: "9px",
        padding: "10px 15px",
        fontWeight: 800,
        cursor: "pointer"
    },

    invoice: {
        maxWidth: "850px",
        margin: "0 auto",
        background: "#fff",
        padding: "40px",
        borderRadius: "18px",
        border: "1px solid #dbe3ef",
        boxShadow:
            "0 10px 30px rgba(15,23,42,0.06)"
    },

    invoiceHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        paddingBottom: "22px",
        marginBottom: "28px",
        borderBottom: "2px solid #0f172a"
    },

    brand: {
        margin: 0,
        fontSize: "28px",
        fontWeight: 950,
        color: "#0f172a"
    },

    brandSub: {
        margin: "5px 0 0",
        color: "#64748b",
        fontSize: "12px"
    },

    invoiceTitle: {
        fontSize: "14px",
        fontWeight: 900,
        letterSpacing: "1.5px",
        color: "#2563eb"
    },

    invoiceNumber: {
        marginTop: "5px",
        color: "#0f172a",
        fontWeight: 900
    },

    date: {
        marginTop: "5px",
        color: "#64748b",
        fontSize: "12px"
    },

    customerSection: {
        marginBottom: "28px"
    },

    billLabel: {
        fontSize: "11px",
        letterSpacing: "1px",
        color: "#64748b",
        fontWeight: 900
    },

    customerName: {
        marginTop: "5px",
        color: "#0f172a",
        fontSize: "17px",
        fontWeight: 900
    },

    customerDetail: {
        marginTop: "3px",
        color: "#64748b",
        fontSize: "13px"
    },

    tableWrapper: {
        overflowX: "auto"
    },

    table: {
        width: "100%",
        borderCollapse: "collapse"
    },

    th: {
        padding: "12px",
        background: "#f8fafc",
        border: "1px solid #e2e8f0",
        color: "#475569",
        fontSize: "11px",
        fontWeight: 900,
        textTransform: "uppercase"
    },

    td: {
        padding: "12px",
        border: "1px solid #e2e8f0",
        color: "#334155",
        fontSize: "13px"
    },

    totalBox: {
        width: "320px",
        marginLeft: "auto",
        marginTop: "24px"
    },

    totalRow: {
        display: "flex",
        justifyContent: "space-between",
        padding: "11px 0",
        borderBottom: "1px solid #e2e8f0",
        color: "#334155"
    },

    footer: {
        marginTop: "55px",
        paddingTop: "20px",
        borderTop: "1px solid #e2e8f0",
        textAlign: "center",
        color: "#64748b"
    },

    loadingPage: {
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f8fafc"
    },

    loadingTitle: {
        color: "#0f172a"
    },

    primaryButton: {
        border: "none",
        background: "#2563eb",
        color: "#fff",
        padding: "10px 15px",
        borderRadius: "9px",
        fontWeight: 800,
        cursor: "pointer"
    }

};

export default SaleInvoice;