import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../../services/api";

const Notifications = () => {

    const navigate = useNavigate();

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadNotifications = async () => {

        try {

            setLoading(true);

            const response = await api.get(
                "/notifications"
            );

            setNotifications(
                response.data?.data || []
            );

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to load notifications"
            );

        } finally {

            setLoading(false);

        }

    };

    const markAsRead = async (id) => {

        try {

            await api.put(
                `/notifications/${id}/read`
            );

            setNotifications((prev) =>
                prev.map((notification) =>
                    notification._id === id
                        ? {
                            ...notification,
                            isRead: true
                        }
                        : notification
                )
            );

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Unable to update notification"
            );

        }

    };

    useEffect(() => {
        loadNotifications();
    }, []);

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#f8fafc",
                padding: "30px"
            }}
        >

            <div
                style={{
                    maxWidth: "1000px",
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
                                fontSize: "12px",
                                fontWeight: 900,
                                letterSpacing: "1px"
                            }}
                        >
                            ALERT CENTER
                        </div>

                        <h1
                            style={{
                                margin: "6px 0",
                                color: "#0f172a",
                                fontSize: "30px",
                                fontWeight: 900
                            }}
                        >
                            Notifications
                        </h1>

                        <p
                            style={{
                                margin: 0,
                                color: "#64748b"
                            }}
                        >
                            Stay updated with your business activity.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={loadNotifications}
                        style={{
                            border: "none",
                            background: "#0f172a",
                            color: "#fff",
                            padding: "10px 15px",
                            borderRadius: "9px",
                            fontWeight: 800,
                            cursor: "pointer"
                        }}
                    >
                        ↻ Refresh
                    </button>

                </div>

                {loading ? (

                    <div
                        style={{
                            background: "#fff",
                            padding: "40px",
                            textAlign: "center",
                            borderRadius: "16px",
                            color: "#64748b"
                        }}
                    >
                        Loading notifications...
                    </div>

                ) : notifications.length === 0 ? (

                    <div
                        style={{
                            background: "#fff",
                            padding: "50px",
                            textAlign: "center",
                            borderRadius: "16px",
                            border: "1px solid #e2e8f0"
                        }}
                    >
                        <div
                            style={{
                                fontSize: "42px"
                            }}
                        >
                            🔔
                        </div>

                        <h3
                            style={{
                                color: "#0f172a",
                                fontWeight: 900
                            }}
                        >
                            No notifications
                        </h3>

                        <p
                            style={{
                                color: "#64748b"
                            }}
                        >
                            You're all caught up.
                        </p>
                    </div>

                ) : (

                    <div
                        style={{
                            display: "grid",
                            gap: "12px"
                        }}
                    >

                        {notifications.map((notification) => (

                            <div
                                key={notification._id}
                                style={{
                                    background: "#fff",
                                    border: notification.isRead
                                        ? "1px solid #e2e8f0"
                                        : "1px solid #93c5fd",
                                    borderRadius: "15px",
                                    padding: "18px 20px",
                                    display: "flex",
                                    gap: "16px",
                                    alignItems: "flex-start",
                                    boxShadow: notification.isRead
                                        ? "0 4px 12px rgba(15,23,42,0.04)"
                                        : "0 8px 20px rgba(37,99,235,0.08)"
                                }}
                            >

                                <div
                                    style={{
                                        width: "42px",
                                        height: "42px",
                                        borderRadius: "12px",
                                        background: notification.isRead
                                            ? "#f1f5f9"
                                            : "#dbeafe",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: "19px"
                                    }}
                                >
                                    🔔
                                </div>

                                <div
                                    style={{
                                        flex: 1
                                    }}
                                >

                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            gap: "15px"
                                        }}
                                    >

                                        <h3
                                            style={{
                                                margin: 0,
                                                color: "#0f172a",
                                                fontWeight: 900
                                            }}
                                        >
                                            {notification.title}
                                        </h3>

                                        {!notification.isRead && (
                                            <span
                                                style={{
                                                    background: "#2563eb",
                                                    color: "#fff",
                                                    padding: "4px 8px",
                                                    borderRadius: "999px",
                                                    fontSize: "10px",
                                                    fontWeight: 900
                                                }}
                                            >
                                                NEW
                                            </span>
                                        )}

                                    </div>

                                    <p
                                        style={{
                                            margin: "7px 0",
                                            color: "#475569",
                                            lineHeight: 1.5
                                        }}
                                    >
                                        {notification.message}
                                    </p>

                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center"
                                        }}
                                    >

                                        <small
                                            style={{
                                                color: "#94a3b8"
                                            }}
                                        >
                                            {notification.createdAt
                                                ? new Date(
                                                    notification.createdAt
                                                ).toLocaleString()
                                                : ""}
                                        </small>

                                        {!notification.isRead && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    markAsRead(
                                                        notification._id
                                                    )
                                                }
                                                style={{
                                                    border: "none",
                                                    background: "transparent",
                                                    color: "#2563eb",
                                                    fontWeight: 800,
                                                    cursor: "pointer"
                                                }}
                                            >
                                                Mark as read
                                            </button>
                                        )}

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
};

export default Notifications;