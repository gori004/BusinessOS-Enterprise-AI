import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Bell,
    BellRing,
    Check,
    CircleCheck,
    RefreshCw
} from "lucide-react";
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
            className="notifications-page"
            style={{
                minHeight: "100vh",
                background: "#f8fafc",
                padding: "30px"
            }}
        >

            <style>{responsiveStyles}</style>

            <div
                className="notifications-page__container"
                style={{
                    maxWidth: "1000px",
                    margin: "0 auto"
                }}
            >

                <div
                    className="notifications-page__header"
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "25px"
                    }}
                >

                    <div>
                        <div
                            className="notifications-page__eyebrow"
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
                            className="notifications-page__title"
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
                            className="notifications-page__subtitle"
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
                        className="notifications-page__refresh"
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
                        <RefreshCw size={15} aria-hidden="true" />
                        <span>Refresh</span>
                    </button>

                </div>

                {loading ? (

                    <div
                        className="notifications-page__loading"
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
                        className="notifications-page__empty"
                        style={{
                            background: "#fff",
                            padding: "50px",
                            textAlign: "center",
                            borderRadius: "16px",
                            border: "1px solid #e2e8f0"
                        }}
                    >
                        <div
                            className="notifications-page__empty-icon"
                            style={{
                                fontSize: "42px"
                            }}
                        >
                            <Bell size={25} aria-hidden="true" />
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
                        className="notifications-page__list"
                        style={{
                            display: "grid",
                            gap: "12px"
                        }}
                    >

                        {notifications.map((notification) => (

                            <div
                                className={`notifications-page__card${notification.isRead ? " notifications-page__card--read" : " notifications-page__card--unread"}`}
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
                                    className="notifications-page__notification-icon"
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
                                    {notification.isRead
                                        ? <CircleCheck size={20} aria-hidden="true" />
                                        : <BellRing size={20} aria-hidden="true" />}
                                </div>

                                <div
                                    className="notifications-page__content"
                                    style={{
                                        flex: 1
                                    }}
                                >

                                    <div
                                        className="notifications-page__title-row"
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            gap: "15px"
                                        }}
                                    >

                                        <h3
                                            className="notifications-page__notification-title"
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
                                                className="notifications-page__status notifications-page__status--unread"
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

                                        {notification.isRead && (
                                            <span className="notifications-page__status notifications-page__status--read">
                                                <Check size={12} aria-hidden="true" />
                                                Read
                                            </span>
                                        )}

                                    </div>

                                    <p
                                        className="notifications-page__message"
                                        style={{
                                            margin: "7px 0",
                                            color: "#475569",
                                            lineHeight: 1.5
                                        }}
                                    >
                                        {notification.message}
                                    </p>

                                    <div
                                        className="notifications-page__meta-row"
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center"
                                        }}
                                    >

                                        <small
                                            className="notifications-page__timestamp"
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
                                                className="notifications-page__mark-read"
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

const responsiveStyles = `
    .notifications-page,
    .notifications-page * {
        box-sizing: border-box;
    }

    .notifications-page {
        color: #172b4d;
        background: #f3f6fa !important;
        padding: 28px 32px !important;
        font-family: "Segoe UI", Arial, sans-serif;
    }

    .notifications-page__container {
        max-width: 1120px !important;
    }

    .notifications-page__eyebrow {
        color: #1769aa !important;
        font-size: 10px !important;
        font-weight: 750 !important;
        letter-spacing: 0.08em !important;
    }

    .notifications-page__title {
        margin: 6px 0 !important;
        color: #172b4d !important;
        font-size: 30px !important;
        font-weight: 750 !important;
    }

    .notifications-page__subtitle {
        color: #607089 !important;
        font-size: 13px;
    }

    .notifications-page__refresh {
        display: inline-flex;
        min-height: 38px;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border: 1px solid #dce3ec !important;
        border-radius: 6px !important;
        color: #40536d !important;
        background: #ffffff !important;
        font-size: 12px;
        font-weight: 600 !important;
        transition: background-color 140ms ease, border-color 140ms ease;
    }

    .notifications-page__refresh:hover {
        border-color: #b8c8d8 !important;
        background: #f7f9fc !important;
    }

    .notifications-page__loading,
    .notifications-page__empty {
        border: 1px solid #dce3ec;
        border-radius: 8px !important;
        color: #607089;
        background: #ffffff;
        box-shadow: 0 2px 8px rgba(23, 43, 77, 0.04);
    }

    .notifications-page__empty-icon {
        display: grid;
        width: 50px;
        height: 50px;
        place-items: center;
        margin: 0 auto 12px;
        border-radius: 50%;
        color: #1769aa;
        background: #eaf3fa;
    }

    .notifications-page__list {
        gap: 10px !important;
    }

    .notifications-page__card {
        align-items: flex-start;
        gap: 14px !important;
        padding: 17px 18px !important;
        border-radius: 7px !important;
        box-shadow: 0 2px 8px rgba(23, 43, 77, 0.04) !important;
        transition: border-color 140ms ease, background-color 140ms ease;
    }

    .notifications-page__card--unread {
        border: 1px solid #a8cce8 !important;
        box-shadow: inset 3px 0 #287bb7, 0 2px 8px rgba(23, 43, 77, 0.045) !important;
        background: #fbfdff !important;
    }

    .notifications-page__card--read {
        border: 1px solid #dce3ec !important;
        background: #ffffff !important;
    }

    .notifications-page__notification-icon {
        display: flex;
        width: 40px !important;
        height: 40px !important;
        flex: 0 0 auto;
        align-items: center;
        justify-content: center;
        border-radius: 7px !important;
        color: #1769aa;
    }

    .notifications-page__card--read .notifications-page__notification-icon {
        color: #718198;
    }

    .notifications-page__content {
        min-width: 0;
    }

    .notifications-page__title-row {
        align-items: flex-start;
    }

    .notifications-page__notification-title {
        min-width: 0;
        color: #172b4d !important;
        font-size: 14px;
        font-weight: 700 !important;
        line-height: 1.4;
    }

    .notifications-page__status {
        display: inline-flex;
        flex: 0 0 auto;
        align-items: center;
        gap: 4px;
        padding: 4px 7px;
        border: 1px solid transparent;
        border-radius: 4px;
        font-size: 9px;
        font-weight: 750;
        line-height: 1;
        white-space: nowrap;
    }

    .notifications-page__status--unread {
        border-color: #c7dfef;
        color: #155b8e !important;
        background: #eaf4fb !important;
    }

    .notifications-page__status--read {
        border-color: #e1e7ee;
        color: #66768b;
        background: #f5f7fa;
    }

    .notifications-page__message {
        margin: 6px 0 10px !important;
        color: #526581 !important;
        font-size: 13px;
        line-height: 1.55 !important;
        overflow-wrap: anywhere;
    }

    .notifications-page__meta-row {
        flex-wrap: wrap;
        gap: 10px;
    }

    .notifications-page__timestamp {
        color: #8190a4 !important;
        font-size: 11px;
    }

    .notifications-page__mark-read {
        display: inline-flex;
        min-height: 30px;
        align-items: center;
        gap: 5px;
        padding: 0 8px;
        border: 1px solid #d7e5f0;
        border-radius: 5px;
        color: #1769aa !important;
        background: #f5fafe;
        font-size: 11px;
        font-weight: 650 !important;
        cursor: pointer;
    }

    .notifications-page__mark-read:hover {
        border-color: #b4d0e4;
        background: #eaf4fb;
    }

    .notifications-page__spinner {
        animation: notifications-spin 0.9s linear infinite;
    }

    @keyframes notifications-spin {
        to { transform: rotate(360deg); }
    }

    @media (max-width: 640px) {
        .notifications-page {
            padding: 22px 16px !important;
        }

        .notifications-page__header {
            align-items: flex-start !important;
            flex-direction: column;
            gap: 15px;
            margin-bottom: 20px !important;
        }

        .notifications-page__refresh {
            width: 100%;
        }

        .notifications-page__card {
            gap: 11px !important;
            padding: 14px !important;
        }

        .notifications-page__notification-icon {
            width: 36px !important;
            height: 36px !important;
        }

        .notifications-page__title-row,
        .notifications-page__meta-row {
            gap: 8px !important;
        }

        .notifications-page__meta-row {
            align-items: flex-start !important;
            flex-direction: column;
        }

        .notifications-page__mark-read {
            align-self: flex-start;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .notifications-page *,
        .notifications-page *::before,
        .notifications-page *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
        }
    }
`;

export default Notifications;