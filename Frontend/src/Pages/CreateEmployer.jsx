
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
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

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
        setError("");

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.password.trim() ||
            !formData.phone.trim()
        ) {
            setError("Please fill in all fields.");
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
                "Employer created successfully!"
            );

            setFormData({
                name: "",
                email: "",
                password: "",
                phone: ""
            });

        } catch (err) {

            const responseData = err.response?.data;

            setError(
                responseData?.message ||
                (typeof responseData === "string"
                    ? responseData
                    : null) ||
                err.message ||
                "Unable to create employer."
            );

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

            {/* Admin Navbar */}
            <nav className="admin-navbar">

                <h2>JobPortal Admin</h2>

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

                    <Link to="/admin-applications">
                        Applications
                    </Link>

                    <Link to="/create-employer">
                        Create Employer
                    </Link>

                    <button onClick={handleLogout}>
                        Logout
                    </button>

                </div>

            </nav>

            {/* Main Content */}
            <main className="admin-content">

                <div className="create-employer-container">

                    <h2>Create Employer Account</h2>

                    <p>
                        Enter employer details below.
                    </p>

                    {/* Success Message */}
                    {message && (
                        <div className="admin-message">
                            {message}
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="admin-error">
                            {error}
                        </div>
                    )}

                    {/* Employer Form */}
                    <form
                        onSubmit={handleSubmit}
                        autoComplete="off"
                    >

                        {/* Employer Name */}
                        <div className="employer-form-group">

                            <label>Employer Name</label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter employer name"
                                value={formData.name}
                                onChange={handleChange}
                                autoComplete="off"
                                required
                            />

                        </div>

                        {/* Employer Email */}
                        <div className="employer-form-group">

                            <label>Email Address</label>

                            <input
                                type="email"
                                name="employer_email"
                                placeholder="Enter employer email address"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        email: e.target.value
                                    }))
                                }
                                autoComplete="off"
                                required
                            />

                        </div>

                        {/* Employer Password */}
                        <div className="employer-form-group">

                            <label>Password</label>

                            <input
                                type="password"
                                name="employer_new_password"
                                placeholder="Create employer password"
                                value={formData.password}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        password: e.target.value
                                    }))
                                }
                                autoComplete="new-password"
                                minLength={6}
                                required
                            />

                        </div>

                        {/* Phone Number */}
                        <div className="employer-form-group">

                            <label>Phone Number</label>

                            <input
                                type="tel"
                                name="phone"
                                placeholder="Enter phone number"
                                value={formData.phone}
                                onChange={handleChange}
                                autoComplete="off"
                                required
                            />

                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="create-employer-btn"
                            disabled={loading}
                        >

                            {loading
                                ? "Creating..."
                                : "Create Employer"
                            }

                        </button>

                    </form>

                </div>

            </main>

        </div>
    );
}

export default CreateEmployer;
