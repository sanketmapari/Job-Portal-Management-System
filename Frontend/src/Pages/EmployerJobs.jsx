
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Employer.css";

function EmployerJobs() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingJob, setEditingJob] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        companyName: "",
        description: "",
        location: "",
        salary: "",
        jobType: "",
        requiredSkills: ""
    });

    // Fetch Employer Jobs
    useEffect(() => {
        let ignore = false;

        API.get("/jobs/my-posted")
            .then((response) => {
                if (!ignore) {
                    setJobs(response.data || []);
                    setLoading(false);
                }
            })
            .catch((err) => {
                if (!ignore) {
                    console.error("Fetch Jobs Error:", err);
                    setError(
                        err.response?.data?.message ||
                        "Failed to load jobs."
                    );
                    setLoading(false);
                }
            });

        return () => {
            ignore = true;
        };
    }, []);

    // Edit Job
    const handleEdit = (job) => {
        setEditingJob(job);

        setFormData({
            title: job.title || "",
            companyName: job.companyName || "",
            description: job.description || "",
            location: job.location || "",
            salary: job.salary || "",
            jobType: job.jobType || "",
            requiredSkills: job.requiredSkills || ""
        });
    };

    // Handle Input Change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Update Job
    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const response = await API.put(
                `/jobs/${editingJob.id}`,
                formData
            );

            setJobs((previousJobs) =>
                previousJobs.map((job) =>
                    job.id === editingJob.id ? response.data : job
                )
            );

            setEditingJob(null);
            alert("Job updated successfully!");

        } catch (err) {
            console.error("Update Job Error:", err);

            alert(
                err.response?.data?.message ||
                "Failed to update job."
            );
        }
    };

    // Delete Job
    const handleDelete = async (jobId) => {
        if (!window.confirm("Are you sure you want to delete this job?")) {
            return;
        }

        try {
            await API.delete(`/jobs/${jobId}`);

            setJobs((previousJobs) =>
                previousJobs.filter((job) => job.id !== jobId)
            );

            alert("Job deleted successfully!");

        } catch (err) {
            console.error("Delete Job Error:", err);

            alert(
                err.response?.data?.message ||
                "Failed to delete job. It may have existing applications."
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
        <div className="employer-container">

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

            {/* Main Content */}
            <div className="employer-content">

                <h2>My Jobs</h2>

                {loading && <p>Loading jobs...</p>}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {!loading && !error && jobs.length === 0 && (
                    <p>You have not posted any jobs yet.</p>
                )}

                {/* Jobs List */}
                <div className="jobs-list">
                    {jobs.map((job) => (
                        <div className="job-card" key={job.id}>

                            <h3>{job.title}</h3>

                            <p>
                                <strong>Company Name:</strong>{" "}
                                {job.companyName || "Not Available"}
                            </p>

                            <p>
                                <strong>Description:</strong>{" "}
                                {job.description}
                            </p>

                            <p>
                                <strong>Location:</strong>{" "}
                                {job.location}
                            </p>

                            <p>
                                <strong>Salary:</strong>{" "}
                                {job.salary}
                            </p>

                            <p>
                                <strong>Job Type:</strong>{" "}
                                {job.jobType}
                            </p>

                            <p>
                                <strong>Required Skills:</strong>{" "}
                                {job.requiredSkills}
                            </p>

                            <div className="job-actions">
                                <button onClick={() => handleEdit(job)}>
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(job.id)}>
                                    Delete
                                </button>
                            </div>

                        </div>
                    ))}
                </div>
            </div>

            {/* Edit Job Popup Modal */}
            {editingJob && (
                <div
                    className="edit-job-overlay"
                    onClick={() => setEditingJob(null)}
                >
                    <div
                        className="edit-job-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="edit-modal-header">
                            <h2>Edit Job</h2>

                            <button
                                type="button"
                                className="close-modal"
                                onClick={() => setEditingJob(null)}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleUpdate}>

                            <label>Job Title</label>
                            <input
                                type="text"
                                name="title"
                                placeholder="Job Title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />

                            <label>Company Name</label>
                            <input
                                type="text"
                                name="companyName"
                                placeholder="Enter Company Name"
                                value={formData.companyName}
                                onChange={handleChange}
                                required
                            />

                            <label>Description</label>
                            <textarea
                                name="description"
                                placeholder="Job Description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />

                            <label>Location</label>
                            <input
                                type="text"
                                name="location"
                                placeholder="Location"
                                value={formData.location}
                                onChange={handleChange}
                                required
                            />

                            <label>Salary</label>
                            <input
                                type="text"
                                name="salary"
                                placeholder="Salary"
                                value={formData.salary}
                                onChange={handleChange}
                                required
                            />

                            <label>Job Type</label>
                            <input
                                type="text"
                                name="jobType"
                                placeholder="Job Type"
                                value={formData.jobType}
                                onChange={handleChange}
                                required
                            />

                            <label>Required Skills</label>
                            <input
                                type="text"
                                name="requiredSkills"
                                placeholder="Required Skills"
                                value={formData.requiredSkills}
                                onChange={handleChange}
                                required
                            />

                            <div className="edit-modal-actions">
                                <button
                                    type="submit"
                                    className="update-job-btn"
                                >
                                    Update Job
                                </button>

                                <button
                                    type="button"
                                    className="cancel-job-btn"
                                    onClick={() => setEditingJob(null)}
                                >
                                    Cancel
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}

export default EmployerJobs;
