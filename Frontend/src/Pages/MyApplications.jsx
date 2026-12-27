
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

    const fetchApplications = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/applications/my");

            setApplications(
                Array.isArray(response.data) ? response.data : []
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

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };

    return (
        <div className="my-applications-container">

            <nav className="applications-navbar">
                <h2>JobPortal</h2>

                <div>
                    <button
                        onClick={() => navigate("/jobseeker-dashboard")}
                    >
                        Dashboard
                    </button>

                    <button onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </nav>

            <div className="applications-content">

                <h1>My Applications</h1>

                <p>Track all your job applications here.</p>

                {loading && <h3>Loading Applications...</h3>}

                {!loading && error && (
                    <div className="application-error">
                        <p>{error}</p>

                        <button onClick={fetchApplications}>
                            Try Again
                        </button>
                    </div>
                )}

                {!loading && !error && (
                    <>
                        <h3>
                            Total Applications: {applications.length}
                        </h3>

                        {applications.length === 0 ? (
                            <div className="no-applications">
                                <h2>No Applications Found</h2>

                                <p>
                                    You have not applied for any jobs yet.
                                </p>

                                <button
                                    onClick={() => navigate("/browse-jobs")}
                                >
                                    Browse Jobs
                                </button>
                            </div>
                        ) : (
                            <div className="applications-grid">

                                {applications.map((application) => (
                                    <div
                                        className="application-card"
                                        key={application.applicationId}
                                    >
                                        <h2>{application.jobTitle}</h2>

                                        <h4>
                                            {application.companyName ||
                                                "Company Not Available"}
                                        </h4>

                                        <p>
                                            <strong>Location:</strong>{" "}
                                            {application.location ||
                                                "Not specified"}
                                        </p>

                                        <p>
                                            <strong>Applied Date:</strong>{" "}
                                            {application.appliedAt
                                                ? new Date(
                                                    application.appliedAt
                                                ).toLocaleDateString()
                                                : "Not available"}
                                        </p>

                                        <p>
                                            <strong>Status:</strong>{" "}
                                            <span
                                                className={`status-badge ${
                                                    application.status
                                                        ?.toLowerCase()
                                                        .replace(/\s+/g, "_")
                                                }`}
                                            >
                                                {application.status}
                                            </span>
                                        </p>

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
                                                : "Delete Application"}
                                        </button>
                                    </div>
                                ))}

                            </div>
                        )}
                    </>
                )}

            </div>
        </div>
    );
}

export default MyApplications;
