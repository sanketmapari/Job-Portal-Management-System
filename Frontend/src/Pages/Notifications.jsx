
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Notifications.css";

function Notifications() {

    const navigate = useNavigate();

    const [notifications, setNotifications] = useState([]);
    const [filter, setFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {

        let ignore = false;

        async function loadNotifications() {
            try {
                const response = await API.get("/notifications/my");

                if (!ignore) {
                    setNotifications(response.data);
                }
            } catch (error) {
                if (!ignore) {
                    setMessage(
                        error.response?.data?.message ||
                        "Unable to load notifications."
                    );
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        loadNotifications();

        return () => {
            ignore = true;
        };

    }, []);

    const markAsRead = async (id) => {
        try {
            const response = await API.put(
                `/notifications/${id}/read`
            );

            setNotifications((previous) =>
                previous.map((notification) =>
                    notification.id === id
                        ? response.data
                        : notification
                )
            );
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to mark notification as read."
            );
        }
    };

    const markAllAsRead = async () => {
        try {
            await API.put("/notifications/read-all");

            setNotifications((previous) =>
                previous.map((notification) => ({
                    ...notification,
                    read: true
                }))
            );
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to mark all as read."
            );
        }
    };

    const deleteNotification = async (id) => {

        if (!window.confirm("Delete this notification?")) {
            return;
        }

        try {
            await API.delete(`/notifications/${id}`);

            setNotifications((previous) =>
                previous.filter(
                    (notification) => notification.id !== id
                )
            );
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to delete notification."
            );
        }
    };

    const unreadCount = notifications.filter(
        (notification) => !notification.read
    ).length;

    const filteredNotifications =
        filter === "UNREAD"
            ? notifications.filter(
                (notification) => !notification.read
            )
            : notifications;

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };

    return (
        <div className="notifications-container">

            <nav className="notifications-navbar">

                <h2>JobPortal</h2>

                <div className="notifications-nav-links">

                    <button onClick={() =>
                        navigate("/jobseeker-dashboard")
                    }>
                        Dashboard
                    </button>

                    <button onClick={handleLogout}>
                        Logout
                    </button>

                </div>

            </nav>

            <div className="notifications-content">

                <div className="notifications-header">

                    <div>
                        <h1>My Notifications</h1>

                        <p>
                            You have {unreadCount} unread notification(s).
                        </p>
                    </div>

                    <button
                        className="mark-all-btn"
                        onClick={markAllAsRead}
                        disabled={unreadCount === 0}
                    >
                        Mark All as Read
                    </button>

                </div>

                <div className="notification-filters">

                    <button
                        className={filter === "ALL" ? "active" : ""}
                        onClick={() => setFilter("ALL")}
                    >
                        All ({notifications.length})
                    </button>

                    <button
                        className={filter === "UNREAD" ? "active" : ""}
                        onClick={() => setFilter("UNREAD")}
                    >
                        Unread ({unreadCount})
                    </button>

                </div>

                {loading && (
                    <p className="notification-message">
                        Loading notifications...
                    </p>
                )}

                {!loading && message && (
                    <p className="notification-error">
                        {message}
                    </p>
                )}

                {!loading && !message &&
                    filteredNotifications.length === 0 && (
                        <div className="empty-notifications">
                            <h3>No Notifications</h3>
                            <p>
                                You don't have any
                                {filter === "UNREAD" ? " unread" : ""}
                                {" "}notifications right now.
                            </p>
                        </div>
                    )
                }

                {!loading && filteredNotifications.map(
                    (notification) => (

                        <div
                            className={`notification-card ${
                                notification.read ? "read" : "unread"
                            }`}
                            key={notification.id}
                        >

                            <div className="notification-details">

                                <div className="notification-title">

                                    <h3>Notification</h3>

                                    {!notification.read && (
                                        <span className="unread-badge">
                                            New
                                        </span>
                                    )}

                                </div>

                                <p>{notification.message}</p>

                                <small>
                                    {notification.createdAt
                                        ? new Date(
                                            notification.createdAt
                                        ).toLocaleString()
                                        : ""}
                                </small>

                            </div>

                            <div className="notification-actions">

                                {!notification.read && (
                                    <button
                                        className="read-btn"
                                        onClick={() =>
                                            markAsRead(notification.id)
                                        }
                                    >
                                        Mark as Read
                                    </button>
                                )}

                                <button
                                    className="delete-notification-btn"
                                    onClick={() =>
                                        deleteNotification(
                                            notification.id
                                        )
                                    }
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    )
                )}

            </div>

        </div>
    );
}

export default Notifications;
