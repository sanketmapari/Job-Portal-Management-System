
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./MyApplications.css";

function MyApplications() {
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    // Fetch Applications
    useEffect(() => {
        let ignore = false;

        const loadApplications = async () => {
            try {
                const response = await API.get("/applications/my");

                if (!ignore) {
                    setApplications(
                        Array.isArray(response.data)
                            ? response.data
                            : []
                    );

                    setError("");
                }

            } catch (error) {
                console.error("Fetch Applications Error:", error);

                if (!ignore) {
                    if (error.response?.status === 401) {
                        setError("Please login first.");
                    } else if (error.response?.status === 403) {
                        setError("Access Denied!");
                    } else {
                        setError("Unable to load applications.");
                    }
                }

            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadApplications();

        return () => {
            ignore = true;
        };
    }, []);

    // Retry Applications
    const fetchApplications = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/applications/my");

            setApplications(
                Array.isArray(response.data)
                    ? response.data
                    : []
            );

        } catch (error) {
            console.error("Fetch Applications Error:", error);

            if (error.response?.status === 401) {
                setError("Please login first.");
            } else if (error.response?.status === 403) {
                setError("Access Denied!");
            } else {
                setError("Unable to load applications.");
            }

        } finally {
            setLoading(false);
        }
    };

    // Delete Application
    const handleDelete = async (applicationId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(applicationId);

            await API.delete(`/applications/my/${applicationId}`);

            setApplications((previous) =>
                previous.filter(
                    (application) =>
                        application.applicationId !== applicationId
                )
            );

            alert("Application deleted successfully!");

        } catch (error) {
            console.error("Delete Application Error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to delete application."
            );

        } finally {
            setDeletingId(null);
        }
    };

    // View Application History
    const handleHistory = (application) => {
        navigate(
            `/application-history/${application.applicationId}`,
            {
                state: {
                    jobTitle: application.jobTitle,
                    companyName: application.companyName
                }
            }
        );
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");

        navigate("/login");
    };

    // Format Date
    const formatDate = (date) => {
        if (!date) return "Not available";

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) {
            return "Not available";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    // Status Class
    const getStatusClass = (status) => {
        return (status || "pending")
            .toLowerCase()
            .replace(/\s+/g, "_");
    };

    return (
        <div className="my-applications-container">

            {/* Navbar */}
            <nav className="applications-navbar">

                <h2
                    className="applications-brand"
                    onClick={() =>
                        navigate("/jobseeker-dashboard")
                    }
                >
                    <span>Job</span>Portal
                </h2>

                <div className="applications-nav-links">

                    <button
                        className="applications-dashboard-btn"
                        onClick={() =>
                            navigate("/jobseeker-dashboard")
                        }
                    >
                        Dashboard
                    </button>

                    <button
                        className="applications-logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </nav>

            {/* Main Content */}
            <main className="applications-content">

                <div className="applications-heading">

                    <div>
                        <span className="applications-subtitle">
                            JOB SEEKER DASHBOARD
                        </span>

                        <h1>My Applications</h1>

                        <p>
                            Track and manage all your job applications
                            in one place.
                        </p>
                    </div>

                    <button
                        className="browse-more-btn"
                        onClick={() => navigate("/browse-jobs")}
                    >
                        + Browse More Jobs
                    </button>

                </div>

                {/* Total Applications */}
                {!loading && !error && (
                    <div className="applications-summary">

                        <div className="summary-icon">
                            <span>📋</span>
                        </div>

                        <div>
                            <h3>{applications.length}</h3>
                            <p>Total Applications</p>
                        </div>

                    </div>
                )}

                {/* Loading */}
                {loading && (
                    <div className="applications-loading">

                        <div className="applications-spinner"></div>

                        <h3>Loading Applications...</h3>

                        <p>
                            Please wait while we fetch your applications.
                        </p>

                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="application-error">

                        <div className="error-icon">!</div>

                        <h2>Something went wrong</h2>

                        <p>{error}</p>

                        <button onClick={fetchApplications}>
                            Try Again
                        </button>

                    </div>
                )}

                {/* Applications List */}
                {!loading && !error && (
                    <>
                        {applications.length === 0 ? (

                            <div className="no-applications">

                                <div className="empty-icon">
                                    📂
                                </div>

                                <h2>No Applications Found</h2>

                                <p>
                                    You haven't applied for any jobs yet.
                                    Start exploring opportunities today.
                                </p>

                                <button
                                    onClick={() =>
                                        navigate("/browse-jobs")
                                    }
                                >
                                    Explore Jobs
                                </button>

                            </div>

                        ) : (

                            <div className="applications-section">

                                <div className="applications-section-heading">

                                    <h2>Applied Jobs</h2>

                                    <span>
                                        {applications.length} Applications
                                    </span>

                                </div>

                                <div className="applications-grid">

                                    {applications.map((application) => (

                                        <div
                                            className="application-card"
                                            key={application.applicationId}
                                        >

                                            {/* Card Header */}
                                            <div className="application-card-header">

                                                <div className="application-company-icon">
                                                    {application.companyName
                                                        ? application.companyName
                                                            .charAt(0)
                                                            .toUpperCase()
                                                        : "C"}
                                                </div>

                                                <span
                                                    className={`status-badge ${getStatusClass(
                                                        application.status
                                                    )}`}
                                                >
                                                    {application.status || "PENDING"}
                                                </span>

                                            </div>

                                            {/* Job Details */}
                                            <div className="application-job-details">

                                                <h2>
                                                    {application.jobTitle ||
                                                        "Job Title Not Available"}
                                                </h2>

                                                <h4>
                                                    {application.companyName ||
                                                        "Company Not Available"}
                                                </h4>

                                            </div>

                                            {/* Application Information */}
                                            <div className="application-info">

                                                <p>
                                                    <span>📍</span>
                                                    <strong>Location:</strong>
                                                    {application.location ||
                                                        "Not specified"}
                                                </p>

                                                <p>
                                                    <span>📅</span>
                                                    <strong>Applied:</strong>
                                                    {formatDate(
                                                        application.appliedAt
                                                    )}
                                                </p>

                                                <p>
                                                    <span>🆔</span>
                                                    <strong>Application ID:</strong>
                                                    #{application.applicationId}
                                                </p>

                                            </div>

                                            {/* Action Buttons */}
                                            <div className="application-card-actions">

                                                <button
                                                    className="history-btn"
                                                    onClick={() =>
                                                        handleHistory(application)
                                                    }
                                                >
                                                    View History
                                                </button>

                                                <button
                                                    className="delete-application-btn"
                                                    onClick={() =>
                                                        handleDelete(
                                                            application.applicationId
                                                        )
                                                    }
                                                    disabled={
                                                        deletingId ===
                                                        application.applicationId
                                                    }
                                                >
                                                    {deletingId ===
                                                    application.applicationId
                                                        ? "Deleting..."
                                                        : "Delete"}
                                                </button>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        )}
                    </>
                )}

            </main>

            {/* Footer */}
            <footer className="applications-footer">

                <p>
                    © {new Date().getFullYear()} JobPortal.
                    All rights reserved.
                </p>

            </footer>

        </div>
    );
}

export default MyApplications;
