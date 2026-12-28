import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./SavedJobs.css";

function SavedJobs() {
    const navigate = useNavigate();

    const [savedJobs, setSavedJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("success");
    const [removingJobId, setRemovingJobId] = useState(null);

    // Fetch Saved Jobs
    useEffect(() => {
        let ignore = false;

        const loadSavedJobs = async () => {
            try {
                const response = await API.get("/saved-jobs/my");

                if (ignore) return;

                setSavedJobs(
                    Array.isArray(response.data) ? response.data : []
                );
            } catch (error) {
                if (ignore) return;

                console.error("Error fetching saved jobs:", error);

                setMessage(
                    error.response?.data?.message ||
                    "Unable to load saved jobs."
                );
                setMessageType("error");
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadSavedJobs();

        return () => {
            ignore = true;
        };
    }, []);

    // Remove Saved Job
    const removeSavedJob = async (jobId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to remove this saved job?"
        );

        if (!confirmDelete) return;

        try {
            setRemovingJobId(jobId);
            setMessage("");

            await API.delete(`/saved-jobs/${jobId}`);

            setSavedJobs((previousJobs) =>
                previousJobs.filter(
                    (job) => Number(job.jobId) !== Number(jobId)
                )
            );

            setMessage("Job removed from Saved Jobs successfully!");
            setMessageType("success");
        } catch (error) {
            console.error("Remove Saved Job Error:", error);

            setMessage(
                error.response?.data?.message ||
                "Unable to remove saved job."
            );
            setMessageType("error");
        } finally {
            setRemovingJobId(null);
        }
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };

    return (
        <div className="saved-jobs-container">

            {/* Navbar */}
            <nav className="saved-jobs-navbar">
                <div className="saved-brand">
                    <span className="saved-brand-icon">J</span>
                    <h2>Job Portal</h2>
                </div>

                <div className="saved-nav-actions">
                    <button
                        className="saved-nav-btn"
                        onClick={() => navigate("/jobseeker-dashboard")}
                    >
                        Dashboard
                    </button>

                    <button
                        className="saved-nav-btn"
                        onClick={() => navigate("/browse-jobs")}
                    >
                        Browse Jobs
                    </button>

                    <button
                        className="saved-logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="saved-jobs-content">

                <div className="saved-page-heading">
                    <div>
                        <span className="saved-eyebrow">
                            YOUR CAREER JOURNEY
                        </span>

                        <h1>My Saved Jobs</h1>

                        <p>
                            Keep track of opportunities you're interested in
                            and apply when you're ready.
                        </p>
                    </div>

                    <div className="saved-count-card">
                        <span className="saved-count-number">
                            {savedJobs.length}
                        </span>
                        <span className="saved-count-label">
                            Saved Jobs
                        </span>
                    </div>
                </div>

                {/* Message */}
                {message && (
                    <div className={`saved-message ${messageType}`}>
                        <span>
                            {messageType === "success" ? "✓" : "!"}
                        </span>
                        {message}
                    </div>
                )}

                {/* Loading */}
                {loading ? (
                    <div className="saved-loading">
                        <div className="saved-spinner"></div>
                        <h3>Loading Saved Jobs...</h3>
                        <p>Please wait while we fetch your saved jobs.</p>
                    </div>
                ) : savedJobs.length === 0 ? (

                    /* Empty State */
                    <div className="saved-empty">
                        <div className="saved-empty-icon">
                            ♡
                        </div>

                        <h2>No Saved Jobs Yet</h2>

                        <p>
                            You haven't saved any jobs yet.
                            Explore available opportunities and save
                            the ones you like.
                        </p>

                        <button
                            className="saved-browse-btn"
                            onClick={() => navigate("/browse-jobs")}
                        >
                            Explore Jobs
                        </button>
                    </div>

                ) : (

                    /* Saved Jobs List */
                    <div className="saved-jobs-list">

                        {savedJobs.map((job) => (
                            <article
                                className="saved-job-card"
                                key={job.savedJobId}
                            >
                                <div className="saved-card-top">
                                    <div className="saved-company-icon">
                                        {job.companyName
                                            ? job.companyName.charAt(0).toUpperCase()
                                            : "J"}
                                    </div>

                                    <span className="saved-badge">
                                        <span>♥</span> Saved
                                    </span>
                                </div>

                                <div className="saved-job-heading">
                                    <h2>{job.title || "Untitled Position"}</h2>

                                    <h4>
                                        {job.companyName || "Company Not Available"}
                                    </h4>
                                </div>

                                <div className="saved-job-details">

                                    <div className="saved-detail-item">
                                        <span className="saved-detail-icon">⌖</span>
                                        <div>
                                            <small>Location</small>
                                            <p>{job.location || "Not specified"}</p>
                                        </div>
                                    </div>

                                    <div className="saved-detail-item">
                                        <span className="saved-detail-icon">₹</span>
                                        <div>
                                            <small>Salary</small>
                                            <p>{job.salary || "Not specified"}</p>
                                        </div>
                                    </div>

                                    <div className="saved-detail-item">
                                        <span className="saved-detail-icon">◷</span>
                                        <div>
                                            <small>Job Type</small>
                                            <p>{job.jobType || "Not specified"}</p>
                                        </div>
                                    </div>

                                </div>

                                <div className="saved-skills-section">
                                    <h5>Required Skills</h5>

                                    <p>
                                        {Array.isArray(job.requiredSkills)
                                            ? job.requiredSkills.join(", ")
                                            : job.requiredSkills || "Not specified"}
                                    </p>
                                </div>

                                <div className="saved-description">
                                    <p>
                                        {job.description ||
                                            "No description available."}
                                    </p>
                                </div>

                                <div className="saved-card-footer">
                                    <button
                                        className="saved-apply-btn"
                                        onClick={() =>
                                            navigate("/browse-jobs")
                                        }
                                    >
                                        Browse & Apply
                                    </button>

                                    <button
                                        className="remove-saved-btn"
                                        onClick={() =>
                                            removeSavedJob(job.jobId)
                                        }
                                        disabled={
                                            removingJobId === job.jobId
                                        }
                                    >
                                        {removingJobId === job.jobId
                                            ? "Removing..."
                                            : "Remove"}
                                    </button>
                                </div>
                            </article>
                        ))}

                    </div>
                )}

            </main>

            <footer className="saved-footer">
                <p>© 2026 Job Portal. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default SavedJobs;