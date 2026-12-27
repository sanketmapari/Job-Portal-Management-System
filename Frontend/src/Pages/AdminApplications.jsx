
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Admin.css";

function AdminApplications() {

    const [applications, setApplications] = useState([]);
    const [message, setMessage] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {

        let isMounted = true;

        const loadApplications = async () => {

            try {

                const response = await API.get("/admin/applications");

                if (isMounted) {
                    setApplications(response.data);
                    setMessage("");
                }

            } catch {

                if (isMounted) {
                    setMessage("Unable to load applications.");
                }

            }

        };

        loadApplications();

        return () => {
            isMounted = false;
        };

    }, [refreshKey]);

    const updateStatus = async (id, status) => {

        try {

            await API.put(
                `/admin/applications/${id}/status`,
                { status }
            );

            setMessage("Application status updated successfully.");
            setRefreshKey(prev => prev + 1);

        } catch {

            setMessage("Unable to update application status.");

        }

    };

    const deleteApplication = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmDelete) return;

        try {

            await API.delete(`/admin/applications/${id}`);

            setMessage("Application deleted successfully.");
            setRefreshKey(prev => prev + 1);

        } catch {

            setMessage("Unable to delete application.");

        }

    };

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");

        window.location.href = "/login";

    };

    return (

        <div className="admin-container">

            <nav className="admin-navbar">

                <h2>JobPortal Admin</h2>

                <div className="admin-nav-links">

                    <Link to="/admin-dashboard">Dashboard</Link>
                    <Link to="/admin-users">Users</Link>
                    <Link to="/admin-jobs">Jobs</Link>
                    <Link to="/admin-applications">Applications</Link>
                    <Link to="/create-employer">Create Employer</Link>

                    <button onClick={handleLogout}>
                        Logout
                    </button>

                </div>

            </nav>

            <main className="admin-content">

                <h1>Manage Applications</h1>

                {message && (
                    <p className="admin-message">{message}</p>
                )}

                <div className="admin-table-wrapper">

                    <table className="admin-table">

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Job Title</th>
                                <th>Job Seeker</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Company Name</th>
                                <th>Employer</th>
                                <th>Status</th>
                                <th>Applied At</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {applications.map((app) => (

                                <tr key={app.applicationId}>

                                    <td>{app.applicationId}</td>

                                    <td>{app.jobTitle}</td>

                                    <td>{app.jobSeekerName}</td>

                                    <td>{app.email}</td>

                                    <td>{app.phone || "N/A"}</td>

                                    <td>
                                        {app.companyName || "Not Available"}
                                    </td>

                                    <td>
                                        {app.employerName || "N/A"}
                                    </td>

                                    <td>

                                        <select
                                            className="admin-status-select"
                                            value={app.status}
                                            onChange={(e) =>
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

                                    </td>

                                    <td>

                                        {app.appliedAt
                                            ? new Date(app.appliedAt).toLocaleString()
                                            : "N/A"}

                                    </td>

                                    <td>

                                        <button
                                            className="admin-delete-btn"
                                            onClick={() =>
                                                deleteApplication(app.applicationId)
                                            }
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                    {applications.length === 0 && (

                        <p className="admin-empty">
                            No applications found.
                        </p>

                    )}

                </div>

            </main>

        </div>

    );

}

export default AdminApplications;
