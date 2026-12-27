
import { useNavigate } from "react-router-dom";

import "./JobSeekerDashboard.css";

function JobSeekerDashboard() {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };

    return (

        <div className="dashboard-container">

            <nav className="dashboard-navbar">

                <h2>JobPortal</h2>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </nav>

            <div className="dashboard-content">

                <h1>Welcome to Job Seeker Dashboard!</h1>

                <p>Manage your job search and applications.</p>

                <div className="dashboard-cards">

                    <div className="dashboard-card">

                        <h3>Browse Jobs</h3>

                        <p>Find jobs matching your skills.</p>

                        <button onClick={() =>
                            navigate("/browse-jobs")
                        }>
                            View Jobs
                        </button>

                    </div>

                    <div className="dashboard-card">

                        <h3>My Applications</h3>

                        <p>Track your job applications.</p>

                        <button onClick={() =>
                            navigate("/my-applications")
                        }>
                            View Applications
                        </button>

                    </div>

                    <div className="dashboard-card">

                        <h3>My Profile</h3>

                        <p>Manage your personal information.</p>

                        <button onClick={() =>
                            navigate("/profile")
                        }>
                            View Profile
                        </button>

                    </div>

                    <div className="dashboard-card">

                        <h3>Saved Jobs</h3>

                        <p>View your saved jobs.</p>

                        <button onClick={() =>
                            navigate("/saved-jobs")
                        }>
                            View Saved Jobs
                        </button>

                    </div>

                    <div className="dashboard-card">

                        <h3>Notifications</h3>

                        <p>View your job updates and alerts.</p>

                        <button onClick={() =>
                            navigate("/notifications")
                        }>
                            View Notifications
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default JobSeekerDashboard;
