
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Employer.css";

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

    return (
        <div className="employer-dashboard">

            {/* Navbar */}
            <nav className="employer-navbar">

                <h2>JobPortal Employer</h2>

                <div className="employer-nav-links">

                    <Link to="/employer-dashboard">
                        Dashboard
                    </Link>

                    <Link to="/employer-jobs">
                        My Jobs
                    </Link>

                    <Link to="/post-job">
                        Post Job
                    </Link>

                    <Link to="/employer-applications">
                        Applications
                    </Link>

                    <button onClick={handleLogout}>
                        Logout
                    </button>

                </div>

            </nav>

            {/* Dashboard Content */}
            <div className="employer-content">

                <h1>Employer Dashboard</h1>

                <div className="dashboard-stats">

                    <div className="stat-card">
                        <h3>Total Jobs</h3>
                        <p>{dashboard.totalJobs}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Total Applications</h3>
                        <p>{dashboard.totalApplications}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Pending</h3>
                        <p>{dashboard.pendingApplications}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Under Review</h3>
                        <p>{dashboard.underReviewApplications}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Accepted</h3>
                        <p>{dashboard.acceptedApplications}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Rejected</h3>
                        <p>{dashboard.rejectedApplications}</p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default EmployerDashboard;
