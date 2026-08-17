import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { logout } from "../redux/slices/authSlice";
import api from "../services/api";

const Navbar = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const user = useSelector(
        (state) => state.auth.user
    );

    const [notifications, setNotifications] = useState([]);

    const loadNotifications = async () => {

        try {

            const response = await api.get("/notifications");

            setNotifications(
                response.data?.data || []
            );

        } catch (error) {

            console.error(
                "Notification Error:",
                error
            );

        }

    };

    useEffect(() => {

        loadNotifications();

        const interval = setInterval(
            loadNotifications,
            30000
        );

        return () => clearInterval(interval);

    }, []);

    const unreadCount = notifications.filter(
        (notification) => !notification.isRead
    ).length;

    const handleLogout = () => {

        dispatch(logout());

        toast.success("Logged out successfully");

        navigate("/login", {
            replace: true
        });
    };

    const navItems = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Products", path: "/products" },
        { label: "Customers", path: "/customers" },
        { label: "Suppliers", path: "/suppliers" },
        { label: "Purchases", path: "/purchases" },
        { label: "Sales", path: "/sales" },
        { label: "Expenses", path: "/expenses" },
        { label: "Ledger", path: "/ledger" },
        { label: "Reports", path: "/reports" }
    ];

    return (
        <header
            style={{
                position: "sticky",
                top: 0,
                zIndex: 1000,
                background: "#0f172a",
                color: "#fff",
                boxShadow: "0 4px 20px rgba(15,23,42,0.12)"
            }}
        >

            {/* Top */}
            <div
                style={{
                    maxWidth: "1600px",
                    margin: "0 auto",
                    padding: "16px 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                }}
            >

                <div
                    onClick={() => navigate("/dashboard")}
                    style={{
                        fontSize: "26px",
                        fontWeight: 900,
                        cursor: "pointer"
                    }}
                >
                    Business
                    <span style={{ color: "#38bdf8" }}>
                        OS
                    </span>
                </div>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "16px"
                    }}
                >

                    {/* Notification Bell */}
                    <button
                        type="button"
                        onClick={() => navigate("/notifications")}
                        style={{
                            position: "relative",
                            width: "42px",
                            height: "42px",
                            borderRadius: "50%",
                            border: "1px solid #334155",
                            background: "#1e293b",
                            color: "#fff",
                            cursor: "pointer",
                            fontSize: "20px"
                        }}
                        title="Notifications"
                    >
                        🔔

                        {unreadCount > 0 && (
                            <span
                                style={{
                                    position: "absolute",
                                    top: "-4px",
                                    right: "-4px",
                                    minWidth: "20px",
                                    height: "20px",
                                    padding: "0 5px",
                                    borderRadius: "999px",
                                    background: "#ef4444",
                                    color: "#fff",
                                    fontSize: "11px",
                                    fontWeight: 900,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    border: "2px solid #0f172a"
                                }}
                            >
                                {unreadCount > 99
                                    ? "99+"
                                    : unreadCount}
                            </span>
                        )}
                    </button>

                    {/* User */}
                    <div
                        style={{
                            textAlign: "right"
                        }}
                    >
                        <div
                            style={{
                                fontWeight: 800,
                                fontSize: "14px",
                                color: "#ffffff"
                            }}
                        >
                            {user?.fullName || "User"}
                        </div>

                        <div
                            style={{
                                color: "#cbd5e1",
                                fontSize: "12px"
                            }}
                        >
                            {user?.role || ""}
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleLogout}
                        style={{
                            background: "#ef4444",
                            color: "#fff",
                            border: "none",
                            borderRadius: "9px",
                            padding: "10px 16px",
                            fontWeight: 800,
                            cursor: "pointer"
                        }}
                    >
                        Logout
                    </button>

                </div>

            </div>

            {/* Navigation */}
            <nav
                style={{
                    maxWidth: "1600px",
                    margin: "0 auto",
                    padding: "0 20px 14px",
                    display: "flex",
                    gap: "6px",
                    overflowX: "auto"
                }}
            >

                {navItems.map((item) => (

                    <NavLink
                        key={item.path}
                        to={item.path}
                        style={({ isActive }) => ({
                            textDecoration: "none",
                            color: isActive
                                ? "#ffffff"
                                : "#cbd5e1",
                            background: isActive
                                ? "#2563eb"
                                : "transparent",
                            padding: "9px 13px",
                            borderRadius: "9px",
                            fontSize: "13px",
                            fontWeight: 700,
                            whiteSpace: "nowrap"
                        })}
                    >
                        {item.label}
                    </NavLink>

                ))}

            </nav>

        </header>
    );
};

export default Navbar;