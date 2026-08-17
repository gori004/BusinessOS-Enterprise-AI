const PurchaseItemTable = ({
    items,
    setItems,
    products
}) => {

    const addRow = () => {

        setItems([
            ...items,
            {
                product: "",
                quantity: 1,
                purchasePrice: 0
            }
        ]);

    };

    const updateItem = (
        index,
        field,
        value
    ) => {

        const updated = [...items];

        updated[index] = {
            ...updated[index],
            [field]: value
        };

        // Auto-fill purchase price
        // when product is selected
        if (
            field === "product" &&
            value
        ) {

            const selectedProduct =
                products.find(
                    (product) =>
                        product._id === value
                );

            if (selectedProduct) {

                updated[index] = {
                    ...updated[index],

                    purchasePrice:
                        Number(
                            selectedProduct.purchasePrice || 0
                        )
                };

            }

        }

        setItems(updated);

    };

    const removeRow = (index) => {

        if (items.length === 1) {

            setItems([
                {
                    product: "",
                    quantity: 1,
                    purchasePrice: 0
                }
            ]);

            return;
        }

        setItems(
            items.filter(
                (_, i) => i !== index
            )
        );

    };

    const money = (value = 0) =>
        `₹ ${Number(value).toLocaleString("en-IN")}`;

    return (

        <div>

            <div
                style={{
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "14px",
                    overflow: "hidden"
                }}
            >

                <div
                    style={{
                        overflowX: "auto"
                    }}
                >

                    <table
                        style={{
                            width: "100%",
                            minWidth: "900px",
                            borderCollapse: "collapse",
                            fontSize: "13px"
                        }}
                    >

                        <thead>

                            <tr>

                                <th style={styles.th}>
                                    Product
                                </th>

                                <th style={styles.th}>
                                    Available Stock
                                </th>

                                <th style={styles.th}>
                                    Quantity
                                </th>

                                <th style={styles.th}>
                                    Purchase Price
                                </th>

                                <th style={styles.th}>
                                    Line Total
                                </th>

                                <th
                                    style={{
                                        ...styles.th,
                                        textAlign: "right"
                                    }}
                                >
                                    Action
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {items.map(
                                (item, index) => {

                                    const selectedProduct =
                                        products.find(
                                            (product) =>
                                                product._id ===
                                                item.product
                                        );

                                    const lineTotal =
                                        Number(
                                            item.quantity || 0
                                        ) *
                                        Number(
                                            item.purchasePrice || 0
                                        );

                                    const stock =
                                        Number(
                                            selectedProduct?.currentStock || 0
                                        );

                                    return (

                                        <tr
                                            key={index}
                                            style={{
                                                borderBottom:
                                                    "1px solid #eef2f7"
                                            }}
                                        >

                                            {/* Product */}
                                            <td style={styles.td}>

                                                <select
                                                    value={
                                                        item.product || ""
                                                    }
                                                    onChange={(e) =>
                                                        updateItem(
                                                            index,
                                                            "product",
                                                            e.target.value
                                                        )
                                                    }
                                                    style={
                                                        styles.select
                                                    }
                                                >

                                                    <option value="">
                                                        Select Product
                                                    </option>

                                                    {products.map(
                                                        (product) => (

                                                            <option
                                                                key={
                                                                    product._id
                                                                }
                                                                value={
                                                                    product._id
                                                                }
                                                            >
                                                                {product.name}
                                                                {" - "}
                                                                {product.sku}
                                                            </option>

                                                        )
                                                    )}

                                                </select>

                                            </td>


                                            {/* Stock */}
                                            <td style={styles.td}>

                                                <span
                                                    style={{
                                                        ...styles.stockBadge,

                                                        background:
                                                            stock <= 0
                                                                ? "#fee2e2"
                                                                : "#f1f5f9",

                                                        color:
                                                            stock <= 0
                                                                ? "#b91c1c"
                                                                : "#334155"
                                                    }}
                                                >
                                                    {stock}
                                                </span>

                                            </td>


                                            {/* Quantity */}
                                            <td style={styles.td}>

                                                <input
                                                    type="number"
                                                    min="1"
                                                    value={
                                                        item.quantity ??
                                                        1
                                                    }
                                                    onChange={(e) =>
                                                        updateItem(
                                                            index,
                                                            "quantity",
                                                            Math.max(
                                                                1,
                                                                Number(
                                                                    e.target.value
                                                                ) || 1
                                                            )
                                                        )
                                                    }
                                                    style={
                                                        styles.numberInput
                                                    }
                                                />

                                            </td>


                                            {/* Purchase Price */}
                                            <td style={styles.td}>

                                                <div
                                                    style={
                                                        styles.moneyWrapper
                                                    }
                                                >

                                                    <span
                                                        style={
                                                            styles.currency
                                                        }
                                                    >
                                                        ₹
                                                    </span>

                                                    <input
                                                        type="number"
                                                        min="0"
                                                        step="0.01"
                                                        value={
                                                            item.purchasePrice ??
                                                            0
                                                        }
                                                        onChange={(e) =>
                                                            updateItem(
                                                                index,
                                                                "purchasePrice",
                                                                Math.max(
                                                                    0,
                                                                    Number(
                                                                        e.target.value
                                                                    ) || 0
                                                                )
                                                            )
                                                        }
                                                        style={
                                                            styles.moneyInput
                                                        }
                                                    />

                                                </div>

                                            </td>


                                            {/* Line Total */}
                                            <td
                                                style={{
                                                    ...styles.td,
                                                    color: "#0f172a",
                                                    fontWeight: 900
                                                }}
                                            >
                                                {money(lineTotal)}
                                            </td>


                                            {/* Remove */}
                                            <td
                                                style={{
                                                    ...styles.td,
                                                    textAlign: "right"
                                                }}
                                            >

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        removeRow(
                                                            index
                                                        )
                                                    }
                                                    style={
                                                        styles.removeButton
                                                    }
                                                >
                                                    Remove
                                                </button>

                                            </td>

                                        </tr>

                                    );

                                }
                            )}

                        </tbody>

                    </table>

                </div>

            </div>


            {/* Add Product */}
            <div
                style={{
                    marginTop: "14px",
                    display: "flex",
                    justifyContent: "flex-start"
                }}
            >

                <button
                    type="button"
                    onClick={addRow}
                    style={styles.addButton}
                >
                    + Add Product
                </button>

            </div>

        </div>

    );

};

const styles = {

    th: {
        padding: "14px 16px",
        textAlign: "left",
        background: "#f8fafc",
        color: "#475569",
        fontSize: "11px",
        fontWeight: 900,
        textTransform: "uppercase",
        letterSpacing: "0.5px",
        borderBottom: "1px solid #e2e8f0"
    },

    td: {
        padding: "14px 16px",
        color: "#334155",
        verticalAlign: "middle"
    },

    select: {
        width: "250px",
        maxWidth: "100%",
        padding: "10px 12px",
        borderRadius: "9px",
        border: "1px solid #cbd5e1",
        background: "#ffffff",
        color: "#0f172a",
        fontSize: "13px",
        outline: "none"
    },

    stockBadge: {
        display: "inline-block",
        minWidth: "34px",
        textAlign: "center",
        padding: "5px 8px",
        borderRadius: "999px",
        fontSize: "11px",
        fontWeight: 900
    },

    numberInput: {
        width: "80px",
        boxSizing: "border-box",
        padding: "10px 11px",
        borderRadius: "9px",
        border: "1px solid #cbd5e1",
        background: "#ffffff",
        color: "#0f172a",
        fontSize: "13px",
        fontWeight: 700,
        outline: "none"
    },

    moneyWrapper: {
        display: "flex",
        alignItems: "center",
        width: "150px",
        border: "1px solid #cbd5e1",
        borderRadius: "9px",
        overflow: "hidden",
        background: "#fff"
    },

    currency: {
        padding: "0 10px",
        alignSelf: "stretch",
        display: "flex",
        alignItems: "center",
        background: "#f8fafc",
        borderRight: "1px solid #e2e8f0",
        color: "#475569",
        fontWeight: 900
    },

    moneyInput: {
        width: "100%",
        boxSizing: "border-box",
        padding: "10px 10px",
        border: "none",
        outline: "none",
        color: "#0f172a",
        fontSize: "13px",
        fontWeight: 800
    },

    removeButton: {
        border: "1px solid #fecaca",
        background: "#fef2f2",
        color: "#b91c1c",
        borderRadius: "8px",
        padding: "7px 11px",
        fontWeight: 800,
        cursor: "pointer"
    },

    addButton: {
        border: "1px solid #bfdbfe",
        background: "#eff6ff",
        color: "#1d4ed8",
        borderRadius: "9px",
        padding: "10px 14px",
        fontWeight: 900,
        cursor: "pointer"
    }

};

export default PurchaseItemTable;