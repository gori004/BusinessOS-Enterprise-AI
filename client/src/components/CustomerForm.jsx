import { useState } from "react";

const CustomerForm = ({
    initialData = {},
    onSubmit
}) => {

    const [form, setForm] = useState({
        name: initialData.name || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
        address: initialData.address || ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: ""
        }));
    };

    const validateForm = () => {

        const newErrors = {};

        if (!form.name.trim()) {
            newErrors.name =
                "Customer name is required";
        }

        if (!form.email.trim()) {
            newErrors.email =
                "Email is required";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                form.email
            )
        ) {
            newErrors.email =
                "Enter a valid email address";
        }

        if (!form.phone.trim()) {
            newErrors.phone =
                "Phone number is required";
        } else if (
            !/^[0-9+\-\s]{10,15}$/.test(
                form.phone
            )
        ) {
            newErrors.phone =
                "Enter a valid phone number";
        }

        if (!form.address.trim()) {
            newErrors.address =
                "Address is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        onSubmit({
            ...form,
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            address: form.address.trim()
        });

    };

    const inputStyle = (field) => ({
        width: "100%",
        boxSizing: "border-box",
        padding: "12px 14px",
        borderRadius: "10px",
        border: errors[field]
            ? "1px solid #ef4444"
            : "1px solid #cbd5e1",
        background: "#ffffff",
        color: "#0f172a",
        fontSize: "14px",
        outline: "none"
    });

    const labelStyle = {
        display: "block",
        marginBottom: "7px",
        fontSize: "13px",
        fontWeight: 800,
        color: "#334155"
    };

    return (

        <form onSubmit={handleSubmit}>

            {/* Basic Information */}
            <div style={styles.section}>

                <div style={styles.sectionHeader}>

                    <h3 style={styles.sectionTitle}>
                        Customer Information
                    </h3>

                    <p style={styles.sectionText}>
                        Enter the customer's contact details.
                    </p>

                </div>

                <div style={styles.grid}>

                    {/* Name */}
                    <div>

                        <label style={labelStyle}>
                            Customer Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            placeholder="e.g. Rahul Sharma"
                            value={form.name}
                            onChange={handleChange}
                            style={inputStyle("name")}
                        />

                        {errors.name && (
                            <div style={styles.error}>
                                {errors.name}
                            </div>
                        )}

                    </div>

                    {/* Email */}
                    <div>

                        <label style={labelStyle}>
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="e.g. rahul@gmail.com"
                            value={form.email}
                            onChange={handleChange}
                            style={inputStyle("email")}
                        />

                        {errors.email && (
                            <div style={styles.error}>
                                {errors.email}
                            </div>
                        )}

                    </div>

                    {/* Phone */}
                    <div>

                        <label style={labelStyle}>
                            Phone Number
                        </label>

                        <input
                            type="text"
                            name="phone"
                            placeholder="e.g. 9876543210"
                            value={form.phone}
                            onChange={handleChange}
                            style={inputStyle("phone")}
                        />

                        {errors.phone && (
                            <div style={styles.error}>
                                {errors.phone}
                            </div>
                        )}

                    </div>

                </div>

            </div>


            {/* Address */}
            <div style={styles.section}>

                <div style={styles.sectionHeader}>

                    <h3 style={styles.sectionTitle}>
                        Address
                    </h3>

                    <p style={styles.sectionText}>
                        Enter the customer's complete address.
                    </p>

                </div>

                <div>

                    <label style={labelStyle}>
                        Address
                    </label>

                    <textarea
                        name="address"
                        placeholder="Enter customer address..."
                        value={form.address}
                        onChange={handleChange}
                        rows="4"
                        style={{
                            ...inputStyle("address"),
                            resize: "vertical",
                            minHeight: "110px"
                        }}
                    />

                    {errors.address && (
                        <div style={styles.error}>
                            {errors.address}
                        </div>
                    )}

                </div>

            </div>


            {/* Footer */}
            <div style={styles.footer}>

                <button
                    type="button"
                    onClick={() => window.history.back()}
                    style={styles.cancelButton}
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    style={styles.submitButton}
                >
                    Save Customer
                </button>

            </div>

        </form>
    );
};

const styles = {

    section: {
        padding: "22px 0",
        borderBottom: "1px solid #e2e8f0"
    },

    sectionHeader: {
        marginBottom: "18px"
    },

    sectionTitle: {
        margin: 0,
        color: "#0f172a",
        fontSize: "17px",
        fontWeight: 900
    },

    sectionText: {
        margin: "5px 0 0",
        color: "#64748b",
        fontSize: "13px"
    },

    grid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(2, minmax(0, 1fr))",
        gap: "18px"
    },

    error: {
        marginTop: "6px",
        color: "#dc2626",
        fontSize: "12px",
        fontWeight: 700
    },

    footer: {
        paddingTop: "24px",
        display: "flex",
        justifyContent: "flex-end",
        gap: "10px"
    },

    cancelButton: {
        border: "1px solid #cbd5e1",
        background: "#ffffff",
        color: "#334155",
        borderRadius: "9px",
        padding: "11px 17px",
        fontWeight: 800,
        cursor: "pointer"
    },

    submitButton: {
        border: "none",
        background: "#2563eb",
        color: "#ffffff",
        borderRadius: "9px",
        padding: "11px 18px",
        fontWeight: 900,
        cursor: "pointer",
        boxShadow:
            "0 7px 16px rgba(37,99,235,0.18)"
    }

};

export default CustomerForm;