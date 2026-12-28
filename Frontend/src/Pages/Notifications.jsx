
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
    const [messageType, setMessageType] = useState("error");
    const [processingId, setProcessingId] = useState(null);
    const [markingAll, setMarkingAll] = useState(false);

    // Fetch Notifications
    useEffect(() => {
        let ignore = false;

        const loadNotifications = async () => {
            try {
                const response = await API.get("/notifications/my");

                if (!ignore) {
                    setNotifications(
                        Array.isArray(response.data) ? response.data : []
                    );
                }
            } catch (error) {
                if (!ignore) {
                    setMessage(
                        error.response?.data?.message ||
                        "Unable to load notifications."
                    );
                    setMessageType("error");
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadNotifications();

        return () => {
            ignore = true;
        };
    }, []);

    // Mark Single Notification as Read
    const markAsRead = async (id) => {
        try {
            setProcessingId(id);
            setMessage("");

            const response = await API.put(
                `/notifications/${id}/read`
            );

            setNotifications((previous) =>
                previous.map((notification) =>
                    Number(notification.id) === Number(id)
                        ? response.data
                        : notification
                )
            );

            setMessage("Notification marked as read.");
            setMessageType("success");
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to mark notification as read."
            );
            setMessageType("error");
        } finally {
            setProcessingId(null);
        }
    };

    // Mark All as Read
    const markAllAsRead = async () => {
        try {
            setMarkingAll(true);
            setMessage("");

            await API.put("/notifications/read-all");

            setNotifications((previous) =>
                previous.map((notification) => ({
                    ...notification,
                    read: true
                }))
            );

            setMessage("All notifications marked as read.");
            setMessageType("success");
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to mark all as read."
            );
            setMessageType("error");
        } finally {
            setMarkingAll(false);
        }
    };

    // Delete Notification
    const deleteNotification = async (id) => {
        if (!window.confirm("Are you sure you want to delete this notification?")) {
            return;
        }

        try {
            setProcessingId(id);
            setMessage("");

            await API.delete(`/notifications/${id}`);

            setNotifications((previous) =>
                previous.filter(
                    (notification) =>
                        Number(notification.id) !== Number(id)
                )
            );

            setMessage("Notification deleted successfully.");
            setMessageType("success");
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to delete notification."
            );
            setMessageType("error");
        } finally {
            setProcessingId(null);
        }
    };

    // Unread Count
    const unreadCount = notifications.filter(
        (notification) => !notification.read
    ).length;

    // Filter Notifications
    const filteredNotifications =
        filter === "UNREAD"
            ? notifications.filter(
                (notification) => !notification.read
            )
            : notifications;

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };

    return (
        <div className="notifications-container">

            {/* Navbar */}
            <nav className="notifications-navbar">

                <div className="notifications-brand">
                    <span className="notifications-brand-icon">J</span>
                    <h2>Job Portal</h2>
                </div>

                <div className="notifications-nav-links">
                    <button
                        className="notification-dashboard-btn"
                        onClick={() => navigate("/jobseeker-dashboard")}
                    >
                        Dashboard
                    </button>

                    <button
                        className="notification-logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>

            </nav>

            {/* Main Content */}
            <main className="notifications-content">

                {/* Page Header */}
                <div className="notifications-header">

                    <div>
                        <span className="notification-eyebrow">
                            STAY UPDATED
                        </span>

                        <h1>My Notifications</h1>

                        <p>
                            Keep track of your job applications and
                            important updates.
                        </p>
                    </div>

                    <div className="notification-summary">
                        <div className="notification-summary-icon">
                            ♢
                        </div>

                        <div>
                            <h2>{unreadCount}</h2>
                            <span>Unread Notifications</span>
                        </div>
                    </div>

                </div>

                {/* Message */}
                {message && (
                    <div className={`notification-alert ${messageType}`}>
                        <span>
                            {messageType === "success" ? "✓" : "!"}
                        </span>
                        {message}
                    </div>
                )}

                {/* Filter Section */}
                <div className="notification-toolbar">

                    <div className="notification-filters">

                        <button
                            className={filter === "ALL" ? "active" : ""}
                            onClick={() => setFilter("ALL")}
                        >
                            All
                            <span>{notifications.length}</span>
                        </button>

                        <button
                            className={filter === "UNREAD" ? "active" : ""}
                            onClick={() => setFilter("UNREAD")}
                        >
                            Unread
                            <span>{unreadCount}</span>
                        </button>

                    </div>

                    <button
                        className="mark-all-btn"
                        onClick={markAllAsRead}
                        disabled={unreadCount === 0 || markingAll}
                    >
                        {markingAll ? "Updating..." : "✓ Mark All as Read"}
                    </button>

                </div>

                {/* Loading */}
                {loading && (
                    <div className="notification-loading">
                        <div className="notification-spinner"></div>
                        <h3>Loading Notifications...</h3>
                        <p>Please wait while we fetch your updates.</p>
                    </div>
                )}

                {/* Error */}
                {!loading && messageType === "error" && message && (
                    <div className="notification-error-state">
                        <h3>Unable to Load Notifications</h3>
                        <p>{message}</p>
                    </div>
                )}

                {/* Empty State */}
                {!loading && !message && filteredNotifications.length === 0 && (
                    <div className="empty-notifications">

                        <div className="empty-notification-icon">
                            ♧
                        </div>

                        <h2>
                            {filter === "UNREAD"
                                ? "No Unread Notifications"
                                : "No Notifications Yet"}
                        </h2>

                        <p>
                            {filter === "UNREAD"
                                ? "You're all caught up! You have no unread notifications."
                                : "You don't have any notifications right now. Check back later for updates."}
                        </p>

                        <button
                            onClick={() => navigate("/jobseeker-dashboard")}
                        >
                            Go to Dashboard
                        </button>

                    </div>
                )}

                {/* Notifications List */}
                {!loading && filteredNotifications.length > 0 && (
                    <div className="notifications-list">

                        {filteredNotifications.map((notification) => (
                            <article
                                className={`notification-card ${
                                    notification.read ? "read" : "unread"
                                }`}
                                key={notification.id}
                            >

                                <div className="notification-icon">
                                    {notification.read ? "✓" : "!"}
                                </div>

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
                                            : "Date not available"}
                                    </small>

                                </div>

                                <div className="notification-actions">

                                    {!notification.read && (
                                        <button
                                            className="read-btn"
                                            onClick={() =>
                                                markAsRead(notification.id)
                                            }
                                            disabled={
                                                processingId === notification.id
                                            }
                                        >
                                            {processingId === notification.id
                                                ? "Updating..."
                                                : "Mark as Read"}
                                        </button>
                                    )}

                                    <button
                                        className="delete-notification-btn"
                                        onClick={() =>
                                            deleteNotification(notification.id)
                                        }
                                        disabled={
                                            processingId === notification.id
                                        }
                                    >
                                        {processingId === notification.id
                                            ? "Please wait..."
                                            : "Delete"}
                                    </button>

                                </div>

                            </article>
                        ))}

                    </div>
                )}

            </main>

            {/* Footer */}
            <footer className="notifications-footer">
                <p>© 2026 Job Portal. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default Notifications;
