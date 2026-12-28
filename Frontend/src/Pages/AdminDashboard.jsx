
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

            {/* ADMIN NAVBAR */}

            <nav className="admin-navbar">

                <Link to="/admin-dashboard" className="admin-brand">
                    Job<span>Portal</span>
                </Link>

                <div className="admin-nav-links">

                    <Link to="/admin-dashboard" className="admin-nav-active">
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

            {/* DASHBOARD CONTENT */}

            <main className="admin-content">

                <section className="admin-dashboard-header">

                    <div>
                        <span className="admin-dashboard-label">
                            ADMIN PANEL
                        </span>

                        <h1>Dashboard Overview</h1>

                        <p>
                            Welcome back, Admin! Here's what's happening
                            with your Job Portal.
                        </p>
                    </div>

                    <div className="admin-dashboard-status">
                        <span className="admin-status-dot"></span>
                        System Overview
                    </div>

                </section>

                {/* LOADING */}

                {loading && (

                    <div className="admin-loading">
                        <div className="admin-loader"></div>
                        <p>Loading dashboard statistics...</p>
                    </div>

                )}

                {/* ERROR */}

                {error && (

                    <div className="admin-error">
                        {error}
                    </div>

                )}

                {/* STATISTICS */}

                {!loading && !error && (

                    <>

                        <section className="admin-section-heading">

                            <div>
                                <h2>Platform Statistics</h2>
                                <p>Overview of your platform activity</p>
                            </div>

                        </section>

                        <section className="admin-stats-grid">

                            <div className="admin-stat-card admin-card-blue">

                                <div className="admin-stat-top">
                                    <div className="admin-stat-icon">👥</div>
                                    <span>Total Accounts</span>
                                </div>

                                <h2>{stats.totalUsers}</h2>

                                <p>Total registered users</p>

                            </div>

                            <div className="admin-stat-card admin-card-purple">

                                <div className="admin-stat-top">
                                    <div className="admin-stat-icon">🎓</div>
                                    <span>Job Seekers</span>
                                </div>

                                <h2>{stats.totalJobSeekers}</h2>

                                <p>Registered job seekers</p>

                            </div>

                            <div className="admin-stat-card admin-card-green">

                                <div className="admin-stat-top">
                                    <div className="admin-stat-icon">🏢</div>
                                    <span>Employers</span>
                                </div>

                                <h2>{stats.totalEmployers}</h2>

                                <p>Registered employers</p>

                            </div>

                            <div className="admin-stat-card admin-card-orange">

                                <div className="admin-stat-top">
                                    <div className="admin-stat-icon">💼</div>
                                    <span>Total Jobs</span>
                                </div>

                                <h2>{stats.totalJobs}</h2>

                                <p>Jobs posted on platform</p>

                            </div>

                            <div className="admin-stat-card admin-card-pink">

                                <div className="admin-stat-top">
                                    <div className="admin-stat-icon">📄</div>
                                    <span>Applications</span>
                                </div>

                                <h2>{stats.totalApplications}</h2>

                                <p>Total job applications</p>

                            </div>

                        </section>

                        {/* QUICK ACTIONS */}

                        <section className="admin-section-heading admin-quick-heading">

                            <div>
                                <h2>Quick Actions</h2>
                                <p>Manage your Job Portal efficiently</p>
                            </div>

                        </section>

                        <section className="admin-quick-actions">

                            <Link to="/admin-users" className="admin-action-card">

                                <div className="admin-action-icon">👥</div>

                                <div>
                                    <h3>Manage Users</h3>
                                    <p>View and manage registered users.</p>
                                </div>

                                <span className="admin-action-arrow">→</span>

                            </Link>

                            <Link to="/admin-jobs" className="admin-action-card">

                                <div className="admin-action-icon">💼</div>

                                <div>
                                    <h3>Manage Jobs</h3>
                                    <p>View and manage posted jobs.</p>
                                </div>

                                <span className="admin-action-arrow">→</span>

                            </Link>

                            <Link to="/admin-applications" className="admin-action-card">

                                <div className="admin-action-icon">📋</div>

                                <div>
                                    <h3>Applications</h3>
                                    <p>Review and manage applications.</p>
                                </div>

                                <span className="admin-action-arrow">→</span>

                            </Link>

                            <Link to="/create-employer" className="admin-action-card">

                                <div className="admin-action-icon">🏢</div>

                                <div>
                                    <h3>Create Employer</h3>
                                    <p>Create a new employer account.</p>
                                </div>

                                <span className="admin-action-arrow">→</span>

                            </Link>

                        </section>

                    </>

                )}

                {/* FOOTER */}

                <footer className="admin-dashboard-footer">
                    <p>© 2026 JobPortal Admin Panel. All rights reserved.</p>
                </footer>

            </main>

        </div>

    );

}

export default AdminDashboard;