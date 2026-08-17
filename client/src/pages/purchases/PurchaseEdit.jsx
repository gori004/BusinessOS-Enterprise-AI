import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import PurchaseItemTable from "../../components/PurchaseItemTable";

import {
    getPurchaseById,
    updatePurchase
} from "../../services/purchaseService";

import { getSuppliers } from "../../services/supplierService";
import { getProducts } from "../../services/productService";

const PurchaseEdit = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [supplier, setSupplier] = useState("");
    const [suppliers, setSuppliers] = useState([]);
    const [products, setProducts] = useState([]);
    const [items, setItems] = useState([]);
    const [paymentStatus, setPaymentStatus] =
        useState("Pending");

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {

        try {

            setLoading(true);

            const [
                purchaseResponse,
                supplierResponse,
                productResponse
            ] = await Promise.all([
                getPurchaseById(id),
                getSuppliers(),
                getProducts()
            ]);

            const purchase =
                purchaseResponse?.data;

            if (!purchase) {

                toast.error("Purchase not found");

                navigate("/purchases");

                return;
            }

            setSupplier(
                purchase.supplier?._id ||
                purchase.supplier ||
                ""
            );

            setPaymentStatus(
                purchase.paymentStatus ||
                "Pending"
            );

            setItems(
                (purchase.items || []).map(
                    (item) => ({
                        product:
                            item.product?._id ||
                            item.product ||
                            "",
                        quantity:
                            Number(
                                item.quantity || 1
                            ),
                        purchasePrice:
                            Number(
                                item.purchasePrice || 0
                            )
                    })
                )
            );

            setSuppliers(
                Array.isArray(supplierResponse?.data)
                    ? supplierResponse.data
                    : []
            );

            setProducts(
                Array.isArray(productResponse?.data)
                    ? productResponse.data
                    : []
            );

        } catch (error) {

            console.error(
                "Purchase Edit Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to load purchase"
            );

        } finally {

            setLoading(false);

        }

    };

    const totalAmount = items.reduce(
        (sum, item) =>
            sum +
            Number(item.quantity || 0) *
            Number(item.purchasePrice || 0),
        0
    );

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!supplier) {

            toast.error(
                "Please select a supplier"
            );

            return;
        }

        const validItems = items.filter(
            (item) =>
                item.product &&
                Number(item.quantity) > 0 &&
                Number(item.purchasePrice) >= 0
        );

        if (!validItems.length) {

            toast.error(
                "Please add at least one product"
            );

            return;
        }

        const payload = {

            supplier,

            items: validItems.map(
                (item) => ({
                    product: item.product,
                    quantity:
                        Number(item.quantity),
                    purchasePrice:
                        Number(item.purchasePrice)
                })
            ),

            totalAmount,

            paymentStatus

        };

        try {

            await updatePurchase(
                id,
                payload
            );

            toast.success(
                "Purchase Updated Successfully"
            );

            navigate("/purchases");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to update purchase"
            );

        }

    };

    if (loading) {

        return (
            <div
                style={{
                    minHeight: "70vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#f8fafc"
                }}
            >
                <h3 style={{ color: "#0f172a" }}>
                    Loading Purchase...
                </h3>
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
                                margin: "7px 0",
                                color: "#0f172a",
                                fontSize: "32px",
                                fontWeight: 900
                            }}
                        >
                            Edit Purchase
                        </h1>

                        <p
                            style={{
                                margin: 0,
                                color: "#64748b"
                            }}
                        >
                            Update supplier, items and payment status.
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/purchases")
                        }
                        style={{
                            border: "1px solid #cbd5e1",
                            background: "#fff",
                            color: "#334155",
                            padding: "10px 15px",
                            borderRadius: "9px",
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

                    <form onSubmit={handleSubmit}>

                        <div style={{ marginBottom: "26px" }}>

                            <label
                                style={{
                                    display: "block",
                                    marginBottom: "7px",
                                    color: "#334155",
                                    fontSize: "13px",
                                    fontWeight: 800
                                }}
                            >
                                Supplier
                            </label>

                            <select
                                value={supplier}
                                onChange={(e) =>
                                    setSupplier(
                                        e.target.value
                                    )
                                }
                                style={{
                                    width: "100%",
                                    maxWidth: "500px",
                                    padding: "12px 14px",
                                    borderRadius: "10px",
                                    border: "1px solid #cbd5e1",
                                    color: "#0f172a",
                                    background: "#fff"
                                }}
                            >

                                <option value="">
                                    Select Supplier
                                </option>

                                {suppliers.map(
                                    (item) => (
                                        <option
                                            key={item._id}
                                            value={item._id}
                                        >
                                            {item.name}
                                        </option>
                                    )
                                )}

                            </select>

                        </div>

                        <div style={{ marginBottom: "26px" }}>

                            <h2
                                style={{
                                    margin: "0 0 5px",
                                    color: "#0f172a",
                                    fontSize: "18px",
                                    fontWeight: 900
                                }}
                            >
                                Purchase Items
                            </h2>

                            <p
                                style={{
                                    margin: "0 0 15px",
                                    color: "#64748b",
                                    fontSize: "13px"
                                }}
                            >
                                Update products, quantities and prices.
                            </p>

                            <PurchaseItemTable
                                items={items}
                                setItems={setItems}
                                products={products}
                            />

                        </div>

                        <div style={{ marginBottom: "26px" }}>

                            <label
                                style={{
                                    display: "block",
                                    marginBottom: "7px",
                                    color: "#334155",
                                    fontSize: "13px",
                                    fontWeight: 800
                                }}
                            >
                                Payment Status
                            </label>

                            <select
                                value={paymentStatus}
                                onChange={(e) =>
                                    setPaymentStatus(
                                        e.target.value
                                    )
                                }
                                style={{
                                    width: "300px",
                                    padding: "12px 14px",
                                    borderRadius: "10px",
                                    border: "1px solid #cbd5e1",
                                    color: "#0f172a",
                                    background: "#fff"
                                }}
                            >
                                <option value="Pending">
                                    Pending
                                </option>

                                <option value="Paid">
                                    Paid
                                </option>

                                <option value="Partial">
                                    Partial
                                </option>
                            </select>

                        </div>

                        <div
                            style={{
                                background: "#0f172a",
                                borderRadius: "16px",
                                padding: "22px",
                                color: "#fff",
                                textAlign: "right"
                            }}
                        >

                            <div
                                style={{
                                    color: "#94a3b8",
                                    fontSize: "11px",
                                    fontWeight: 900,
                                    letterSpacing: "1px"
                                }}
                            >
                                TOTAL PURCHASE
                            </div>

                            <div
                                style={{
                                    marginTop: "6px",
                                    fontSize: "30px",
                                    fontWeight: 950
                                }}
                            >
                                ₹{" "}
                                {Number(
                                    totalAmount
                                ).toLocaleString(
                                    "en-IN"
                                )}
                            </div>

                        </div>

                        <div
                            style={{
                                display: "flex",
                                justifyContent: "flex-end",
                                gap: "10px",
                                marginTop: "24px"
                            }}
                        >

                            <button
                                type="button"
                                onClick={() =>
                                    navigate("/purchases")
                                }
                                style={{
                                    border:
                                        "1px solid #cbd5e1",
                                    background: "#fff",
                                    color: "#334155",
                                    borderRadius: "9px",
                                    padding: "11px 17px",
                                    fontWeight: 800
                                }}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                style={{
                                    border: "none",
                                    background: "#2563eb",
                                    color: "#fff",
                                    borderRadius: "9px",
                                    padding: "11px 18px",
                                    fontWeight: 900
                                }}
                            >
                                Update Purchase
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>
    );
};

export default PurchaseEdit;