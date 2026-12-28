
import { useNavigate } from "react-router-dom";
import "./JobSeekerDashboard.css";

function JobSeekerDashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };

    const dashboardItems = [
        {
            icon: "💼",
            title: "Browse Jobs",
            description: "Explore job opportunities that match your skills and career goals.",
            button: "Explore Jobs",
            path: "/browse-jobs"
        },
        {
            icon: "📄",
            title: "My Applications",
            description: "Track your applications and check the latest recruitment updates.",
            button: "View Applications",
            path: "/my-applications"
        },
        {
            icon: "👤",
            title: "My Profile",
            description: "Manage your personal information and professional details.",
            button: "View Profile",
            path: "/profile"
        },
        {
            icon: "⭐",
            title: "Saved Jobs",
            description: "Access your bookmarked jobs and review opportunities later.",
            button: "View Saved Jobs",
            path: "/saved-jobs"
        },
        {
            icon: "🔔",
            title: "Notifications",
            description: "Stay informed about application status and important job updates.",
            button: "View Notifications",
            path: "/notifications"
        }
    ];

    return (
        <div className="dashboard-container">

            <nav className="dashboard-navbar">
                <h2 className="dashboard-brand">
                    Job<span>Portal</span>
                </h2>

                <div className="dashboard-nav-actions">
                    

                    <button
                        className="dashboard-logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </nav>

            <main className="dashboard-content">

                <section className="dashboard-welcome">
                    <div>
                        <span className="dashboard-eyebrow">
                            JOB SEEKER PORTAL
                        </span>

                        <h1>Welcome to Your Dashboard!</h1>

                        <p>
                            Manage your career journey, discover opportunities
                            and track your job applications.
                        </p>
                    </div>

                    <div className="welcome-icon">
                        🚀
                    </div>
                </section>

                <section className="dashboard-section">

                    <div className="dashboard-section-heading">
                        <div>
                            <h2>Your Workspace</h2>
                            <p>Everything you need for your job search.</p>
                        </div>
                    </div>

                    <div className="dashboard-cards">

                        {dashboardItems.map((item, index) => (
                            <div className="dashboard-card" key={item.path}>

                                <div className="dashboard-card-top">
                                    <div className="dashboard-card-icon">
                                        {item.icon}
                                    </div>

                                    <span className="dashboard-card-number">
                                        0{index + 1}
                                    </span>
                                </div>

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>

                                <button
                                    onClick={() => navigate(item.path)}
                                    className="dashboard-card-btn"
                                >
                                    {item.button}
                                    <span>→</span>
                                </button>

                            </div>
                        ))}

                    </div>
                </section>

                <section className="dashboard-tip">
                    <div className="dashboard-tip-icon">💡</div>

                    <div>
                        <h3>Career Tip</h3>
                        <p>
                            Keep your profile updated and regularly explore
                            new opportunities to improve your chances of
                            finding the right job.
                        </p>
                    </div>
                </section>

            </main>

            <footer className="dashboard-footer">
                <p>
                    © {new Date().getFullYear()} JobPortal. All Rights Reserved.
                </p>
            </footer>

        </div>
    );
}

export default JobSeekerDashboard;
