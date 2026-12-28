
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

    const filterJobs = (jobData, searchValue) => {
        const value = searchValue.toLowerCase().trim();

        if (!value) return jobData;

        return jobData.filter((job) =>
            job.title?.toLowerCase().includes(value) ||
            job.companyName?.toLowerCase().includes(value) ||
            job.location?.toLowerCase().includes(value) ||
            job.jobType?.toLowerCase().includes(value) ||
            job.requiredSkills?.toLowerCase().includes(value)
        );
    };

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

    useEffect(() => {
        let ignore = false;

        const loadInitialData = async () => {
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
                if (!ignore) setLoading(false);
            }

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
                if (!ignore) {
                    console.error("Fetch Saved Jobs Error:", error);
                }
            }
        };

        loadInitialData();

        return () => {
            ignore = true;
        };
    }, []);

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
        setFilteredJobs(filterJobs(jobs, value));
    };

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

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };

    const formatDate = (date) => {
        if (!date) return "Date not available";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date not available";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="browse-container">

            {/* NAVBAR */}
            <nav className="browse-navbar">
                <div
                    className="browse-brand"
                    onClick={() => navigate("/jobseeker-dashboard")}
                >
                    <div className="browse-brand-icon">J</div>
                    <h2>JobPortal</h2>
                </div>

                <div className="browse-nav-buttons">
                    <button
                        className="browse-nav-link"
                        onClick={() => navigate("/jobseeker-dashboard")}
                    >
                        Dashboard
                    </button>

                    <button
                        className="browse-nav-link"
                        onClick={() => navigate("/saved-jobs")}
                    >
                        Saved Jobs
                        {savedJobIds.length > 0 && (
                            <span className="browse-saved-count">
                                {savedJobIds.length}
                            </span>
                        )}
                    </button>

                    <button
                        className="browse-logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </nav>

            {/* HERO SECTION */}
            <section className="browse-hero">
                <div className="browse-hero-content">
                    <span className="browse-hero-tag">
                        YOUR NEXT OPPORTUNITY STARTS HERE
                    </span>

                    <h1>
                        Find a Job That
                        <span> Moves You Forward.</span>
                    </h1>

                    <p>
                        Explore career opportunities, connect with companies
                        and take the next step in your professional journey.
                    </p>

                    <div className="browse-hero-stats">
                        <div>
                            <strong>{jobs.length}+</strong>
                            <span>Available Jobs</span>
                        </div>

                        <div className="browse-stat-divider"></div>

                        <div>
                            <strong>{savedJobIds.length}</strong>
                            <span>Saved Jobs</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* MAIN CONTENT */}
            <main className="browse-content">

                <div className="browse-section-heading">
                    <div>
                        <span className="browse-section-label">
                            CAREER OPPORTUNITIES
                        </span>

                        <h2>Explore Available Jobs</h2>

                        <p>
                            Discover opportunities that match your skills
                            and career goals.
                        </p>
                    </div>
                </div>

                {/* SEARCH */}
                <div className="browse-search-section">
                    <div className="browse-search-box">
                        <span className="browse-search-icon">⌕</span>

                        <input
                            type="text"
                            className="job-search"
                            placeholder="Search job title, company, location or skills..."
                            value={search}
                            onChange={handleSearch}
                        />

                        {search && (
                            <button
                                className="browse-clear-search"
                                onClick={() => {
                                    setSearch("");
                                    setFilteredJobs(jobs);
                                }}
                            >
                                Clear
                            </button>
                        )}
                    </div>

                    <span className="browse-search-result">
                        {filteredJobs.length} jobs found
                    </span>
                </div>

                {/* LOADING */}
                {loading && (
                    <div className="browse-loading">
                        <div className="browse-spinner"></div>
                        <h3>Finding opportunities for you...</h3>
                        <p>Please wait while we load available jobs.</p>
                    </div>
                )}

                {/* ERROR */}
                {!loading && error && (
                    <div className="browse-error">
                        <div className="browse-error-icon">!</div>
                        <h3>Unable to load jobs</h3>
                        <p>{error}</p>

                        <button onClick={fetchJobs}>
                            Try Again
                        </button>
                    </div>
                )}

                {/* JOB LIST */}
                {!loading && !error && (
                    <div className="jobs-grid">

                        {filteredJobs.length > 0 ? (
                            filteredJobs.map((job) => {
                                const isSaved = savedJobIds.includes(
                                    Number(job.id)
                                );

                                return (
                                    <article
                                        className="job-card"
                                        key={job.id}
                                    >
                                        <div className="job-card-top">
                                            <div className="job-company-icon">
                                                {(job.companyName || job.title || "J")
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>

                                            <button
                                                className={`save-job-btn ${isSaved ? "saved" : ""}`}
                                                onClick={() => handleSaveJob(job.id)}
                                                disabled={savingJobId === job.id}
                                                title={isSaved ? "Remove saved job" : "Save job"}
                                            >
                                                {savingJobId === job.id
                                                    ? "..."
                                                    : isSaved
                                                    ? "♥ Saved"
                                                    : "♡ Save"}
                                            </button>
                                        </div>

                                        <div className="job-card-heading">
                                            <h2>{job.title}</h2>

                                            <p className="job-company-name">
                                                {job.companyName || "Company Not Available"}
                                            </p>
                                        </div>

                                        <div className="job-meta">
                                            <span>⌖ {job.location || "Location not specified"}</span>
                                            <span>◷ {job.jobType || "Type not specified"}</span>
                                        </div>

                                        <div className="job-salary">
                                            <span>Salary / Package</span>
                                            <strong>
                                                {job.salary || "Not specified"}
                                            </strong>
                                        </div>

                                        <div className="job-skills">
                                            <h4>Required Skills</h4>
                                            <p>
                                                {job.requiredSkills || "Skills not specified"}
                                            </p>
                                        </div>

                                        <div className="job-description">
                                            <p>
                                                {job.description ||
                                                    "No job description available."}
                                            </p>
                                        </div>

                                        <div className="job-card-footer">
                                            <small>
                                                Posted: {formatDate(job.createdAt)}
                                            </small>

                                            <button
                                                className="apply-btn"
                                                onClick={() => handleApply(job.id)}
                                                disabled={applyingJobId === job.id}
                                            >
                                                {applyingJobId === job.id
                                                    ? "Applying..."
                                                    : "Apply Now →"}
                                            </button>
                                        </div>
                                    </article>
                                );
                            })
                        ) : (
                            <div className="browse-empty">
                                <div className="browse-empty-icon">⌕</div>
                                <h3>No jobs found</h3>
                                <p>
                                    Try searching with a different job title,
                                    company, location or skill.
                                </p>

                                {search && (
                                    <button
                                        onClick={() => {
                                            setSearch("");
                                            setFilteredJobs(jobs);
                                        }}
                                    >
                                        Clear Search
                                    </button>
                                )}
                            </div>
                        )}

                    </div>
                )}
            </main>

            {/* FOOTER */}
            <footer className="browse-footer">
                <strong>JobPortal</strong>
                <p>Connecting talent with opportunity.</p>
                <span>© {new Date().getFullYear()} JobPortal. All rights reserved.</span>
            </footer>

        </div>
    );
}

export default BrowseJobs;
