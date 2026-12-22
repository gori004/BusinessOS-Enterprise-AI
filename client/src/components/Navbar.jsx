import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Bell, LogOut, Menu } from "lucide-react";
import toast from "react-hot-toast";

import { logout } from "../redux/slices/authSlice";
import api from "../services/api";

const Navbar = ({ onMenuClick, isMenuOpen = false }) => {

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

    return (
        <header className="app-topbar">
            <div className="app-topbar__inner">
                <div className="app-topbar__leading">
                    <button
                        type="button"
                        className="app-topbar__menu-toggle"
                        onClick={onMenuClick}
                        aria-label="Open navigation menu"
                        aria-expanded={isMenuOpen}
                        aria-controls="primary-navigation"
                    >
                        <Menu size={20} aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        className="app-topbar__home"
                        onClick={() => navigate("/dashboard")}
                        aria-label="Go to dashboard"
                    >
                        Business<span>OS</span>
                    </button>
                    <span className="app-topbar__divider" aria-hidden="true" />
                    <span className="app-topbar__workspace-label">Business workspace</span>
                </div>

                <div className="app-topbar__actions">
                    <button
                        type="button"
                        className="app-topbar__icon-button app-topbar__notifications"
                        onClick={() => navigate("/notifications")}
                        aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ""}`}
                        title="Notifications"
                    >
                        <Bell size={19} aria-hidden="true" />
                        {unreadCount > 0 && (
                            <span className="app-topbar__notification-count">
                                {unreadCount > 99 ? "99+" : unreadCount}
                            </span>
                        )}
                    </button>

                    <div className="app-topbar__user" aria-label="Authenticated user">
                        <span className="app-topbar__avatar" aria-hidden="true">
                            {(user?.fullName || "U").trim().charAt(0).toUpperCase()}
                        </span>
                        <span className="app-topbar__user-details">
                            <span className="app-topbar__user-name">{user?.fullName || "User"}</span>
                            <span className="app-topbar__user-role">{user?.role || ""}</span>
                        </span>
                    </div>

                    <button
                        type="button"
                        className="app-topbar__logout"
                        onClick={handleLogout}
                        aria-label="Log out"
                    >
                        <LogOut size={17} aria-hidden="true" />
                        <span className="app-topbar__logout-label">Logout</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;