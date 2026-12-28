
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Admin.css";

function AdminJobs() {
    const [jobs, setJobs] = useState([]);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [search, setSearch] = useState("");
    const [jobType, setJobType] = useState("ALL");
    const [loading, setLoading] = useState(true);
    const [refreshKey, setRefreshKey] = useState(0);
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const loadJobs = async () => {
            try {
                setLoading(true);

                const response = await API.get("/admin/jobs");

                if (isMounted) {
                    setJobs(Array.isArray(response.data) ? response.data : []);
                    setMessage("");
                    setMessageType("");
                }
            } catch {
                if (isMounted) {
                    setMessage("Unable to load jobs. Please try again.");
                    setMessageType("error");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadJobs();

        return () => {
            isMounted = false;
        };
    }, [refreshKey]);

    const deleteJob = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this job?"
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(id);

            await API.delete(`/admin/jobs/${id}`);

            setMessage("Job deleted successfully.");
            setMessageType("success");
            setRefreshKey(prev => prev + 1);
        } catch {
            setMessage("Unable to delete job. Please try again.");
            setMessageType("error");
        } finally {
            setDeletingId(null);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        window.location.href = "/login";
    };

    const filteredJobs = useMemo(() => {
        return jobs.filter((job) => {
            const searchValue = search.toLowerCase();

            const matchesSearch =
                String(job.id || "").toLowerCase().includes(searchValue) ||
                (job.title || "").toLowerCase().includes(searchValue) ||
                (job.companyName || "").toLowerCase().includes(searchValue) ||
                (job.location || "").toLowerCase().includes(searchValue) ||
                (job.employer?.name || "").toLowerCase().includes(searchValue);

            const matchesJobType =
                jobType === "ALL" ||
                (job.jobType || "").toLowerCase() === jobType.toLowerCase();

            return matchesSearch && matchesJobType;
        });
    }, [jobs, search, jobType]);

    const jobTypes = [
        ...new Set(
            jobs
                .map(job => job.jobType)
                .filter(Boolean)
        )
    ];

    return (
        <div className="admin-container">

            {/* ADMIN NAVBAR */}
            <nav className="admin-navbar">
                <Link to="/admin-dashboard" className="admin-brand">
                    Job<span>Portal</span>
                </Link>

                <div className="admin-nav-links">
                    <Link to="/admin-dashboard">Dashboard</Link>
                    <Link to="/admin-users">Users</Link>

                    <Link
                        to="/admin-jobs"
                        className="admin-nav-active"
                    >
                        Jobs
                    </Link>

                    <Link to="/admin-applications">Applications</Link>
                    <Link to="/create-employer">Create Employer</Link>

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
                            Manage Jobs
                        </h1>

                        <p>
                            View, search and manage all job postings.
                        </p>
                    </div>

                    <div className="admin-users-header-icon">
                        <span>💼</span>
                    </div>
                </div>

                {/* SUMMARY CARD */}
                <div className="admin-user-summary">
                    <div className="admin-user-summary-card">
                        <div className="admin-user-summary-icon summary-blue">
                            💼
                        </div>

                        <div>
                            <p>Total Jobs</p>
                            <h2>{jobs.length}</h2>
                        </div>
                    </div>

                    <div className="admin-user-summary-card">
                        <div className="admin-user-summary-icon summary-green">
                            📋
                        </div>

                        <div>
                            <p>Showing Jobs</p>
                            <h2>{filteredJobs.length}</h2>
                        </div>
                    </div>
                </div>

                {/* JOBS SECTION */}
                <section className="admin-users-section">

                    <div className="admin-users-section-heading">
                        <div>
                            <h2>All Job Postings</h2>
                            <p>Manage job details and remove unwanted postings.</p>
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
                                placeholder="Search by title, company, location..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <select
                            className="admin-users-filter"
                            value={jobType}
                            onChange={(e) => setJobType(e.target.value)}
                        >
                            <option value="ALL">All Job Types</option>

                            {jobTypes.map((type) => (
                                <option key={type} value={type}>
                                    {type}
                                </option>
                            ))}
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
                            <p>Loading jobs...</p>
                        </div>
                    ) : (
                        <div className="admin-table-wrapper">

                            <table className="admin-table admin-jobs-table">

                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Job Details</th>
                                        <th>Company</th>
                                        <th>Location</th>
                                        <th>Salary</th>
                                        <th>Job Type</th>
                                        <th>Employer</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredJobs.map((job) => (
                                        <tr key={job.id}>

                                            <td>
                                                <span className="admin-user-id">
                                                    #{job.id}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="admin-job-title">
                                                    <strong>
                                                        {job.title || "Untitled Job"}
                                                    </strong>
                                                    <small>
                                                        Job ID: {job.id}
                                                    </small>
                                                </div>
                                            </td>

                                            <td>
                                                {job.companyName || "Not Available"}
                                            </td>

                                            <td>
                                                📍 {job.location || "Not Available"}
                                            </td>

                                            <td>
                                                <strong>
                                                    {job.salary || "Not Available"}
                                                </strong>
                                            </td>

                                            <td>
                                                <span className="admin-job-type">
                                                    {job.jobType || "Not Specified"}
                                                </span>
                                            </td>

                                            <td>
                                                {job.employer?.name || "Not Available"}
                                            </td>

                                            <td>
                                                <button
                                                    className="admin-delete-btn"
                                                    onClick={() => deleteJob(job.id)}
                                                    disabled={deletingId === job.id}
                                                >
                                                    {deletingId === job.id
                                                        ? "Deleting..."
                                                        : "Delete"}
                                                </button>
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>

                            {filteredJobs.length === 0 && (
                                <div className="admin-users-empty">
                                    <span>💼</span>
                                    <h3>No Jobs Found</h3>
                                    <p>
                                        {search || jobType !== "ALL"
                                            ? "Try changing your search or filter."
                                            : "There are currently no job postings."}
                                    </p>
                                </div>
                            )}

                            <div className="admin-users-table-footer">
                                Showing {filteredJobs.length} of {jobs.length} jobs
                            </div>

                        </div>
                    )}

                </section>

            </main>

        </div>
    );
}

export default AdminJobs;
