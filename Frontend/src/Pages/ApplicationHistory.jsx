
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
                const response = await API.get(
                    `/applications/${applicationId}/history`
                );

                if (!ignore) {
                    setHistory(
                        Array.isArray(response.data)
                            ? response.data
                            : []
                    );
                    setError("");
                }
            } catch (error) {
                console.error("History Error:", error);

                if (!ignore) {
                    if (error.response?.status === 401) {
                        setError("Please login first.");
                    } else if (error.response?.status === 403) {
                        setError("You are not authorized to view this history.");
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

        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    const getStatusClass = (status) => {
        return status?.toLowerCase().replace(/\s+/g, "_") || "";
    };

    return (
        <div className="history-container">

            <nav className="history-navbar">
                <h2>JobPortal</h2>

                <div>
                    <button onClick={() => navigate("/my-applications")}>
                        My Applications
                    </button>

                    <button onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </nav>

            <div className="history-content">

                <button
                    className="back-btn"
                    onClick={() => navigate("/my-applications")}
                >
                    ← Back to Applications
                </button>

                <h1>Application Status History</h1>

                <h3>{jobTitle}</h3>

                {companyName && <p>{companyName}</p>}

                <p className="application-id">
                    Application ID: {applicationId}
                </p>

                {loading && <h3>Loading History...</h3>}

                {!loading && error && (
                    <div className="history-error">
                        <p>{error}</p>

                        <button onClick={() => window.location.reload()}>
                            Try Again
                        </button>
                    </div>
                )}

                {!loading && !error && (
                    <div className="history-card">

                        <h2>Status Timeline</h2>

                        {history.length === 0 ? (
                            <p>No status history available.</p>
                        ) : (
                            <div className="timeline">

                                {history.map((item) => (
                                    <div
                                        className="timeline-item"
                                        key={item.id}
                                    >
                                        <div className="timeline-dot"></div>

                                        <div className="timeline-details">
                                            <span
                                                className={`history-status ${getStatusClass(item.status)}`}
                                            >
                                                {item.status}
                                            </span>

                                            <p>
                                                Status updated on:
                                            </p>

                                            <strong>
                                                {formatDate(item.changedAt)}
                                            </strong>
                                        </div>
                                    </div>
                                ))}

                            </div>
                        )}

                    </div>
                )}

            </div>
        </div>
    );
}

export default ApplicationHistory;
