
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./EmployerDashboard.css";

function EmployerDashboard() {
    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState({
        totalJobs: 0,
        totalApplications: 0,
        pendingApplications: 0,
        underReviewApplications: 0,
        acceptedApplications: 0,
        rejectedApplications: 0
    });

    useEffect(() => {
        let ignore = false;

        API.get("/employer/dashboard")
            .then((response) => {
                if (!ignore) {
                    setDashboard(response.data);
                }
            })
            .catch((error) => {
                console.error("Dashboard Error:", error);
            });

        return () => {
            ignore = true;
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };

    const stats = [
        {
            title: "Total Jobs",
            value: dashboard.totalJobs,
            icon: "💼",
            className: "stat-blue"
        },
        {
            title: "Total Applications",
            value: dashboard.totalApplications,
            icon: "📄",
            className: "stat-purple"
        },
        {
            title: "Pending Applications",
            value: dashboard.pendingApplications,
            icon: "⏳",
            className: "stat-orange"
        },
        {
            title: "Under Review",
            value: dashboard.underReviewApplications,
            icon: "🔍",
            className: "stat-cyan"
        },
        {
            title: "Accepted",
            value: dashboard.acceptedApplications,
            icon: "✓",
            className: "stat-green"
        },
        {
            title: "Rejected",
            value: dashboard.rejectedApplications,
            icon: "✕",
            className: "stat-red"
        }
    ];

    return (
        <div className="employer-dashboard">

            {/* NAVBAR */}
            <nav className="employer-navbar">
                <Link to="/employer-dashboard" className="employer-brand">
                    Job<span>Portal</span>
                </Link>

                <div className="employer-nav-links">
                   

                    <button onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </nav>

            {/* MAIN CONTENT */}
            <main className="employer-content">

                {/* WELCOME SECTION */}
                <section className="employer-welcome">
                    <div>
                        <span className="employer-eyebrow">
                            EMPLOYER WORKSPACE
                        </span>

                        <h1>Welcome to Your Dashboard</h1>

                        <p>
                            Manage your job postings, review applications
                            and find the right talent for your company.
                        </p>

                        <Link to="/post-job" className="employer-post-btn">
                            + Post a New Job
                        </Link>
                    </div>

                    <div className="employer-welcome-icon">
                        🏢
                    </div>
                </section>

                {/* STATISTICS */}
                <section className="employer-stats-section">

                    <div className="employer-section-heading">
                        <div>
                            <h2>Dashboard Overview</h2>
                            <p>Here is a summary of your recruitment activity.</p>
                        </div>
                    </div>

                    <div className="dashboard-stats">
                        {stats.map((stat) => (
                            <div
                                className={`stat-card ${stat.className}`}
                                key={stat.title}
                            >
                                <div className="stat-card-top">
                                    <div className="stat-icon">
                                        {stat.icon}
                                    </div>
                                </div>

                                <h3>{stat.title}</h3>

                                <p>{stat.value ?? 0}</p>
                            </div>
                        ))}
                    </div>

                </section>

                {/* QUICK ACTIONS */}
                <section className="employer-quick-section">
                    <div className="employer-section-heading">
                        <div>
                            <h2>Quick Actions</h2>
                            <p>Manage your recruitment activities.</p>
                        </div>
                    </div>

                    <div className="employer-quick-actions">

                        <Link to="/employer-jobs" className="employer-action-card">
                            <span>💼</span>
                            <div>
                                <h3>Manage Jobs</h3>
                                <p>View and manage your posted jobs.</p>
                            </div>
                            <strong>→</strong>
                        </Link>

                        <Link to="/post-job" className="employer-action-card">
                            <span>➕</span>
                            <div>
                                <h3>Post a Job</h3>
                                <p>Create a new job opportunity.</p>
                            </div>
                            <strong>→</strong>
                        </Link>

                        <Link to="/employer-applications" className="employer-action-card">
                            <span>📋</span>
                            <div>
                                <h3>Review Applications</h3>
                                <p>Check candidate applications.</p>
                            </div>
                            <strong>→</strong>
                        </Link>

                    </div>
                </section>

            </main>

            <footer className="employer-footer">
                <p>
                    © {new Date().getFullYear()} JobPortal. All Rights Reserved.
                </p>
            </footer>

        </div>
    );
}

export default EmployerDashboard;
