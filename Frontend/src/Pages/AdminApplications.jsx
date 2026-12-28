
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Admin.css";

function AdminApplications() {
    const [applications, setApplications] = useState([]);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);
    const [refreshKey, setRefreshKey] = useState(0);
    const [updatingId, setUpdatingId] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    // LOAD APPLICATIONS
    useEffect(() => {
        let isMounted = true;

        const loadApplications = async () => {
            try {
                setLoading(true);

                const response = await API.get("/admin/applications");

                if (isMounted) {
                    setApplications(
                        Array.isArray(response.data) ? response.data : []
                    );
                    setMessage("");
                    setMessageType("");
                }
            } catch {
                if (isMounted) {
                    setMessage("Unable to load applications.");
                    setMessageType("error");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadApplications();

        return () => {
            isMounted = false;
        };
    }, [refreshKey]);

    // UPDATE APPLICATION STATUS
    const updateStatus = async (id, status) => {
        try {
            setUpdatingId(id);

            await API.put(
                `/admin/applications/${id}/status`,
                { status }
            );

            setApplications(prev =>
                prev.map(app =>
                    app.applicationId === id
                        ? { ...app, status }
                        : app
                )
            );

            setMessage("Application status updated successfully.");
            setMessageType("success");
        } catch {
            setMessage("Unable to update application status.");
            setMessageType("error");

            setRefreshKey(prev => prev + 1);
        } finally {
            setUpdatingId(null);
        }
    };

    // DELETE APPLICATION
    const deleteApplication = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(id);

            await API.delete(`/admin/applications/${id}`);

            setApplications(prev =>
                prev.filter(app => app.applicationId !== id)
            );

            setMessage("Application deleted successfully.");
            setMessageType("success");
        } catch {
            setMessage("Unable to delete application.");
            setMessageType("error");
        } finally {
            setDeletingId(null);
        }
    };

    // LOGOUT
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        window.location.href = "/login";
    };

    // SEARCH AND FILTER
    const filteredApplications = useMemo(() => {
        return applications.filter(app => {
            const searchValue = search.toLowerCase();

            const matchesSearch =
                String(app.applicationId || "")
                    .toLowerCase().includes(searchValue) ||
                (app.jobTitle || "")
                    .toLowerCase().includes(searchValue) ||
                (app.jobSeekerName || "")
                    .toLowerCase().includes(searchValue) ||
                (app.email || "")
                    .toLowerCase().includes(searchValue) ||
                (app.companyName || "")
                    .toLowerCase().includes(searchValue) ||
                (app.employerName || "")
                    .toLowerCase().includes(searchValue);

            const matchesStatus =
                statusFilter === "ALL" ||
                app.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [applications, search, statusFilter]);

    // STATUS COUNTS
    const pendingCount = applications.filter(
        app => app.status === "PENDING"
    ).length;

    const reviewCount = applications.filter(
        app => app.status === "UNDER_REVIEW"
    ).length;

    const acceptedCount = applications.filter(
        app => app.status === "ACCEPTED"
    ).length;

    const rejectedCount = applications.filter(
        app => app.status === "REJECTED"
    ).length;

    // STATUS CLASS
    const getStatusClass = (status) => {
        switch (status) {
            case "PENDING":
                return "status-pending";

            case "UNDER_REVIEW":
                return "status-review";

            case "ACCEPTED":
                return "status-accepted";

            case "REJECTED":
                return "status-rejected";

            default:
                return "";
        }
    };

    return (
        <div className="admin-container">

            {/* ADMIN NAVBAR */}
            <nav className="admin-navbar">

                <Link to="/admin-dashboard" className="admin-brand">
                    Job<span>Portal</span>
                </Link>

                <div className="admin-nav-links">

                    <Link to="/admin-dashboard">
                        Dashboard
                    </Link>

                    <Link to="/admin-users">
                        Users
                    </Link>

                    <Link to="/admin-jobs">
                        Jobs
                    </Link>

                    <Link
                        to="/admin-applications"
                        className="admin-nav-active"
                    >
                        Applications
                    </Link>

                    <Link to="/create-employer">
                        Create Employer
                    </Link>

                    <button onClick={handleLogout}>
                        Logout
                    </button>

                </div>

            </nav>

            <main className="admin-content">

                {/* PAGE HEADER */}
                <div className="admin-users-header">

                    <div>
                        <p className="admin-users-label">
                            ADMINISTRATION
                        </p>

                        <h1>
                            Manage Applications
                        </h1>

                        <p>
                            Monitor job applications and manage applicant status.
                        </p>
                    </div>

                    <div className="admin-users-header-icon">
                        <span>📄</span>
                    </div>

                </div>

                {/* SUMMARY CARDS */}
                <div className="admin-user-summary">

                    <div className="admin-user-summary-card">
                        <div className="admin-user-summary-icon summary-blue">
                            📋
                        </div>

                        <div>
                            <p>Total Applications</p>
                            <h2>{applications.length}</h2>
                        </div>
                    </div>

                    <div className="admin-user-summary-card">
                        <div className="admin-user-summary-icon summary-orange">
                            ⏳
                        </div>

                        <div>
                            <p>Pending</p>
                            <h2>{pendingCount}</h2>
                        </div>
                    </div>

                    <div className="admin-user-summary-card">
                        <div className="admin-user-summary-icon summary-purple">
                            🔍
                        </div>

                        <div>
                            <p>Under Review</p>
                            <h2>{reviewCount}</h2>
                        </div>
                    </div>

                    <div className="admin-user-summary-card">
                        <div className="admin-user-summary-icon summary-green">
                            ✓
                        </div>

                        <div>
                            <p>Accepted</p>
                            <h2>{acceptedCount}</h2>
                        </div>
                    </div>

                    <div className="admin-user-summary-card">
                        <div className="admin-user-summary-icon summary-red">
                            ✕
                        </div>

                        <div>
                            <p>Rejected</p>
                            <h2>{rejectedCount}</h2>
                        </div>
                    </div>

                </div>

                {/* APPLICATIONS SECTION */}
                <section className="admin-users-section">

                    <div className="admin-users-section-heading">

                        <div>
                            <h2>All Applications</h2>
                            <p>
                                Review applicants and update their application status.
                            </p>
                        </div>

                        <button
                            className="admin-refresh-btn"
                            onClick={() => setRefreshKey(prev => prev + 1)}
                            disabled={loading}
                        >
                            ↻ Refresh
                        </button>

                    </div>

                    {/* SEARCH AND FILTER */}
                    <div className="admin-users-toolbar">

                        <div className="admin-users-search">

                            <span>🔍</span>

                            <input
                                type="text"
                                placeholder="Search job, applicant, email, company..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />

                        </div>

                        <select
                            className="admin-users-filter"
                            value={statusFilter}
                            onChange={e => setStatusFilter(e.target.value)}
                        >
                            <option value="ALL">All Status</option>
                            <option value="PENDING">Pending</option>
                            <option value="UNDER_REVIEW">Under Review</option>
                            <option value="ACCEPTED">Accepted</option>
                            <option value="REJECTED">Rejected</option>
                        </select>

                    </div>

                    {/* MESSAGE */}
                    {message && (
                        <div className={`admin-users-message ${messageType}`}>
                            {message}
                        </div>
                    )}

                    {/* LOADING */}
                    {loading ? (

                        <div className="admin-users-loading">
                            <div className="admin-spinner"></div>
                            <p>Loading applications...</p>
                        </div>

                    ) : (

                        <div className="admin-table-wrapper">

                            <table className="admin-table admin-applications-table">

                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Job Details</th>
                                        <th>Applicant</th>
                                        <th>Contact</th>
                                        <th>Company</th>
                                        <th>Employer</th>
                                        <th>Status</th>
                                        <th>Applied At</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {filteredApplications.map(app => (

                                        <tr key={app.applicationId}>

                                            <td>
                                                <span className="admin-user-id">
                                                    #{app.applicationId}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="admin-application-job">
                                                    <strong>
                                                        {app.jobTitle || "N/A"}
                                                    </strong>
                                                </div>
                                            </td>

                                            <td>
                                                <div className="admin-applicant-details">
                                                    <div className="admin-applicant-avatar">
                                                        {(app.jobSeekerName || "U")
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </div>

                                                    <strong>
                                                        {app.jobSeekerName || "N/A"}
                                                    </strong>
                                                </div>
                                            </td>

                                            <td>
                                                <div className="admin-contact-details">
                                                    <span>{app.email || "N/A"}</span>
                                                    <small>{app.phone || "N/A"}</small>
                                                </div>
                                            </td>

                                            <td>
                                                {app.companyName || "Not Available"}
                                            </td>

                                            <td>
                                                {app.employerName || "N/A"}
                                            </td>

                                            <td>
                                                <div className="admin-status-cell">

                                                    <span className={`admin-application-status ${getStatusClass(app.status)}`}>
                                                        {(app.status || "UNKNOWN").replace("_", " ")}
                                                    </span>

                                                    <select
                                                        className="admin-status-select"
                                                        value={app.status || "PENDING"}
                                                        disabled={updatingId === app.applicationId}
                                                        onChange={e =>
                                                            updateStatus(
                                                                app.applicationId,
                                                                e.target.value
                                                            )
                                                        }
                                                    >
                                                        <option value="PENDING">
                                                            PENDING
                                                        </option>

                                                        <option value="UNDER_REVIEW">
                                                            UNDER REVIEW
                                                        </option>

                                                        <option value="ACCEPTED">
                                                            ACCEPTED
                                                        </option>

                                                        <option value="REJECTED">
                                                            REJECTED
                                                        </option>

                                                    </select>

                                                    {updatingId === app.applicationId && (
                                                        <small>Updating...</small>
                                                    )}

                                                </div>
                                            </td>

                                            <td>
                                                <span className="admin-applied-date">
                                                    {app.appliedAt
                                                        ? new Date(app.appliedAt).toLocaleString()
                                                        : "N/A"}
                                                </span>
                                            </td>

                                            <td>
                                                <button
                                                    className="admin-delete-btn"
                                                    disabled={deletingId === app.applicationId}
                                                    onClick={() =>
                                                        deleteApplication(app.applicationId)
                                                    }
                                                >
                                                    {deletingId === app.applicationId
                                                        ? "Deleting..."
                                                        : "Delete"}
                                                </button>
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                            {/* EMPTY STATE */}
                            {filteredApplications.length === 0 && (
                                <div className="admin-users-empty">
                                    <span>📄</span>
                                    <h3>No Applications Found</h3>
                                    <p>
                                        {search || statusFilter !== "ALL"
                                            ? "Try changing your search or filter."
                                            : "There are currently no applications."}
                                    </p>
                                </div>
                            )}

                            <div className="admin-users-table-footer">
                                Showing {filteredApplications.length} of {applications.length} applications
                            </div>

                        </div>

                    )}

                </section>

            </main>

        </div>
    );
}

export default AdminApplications;
