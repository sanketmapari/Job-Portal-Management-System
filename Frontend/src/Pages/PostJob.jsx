
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Employer.css";

function PostJob() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        companyName: "",
        description: "",
        location: "",
        salary: "",
        jobType: "",
        requiredSkills: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");
        setLoading(true);

        try {

            await API.post("/jobs/post", form);

            setMessage("Job posted successfully!");

            setTimeout(() => {
                navigate("/employer-jobs");
            }, 1000);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                err.response?.data?.detail ||
                "Unable to post job."
            );

        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");

        navigate("/login");
    };

    return (

        <div className="employer-container">

		<nav className="employer-navbar">

		    <Link to="/employer-dashboard" className="employer-brand">
		        Job<span>Portal</span>
		    </Link>

		    <div className="employer-nav-links">

		        <Link
		            to="/employer-dashboard"
		            className="employer-nav-active"
		        >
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

            <div className="employer-content">

                <div className="employer-form-card">

                    <h1>Post a New Job</h1>

                    {message && (
                        <div className="employer-success">
                            {message}
                        </div>
                    )}

                    {error && (
                        <div className="employer-error">
                            {error}
                        </div>
                    )}

                    <form
                        className="post-job-form"
                        onSubmit={handleSubmit}
                    >

                        <label>Job Title</label>

                        <input
                            type="text"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Example: Java Developer"
                            required
                        />

                        <label>Company Name</label>

                        <input
                            type="text"
                            name="companyName"
                            value={form.companyName}
                            onChange={handleChange}
                            placeholder="Enter company name"
                            required
                        />

                        <label>Job Description</label>

                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Enter job description"
                            rows="5"
                            required
                        />

                        <label>Location</label>

                        <input
                            type="text"
                            name="location"
                            value={form.location}
                            onChange={handleChange}
                            placeholder="Example: Pune"
                            required
                        />

                        <label>Salary</label>

                        <input
                            type="text"
                            name="salary"
                            value={form.salary}
                            onChange={handleChange}
                            placeholder="Example: 5-8 LPA"
                        />

                        <label>Job Type</label>

                        <select
                            name="jobType"
                            value={form.jobType}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Job Type</option>
                            <option value="Full Time">Full Time</option>
                            <option value="Part Time">Part Time</option>
                            <option value="Internship">Internship</option>
                            <option value="Remote">Remote</option>
                        </select>

                        <label>Required Skills</label>

                        <input
                            type="text"
                            name="requiredSkills"
                            value={form.requiredSkills}
                            onChange={handleChange}
                            placeholder="Java, Spring Boot, MySQL"
                        />

                        <button type="submit" disabled={loading}>

                            {loading ? "Posting..." : "Post Job"}

                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default PostJob;
