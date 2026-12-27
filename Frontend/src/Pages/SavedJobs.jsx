
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./SavedJobs.css";

function SavedJobs() {

    const navigate = useNavigate();

    const [savedJobs, setSavedJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    // Fetch Saved Jobs
    useEffect(() => {

        let ignore = false;

        const loadSavedJobs = async () => {

            try {

                const response = await API.get("/saved-jobs/my");

                if (ignore) return;

                const data = Array.isArray(response.data)
                    ? response.data
                    : [];

                setSavedJobs(data);

            } catch (error) {

                if (ignore) return;

                console.error("Error fetching saved jobs:", error);

                setMessage(
                    error.response?.data?.message ||
                    "Unable to load saved jobs."
                );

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

            await API.delete(`/saved-jobs/${jobId}`);

            setSavedJobs((previousJobs) =>
                previousJobs.filter(
                    (job) => Number(job.jobId) !== Number(jobId)
                )
            );

            setMessage("Job removed from Saved Jobs successfully!");

        } catch (error) {

            console.error("Remove Saved Job Error:", error);

            setMessage(
                error.response?.data?.message ||
                "Unable to remove saved job."
            );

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

            <nav className="saved-jobs-navbar">

                <h2>Job Portal</h2>

                <div>

                    <button
                        onClick={() => navigate("/jobseeker-dashboard")}
                    >
                        Dashboard
                    </button>

                    <button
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

            <div className="saved-jobs-content">

                <h1>My Saved Jobs</h1>

                <p>Jobs you have saved for later.</p>

                {message && (
                    <div className="saved-message">
                        {message}
                    </div>
                )}

                {loading ? (

                    <h3>Loading Saved Jobs...</h3>

                ) : savedJobs.length === 0 ? (

                    <div className="saved-empty">

                        <h3>No Saved Jobs Found</h3>

                        <p>You have not saved any jobs yet.</p>

                        <button onClick={() => navigate("/browse-jobs")}>
                            Browse Jobs
                        </button>

                    </div>

                ) : (

                    <div className="saved-jobs-list">

                        {savedJobs.map((job) => (

                            <div
                                className="saved-job-card"
                                key={job.savedJobId}
                            >

                                <h2>{job.title}</h2>

                                <h4>{job.companyName}</h4>

                                <p>
                                    <strong>Location:</strong>{" "}
                                    {job.location || "Not specified"}
                                </p>

                                <p>
                                    <strong>Salary:</strong>{" "}
                                    {job.salary || "Not specified"}
                                </p>

                                <p>
                                    <strong>Job Type:</strong>{" "}
                                    {job.jobType || "Not specified"}
                                </p>

                                <p>
                                    <strong>Required Skills:</strong>{" "}
                                    {job.requiredSkills || "Not specified"}
                                </p>

                                <p className="saved-description">
                                    {job.description ||
                                        "No description available"}
                                </p>

                                <button
                                    className="remove-saved-btn"
                                    onClick={() => removeSavedJob(job.jobId)}
                                >
                                    Remove Saved Job
                                </button>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default SavedJobs;
