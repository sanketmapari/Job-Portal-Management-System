
import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Admin.css";

function CreateEmployer() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: ""
    });

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setMessageType("");

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.password ||
            !formData.phone.trim()
        ) {
            setMessage("Please fill in all fields.");
            setMessageType("error");
            return;
        }

        if (formData.password.length < 6) {
            setMessage("Password must be at least 6 characters.");
            setMessageType("error");
            return;
        }

        setLoading(true);

        try {
            const response = await API.post(
                "/admin/create-employer",
                {
                    name: formData.name.trim(),
                    email: formData.email.trim(),
                    password: formData.password,
                    phone: formData.phone.trim()
                }
            );

            setMessage(
                response.data?.message ||
                "Employer account created successfully!"
            );

            setMessageType("success");

            setFormData({
                name: "",
                email: "",
                password: "",
                phone: ""
            });

        } catch (err) {
            const responseData = err.response?.data;

            setMessage(
                responseData?.message ||
                (typeof responseData === "string"
                    ? responseData
                    : null) ||
                err.message ||
                "Unable to create employer."
            );

            setMessageType("error");

        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        window.location.href = "/login";
    };

    return (
        <div className="admin-container">

		
		{/* ADMIN NAVBAR */}

		<nav className="admin-navbar">

		    <Link to="/admin-dashboard" className="admin-brand">
		        Job<span>Portal</span>
		    </Link>

		    <div className="admin-nav-links">

		        <Link to="/admin-dashboard">
		            Dashboard
		        </Link>

		        <Link to="/admin-users">
		            Users
		        </Link>

		        <Link to="/admin-jobs">
		            Jobs
		        </Link>

		        <Link
		            to="/admin-applications"
		            
		        >
		            Applications
		        </Link>

		        <Link to="/create-employer" className="admin-nav-active">
		            Create Employer
		        </Link>

		        <button onClick={handleLogout}>
		            Logout
		        </button>

		    </div>

		</nav>


            {/* MAIN CONTENT */}

            <main className="admin-content">

                <div className="employer-page-layout">

                    {/* LEFT INFORMATION PANEL */}

                    <div className="employer-info-panel">

                        <div className="employer-info-icon">
                            <span>+</span>
                        </div>

                        <span className="employer-info-tag">
                            ADMINISTRATION
                        </span>

                        <h1>
                            Create Employer
                            <br />
                            <span>Account.</span>
                        </h1>

                        <p>
                            Add a new employer to JobPortal.
                            Employers can manage their company
                            profile, post jobs and review applications.
                        </p>

                        <div className="employer-info-list">

                            <div>
                                <span>✓</span>
                                Create employer accounts
                            </div>

                            <div>
                                <span>✓</span>
                                Enable job posting access
                            </div>

                            <div>
                                <span>✓</span>
                                Manage recruitment activities
                            </div>

                        </div>

                        <div className="employer-info-footer">
                            Employer accounts created here are assigned
                            the EMPLOYER role.
                        </div>

                    </div>

                    {/* RIGHT FORM PANEL */}

                    <div className="employer-form-card">

                        <div className="employer-form-heading">

                            <span className="employer-form-label">
                                NEW ACCOUNT
                            </span>

                            <h2>Create Employer Account</h2>

                            <p>
                                Enter the employer details below.
                            </p>

                        </div>

                        {/* MESSAGE */}

                        {message && (
                            <div className={`employer-alert ${messageType}`}>
                                <span>
                                    {messageType === "success" ? "✓" : "!"}
                                </span>

                                {message}
                            </div>
                        )}

                        {/* FORM */}

                        <form onSubmit={handleSubmit}>

                            {/* NAME */}

                            <div className="employer-input-group">

                                <label htmlFor="employer-name">
                                    Employer Name
                                </label>

                                <div className="employer-input-wrapper">
                                    <span>👤</span>

                                    <input
                                        id="employer-name"
                                        type="text"
                                        name="name"
                                        placeholder="Enter employer name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        autoComplete="off"
                                        required
                                    />
                                </div>

                            </div>

                            {/* EMAIL */}

                            <div className="employer-input-group">

                                <label htmlFor="employer-email">
                                    Email Address
                                </label>

                                <div className="employer-input-wrapper">
                                    <span>✉</span>

                                    <input
                                        id="employer-email"
                                        type="email"
                                        name="email"
                                        placeholder="Enter email address"
                                        value={formData.email}
                                        onChange={handleChange}
                                        autoComplete="off"
                                        required
                                    />
                                </div>

                            </div>

                            {/* PASSWORD */}

                            <div className="employer-input-group">

                                <label htmlFor="employer-password">
                                    Password
                                </label>

                                <div className="employer-input-wrapper">

                                    <span>🔒</span>

                                    <input
                                        id="employer-password"
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Create password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        autoComplete="new-password"
                                        minLength={6}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="employer-password-toggle"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>

                                </div>

                                <small>
                                    Minimum 6 characters required.
                                </small>

                            </div>

                            {/* PHONE */}

                            <div className="employer-input-group">

                                <label htmlFor="employer-phone">
                                    Phone Number
                                </label>

                                <div className="employer-input-wrapper">
                                    <span>☎</span>

                                    <input
                                        id="employer-phone"
                                        type="tel"
                                        name="phone"
                                        placeholder="Enter phone number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        autoComplete="off"
                                        required
                                    />
                                </div>

                            </div>

                            {/* SUBMIT */}

                            <button
                                type="submit"
                                className="create-employer-btn"
                                disabled={loading}
                            >
                                {loading
                                    ? "Creating Account..."
                                    : "Create Employer Account"
                                }

                                {!loading && <span>→</span>}
                            </button>

                        </form>

                        <div className="employer-form-note">
                            <span>🔐</span>
                            This action is available to administrators only.
                        </div>

                    </div>

                </div>

            </main>

        </div>
    );
}

export default CreateEmployer;
