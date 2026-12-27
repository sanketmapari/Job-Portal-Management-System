
import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../services/api";

import "./BrowseJobs.css";

function BrowseJobs() {

    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);

    const [filteredJobs, setFilteredJobs] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [applyingJobId, setApplyingJobId] = useState(null);

    const [savedJobIds, setSavedJobIds] = useState([]);

    const [savingJobId, setSavingJobId] = useState(null);

    // Filter Jobs
    const filterJobs = (jobData, searchValue) => {

        const value = searchValue.toLowerCase();

        return jobData.filter((job) =>

            job.title?.toLowerCase().includes(value) ||

            job.companyName?.toLowerCase().includes(value) ||

            job.location?.toLowerCase().includes(value) ||

            job.jobType?.toLowerCase().includes(value) ||

            job.requiredSkills?.toLowerCase().includes(value)

        );

    };

    // Fetch All Jobs
    const fetchJobs = async () => {

        try {

            setLoading(true);

            setError("");

            const response = await API.get("/jobs/all");

            const jobData = Array.isArray(response.data)
                ? response.data
                : [];

            setJobs(jobData);

            setFilteredJobs(filterJobs(jobData, search));

        } catch (error) {

            console.error("Fetch Jobs Error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to load jobs. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };

    // Initial API Calls
    useEffect(() => {

        let ignore = false;

        const loadInitialData = async () => {

            // Fetch Jobs
            try {

                const response = await API.get("/jobs/all");

                if (ignore) return;

                const jobData = Array.isArray(response.data)
                    ? response.data
                    : [];

                setJobs(jobData);

                setFilteredJobs(jobData);

            } catch (error) {

                if (ignore) return;

                console.error("Fetch Jobs Error:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load jobs."
                );

            } finally {

                if (!ignore) {
                    setLoading(false);
                }

            }

            // Fetch Saved Jobs
            try {

                const response = await API.get("/saved-jobs/my");

                if (ignore) return;

                const savedJobs = Array.isArray(response.data)
                    ? response.data
                    : [];

                setSavedJobIds(
                    savedJobs.map((job) => Number(job.jobId))
                );

            } catch (error) {

                console.error("Fetch Saved Jobs Error:", error);

            }

        };

        loadInitialData();

        return () => {

            ignore = true;

        };

    }, []);

    // Search Jobs
    const handleSearch = (e) => {

        const value = e.target.value;

        setSearch(value);

        setFilteredJobs(filterJobs(jobs, value));

    };

    // Apply for Job
    const handleApply = async (jobId) => {

        try {

            setApplyingJobId(jobId);

            await API.post(`/applications/apply/${jobId}`);

            alert("Application submitted successfully!");

        } catch (error) {

            console.error("Apply Error:", error);

            if (error.response?.status === 401) {

                alert("Please login first.");

            } else if (error.response?.status === 403) {

                alert("Only Job Seekers can apply.");

            } else {

                alert(
                    error.response?.data?.message ||
                    "Unable to apply. You may have already applied."
                );

            }

        } finally {

            setApplyingJobId(null);

        }

    };

    // Save / Remove Saved Job
    const handleSaveJob = async (jobId) => {

        try {

            setSavingJobId(jobId);

            const isSaved = savedJobIds.includes(Number(jobId));

            if (isSaved) {

                await API.delete(`/saved-jobs/${jobId}`);

                setSavedJobIds((previousIds) =>
                    previousIds.filter(
                        (id) => Number(id) !== Number(jobId)
                    )
                );

                alert("Job removed from Saved Jobs!");

            } else {

                await API.post(`/saved-jobs/${jobId}`);

                setSavedJobIds((previousIds) => [
                    ...previousIds,
                    Number(jobId)
                ]);

                alert("Job saved successfully!");

            }

        } catch (error) {

            console.error("Save Job Error:", error);

            if (error.response?.status === 401) {

                alert("Please login first.");

            } else if (error.response?.status === 403) {

                alert("Only Job Seekers can save jobs.");

            } else {

                alert(
                    error.response?.data?.message ||
                    "Unable to update Saved Job."
                );

            }

        } finally {

            setSavingJobId(null);

        }

    };

    // Logout
    const handleLogout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("role");

        navigate("/login");

    };

    return (

        <div className="browse-container">

            {/* Navbar */}

            <nav className="browse-navbar">

                <h2>JobPortal</h2>

                <div className="browse-nav-buttons">

                    <button
                        onClick={() => navigate("/jobseeker-dashboard")}
                    >
                        Dashboard
                    </button>

                    <button
                        onClick={() => navigate("/saved-jobs")}
                    >
                        Saved Jobs
                    </button>

                    <button
                        className="browse-logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </nav>

            {/* Main Content */}

            <div className="browse-content">

                <h1>Explore Jobs</h1>

                <p>Find your perfect career opportunity.</p>

                {/* Search */}

                <input
                    type="text"
                    className="job-search"
                    placeholder="Search by job title, company, location or skills..."
                    value={search}
                    onChange={handleSearch}
                />

                {/* Loading */}

                {loading && (

                    <h3>Loading Jobs...</h3>

                )}

                {/* Error */}

                {!loading && error && (

                    <div className="error-message">

                        <p>{error}</p>

                        <button onClick={fetchJobs}>
                            Try Again
                        </button>

                    </div>

                )}

                {/* Jobs */}

                {!loading && !error && (

                    <>

                        <h3 className="available-jobs-heading">

                            Available Jobs ({filteredJobs.length})

                        </h3>

                        <div className="jobs-grid">

                            {filteredJobs.length > 0 ? (

                                filteredJobs.map((job) => {

                                    const isSaved = savedJobIds.includes(
                                        Number(job.id)
                                    );

                                    return (

                                        <div
                                            className="job-card"
                                            key={job.id}
                                        >

                                            <h2>{job.title}</h2>

                                            <h4>
                                                Company Name:{" "}
                                                {job.companyName || "Not Available"}
                                            </h4>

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

                                            <p className="job-description">

                                                {job.description ||
                                                    "No description available"}

                                            </p>

                                            <small className="job-posted-date">

                                                Posted:{" "}

                                                {job.createdAt
                                                    ? new Date(job.createdAt).toLocaleDateString()
                                                    : "Date not available"}

                                            </small>

                                            {/* Action Buttons */}

                                            <div className="job-card-actions">

                                                <button

                                                    className={`save-job-btn ${isSaved ? "saved" : ""}`}

                                                    onClick={() => handleSaveJob(job.id)}

                                                    disabled={savingJobId === job.id}

                                                >

                                                    {savingJobId === job.id

                                                        ? "Please wait..."

                                                        : isSaved

                                                            ? "Remove Saved"

                                                            : "Save Job"}

                                                </button>

                                                <button

                                                    className="apply-btn"

                                                    onClick={() => handleApply(job.id)}

                                                    disabled={applyingJobId === job.id}

                                                >

                                                    {applyingJobId === job.id

                                                        ? "Applying..."

                                                        : "Apply Now"}

                                                </button>

                                            </div>

                                        </div>

                                    );

                                })

                            ) : (

                                <p>No jobs found.</p>

                            )}

                        </div>

                    </>

                )}

            </div>

        </div>

    );

}

export default BrowseJobs;
