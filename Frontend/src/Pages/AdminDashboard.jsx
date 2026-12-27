
import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import API from "../services/api";

import "./Admin.css";

function AdminDashboard() {

    const [stats, setStats] = useState({
        totalUsers: 0,
        totalJobSeekers: 0,
        totalEmployers: 0,
        totalJobs: 0,
        totalApplications: 0
    });

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        let isMounted = true;

        const fetchDashboardStats = async () => {

            try {

                const response = await API.get("/admin/dashboard/stats");

                if (isMounted) {
                    setStats(response.data);
                    setError("");
                }

            } catch {

                if (isMounted) {
                    setError("Unable to load dashboard statistics.");
                }

            } finally {

                if (isMounted) {
                    setLoading(false);
                }

            }

        };

        fetchDashboardStats();

        return () => {
            isMounted = false;
        };

    }, []);

    const handleLogout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("role");

        window.location.href = "/login";

    };

    return (

        <div className="admin-container">

            {/* Admin Navbar */}

            <nav className="admin-navbar">

                <h2>JobPortal Admin</h2>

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

                    <Link to="/admin-applications">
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

            {/* Dashboard Content */}

            <main className="admin-content">

                <h1>Admin Dashboard</h1>

                <p>Welcome to Job Portal Admin Panel</p>

                {loading && (
                    <p>Loading dashboard statistics...</p>
                )}

                {error && (
                    <div className="admin-error">
                        {error}
                    </div>
                )}

                {!loading && !error && (

                    <div className="admin-stats-grid">

                        <div className="admin-stat-card">
                            <h3>Total Users</h3>
                            <h2>{stats.totalUsers}</h2>
                        </div>

                        <div className="admin-stat-card">
                            <h3>Job Seekers</h3>
                            <h2>{stats.totalJobSeekers}</h2>
                        </div>

                        <div className="admin-stat-card">
                            <h3>Employers</h3>
                            <h2>{stats.totalEmployers}</h2>
                        </div>

                        <div className="admin-stat-card">
                            <h3>Total Jobs</h3>
                            <h2>{stats.totalJobs}</h2>
                        </div>

                        <div className="admin-stat-card">
                            <h3>Total Applications</h3>
                            <h2>{stats.totalApplications}</h2>
                        </div>

                    </div>

                )}

            </main>

        </div>

    );

}

export default AdminDashboard;
