
import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import API from "../services/api";

import "./Admin.css";

function AdminJobs() {

    const [jobs, setJobs] = useState([]);

    const [message, setMessage] = useState("");

    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {

        let isMounted = true;

        const loadJobs = async () => {

            try {

                const response = await API.get("/admin/jobs");

                if (isMounted) {

                    setJobs(response.data);

                    setMessage("");

                }

            } catch {

                if (isMounted) {

                    setMessage("Unable to load jobs.");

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

            await API.delete(`/admin/jobs/${id}`);

            setMessage("Job deleted successfully.");

            setRefreshKey(prev => prev + 1);

        } catch {

            setMessage("Unable to delete job.");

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

                <h1>Manage Jobs</h1>

                {message && (
                    <p className="admin-message">{message}</p>
                )}

                <div className="admin-table-wrapper">

                    <table className="admin-table">

                        <thead>

                            <tr>

                                <th>ID</th>

                                <th>Title</th>

                                <th>Company Name</th>

                                <th>Location</th>

                                <th>Salary</th>

                                <th>Job Type</th>

                                <th>Employer</th>

                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {jobs.map((job) => (

                                <tr key={job.id}>

                                    <td>{job.id}</td>

                                    <td>{job.title}</td>

                                    <td>
                                        {job.companyName || "Not Available"}
                                    </td>

                                    <td>{job.location}</td>

                                    <td>{job.salary}</td>

                                    <td>{job.jobType}</td>

                                    <td>
                                        {job.employer?.name || "Not Available"}
                                    </td>

                                    <td>

                                        <button
                                            className="admin-delete-btn"
                                            onClick={() => deleteJob(job.id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                    {jobs.length === 0 && (

                        <p className="admin-empty">
                            No jobs found.
                        </p>

                    )}

                </div>

            </main>

        </div>

    );

}

export default AdminJobs;
