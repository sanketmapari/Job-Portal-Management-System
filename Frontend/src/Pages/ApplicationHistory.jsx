
import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import API from "../services/api";
import "./ApplicationHistory.css";

function ApplicationHistory() {
    const { applicationId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const jobTitle = location.state?.jobTitle || "Application";
    const companyName = location.state?.companyName || "";

    useEffect(() => {
        let ignore = false;

        const loadHistory = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await API.get(
                    `/applications/${applicationId}/history`
                );

                if (!ignore) {
                    setHistory(
                        Array.isArray(response.data) ? response.data : []
                    );
                }
            } catch (error) {
                console.error("History Error:", error);

                if (!ignore) {
                    if (error.response?.status === 401) {
                        setError("Please login first.");
                    } else if (error.response?.status === 403) {
                        setError(
                            "You are not authorized to view this history."
                        );
                    } else {
                        setError(
                            error.response?.data?.message ||
                            "Unable to load application history."
                        );
                    }
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadHistory();

        return () => {
            ignore = true;
        };
    }, [applicationId]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };

    const formatDate = (date) => {
        if (!date) return "Date not available";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date not available";
        }

        return parsedDate.toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const getStatusClass = (status) => {
        return status?.toLowerCase().replace(/\s+/g, "_") || "default";
    };

    return (
        <div className="history-container">

            {/* NAVBAR */}
            <nav className="history-navbar">
                <div className="history-brand">
                    <div className="history-brand-icon">J</div>
                    <h2>JobPortal</h2>
                </div>

                <div className="history-nav-actions">
                    <button
                        className="history-nav-btn"
                        onClick={() => navigate("/my-applications")}
                    >
                        My Applications
                    </button>

                    <button
                        className="history-logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </nav>

            {/* MAIN CONTENT */}
            <main className="history-content">

                <button
                    className="history-back-btn"
                    onClick={() => navigate("/my-applications")}
                >
                    <span>←</span> Back to Applications
                </button>

                {/* PAGE HEADING */}
                <div className="history-page-heading">
                    <div>
                        <span className="history-eyebrow">
                            APPLICATION TRACKING
                        </span>

                        <h1>Application History</h1>

                        <p>
                            Track the progress and status updates of your
                            job application.
                        </p>
                    </div>

                    <div className="history-heading-icon">
                        <span>↗</span>
                    </div>
                </div>

                {/* APPLICATION INFORMATION */}
                <section className="history-info-card">

                    <div className="history-info-main">
                        <div className="history-job-icon">
                            {jobTitle.charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <span className="history-info-label">
                                JOB POSITION
                            </span>

                            <h2>{jobTitle}</h2>

                            {companyName && (
                                <p>{companyName}</p>
                            )}
                        </div>
                    </div>

                    <div className="history-application-number">
                        <span>APPLICATION ID</span>
                        <strong>#{applicationId}</strong>
                    </div>

                </section>

                {/* TIMELINE */}
                <section className="history-card">

                    <div className="history-card-header">
                        <div>
                            <h2>Application Timeline</h2>
                            <p>
                                Your application status update history
                            </p>
                        </div>

                        <div className="history-update-count">
                            {history.length} Updates
                        </div>
                    </div>

                    {loading && (
                        <div className="history-loading">
                            <div className="history-spinner"></div>
                            <h3>Loading application history...</h3>
                            <p>Please wait while we fetch your updates.</p>
                        </div>
                    )}

                    {!loading && error && (
                        <div className="history-error">
                            <div className="history-error-icon">!</div>

                            <h3>Unable to load history</h3>
                            <p>{error}</p>

                            <button
                                onClick={() => window.location.reload()}
                            >
                                Try Again
                            </button>
                        </div>
                    )}

                    {!loading && !error && history.length === 0 && (
                        <div className="history-empty">
                            <div className="history-empty-icon">◷</div>
                            <h3>No status updates yet</h3>
                            <p>
                                Your application status updates will
                                appear here when available.
                            </p>
                        </div>
                    )}

                    {!loading && !error && history.length > 0 && (
                        <div className="history-timeline">

                            {history.map((item, index) => (
                                <div
                                    className="history-timeline-item"
                                    key={item.id ?? index}
                                >
                                    <div className="history-timeline-marker">
                                        <div className="history-timeline-dot">
                                            ✓
                                        </div>
                                    </div>

                                    <div className="history-timeline-content">

                                        <div className="history-event-top">
                                            <span
                                                className={`history-status ${getStatusClass(item.status)}`}
                                            >
                                                {item.status || "Unknown"}
                                            </span>

                                            <span className="history-event-number">
                                                UPDATE {index + 1}
                                            </span>
                                        </div>

                                        <h3>
                                            {item.status === "ACCEPTED"
                                                ? "Application Accepted"
                                                : item.status === "REJECTED"
                                                ? "Application Rejected"
                                                : item.status === "UNDER_REVIEW"
                                                ? "Application Under Review"
                                                : item.status === "PENDING"
                                                ? "Application Submitted"
                                                : "Application Status Updated"}
                                        </h3>

                                        <p className="history-event-description">
                                            {item.status === "ACCEPTED"
                                                ? "Your application has been accepted."
                                                : item.status === "REJECTED"
                                                ? "Your application has been rejected."
                                                : item.status === "UNDER_REVIEW"
                                                ? "Your application is currently being reviewed."
                                                : item.status === "PENDING"
                                                ? "Your application is waiting for review."
                                                : "Your application status has been updated."}
                                        </p>

                                        <div className="history-event-date">
                                            <span>◷</span>
                                            {formatDate(item.changedAt)}
                                        </div>

                                    </div>
                                </div>
                            ))}

                        </div>
                    )}

                </section>

                <div className="history-footer-note">
                    <span>ⓘ</span>
                    Application updates are displayed according to the
                    status history recorded by the system.
                </div>

            </main>
        </div>
    );
}

export default ApplicationHistory;
