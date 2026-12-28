
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Register.css";

function Register() {
    const navigate = useNavigate();

    const [accountType, setAccountType] = useState("JOB_SEEKER");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        education: ""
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

    const handleRegister = async (e) => {
        e.preventDefault();

        setMessage("");
        setMessageType("");

        if (formData.password.length < 6) {
            setMessage("Password must be at least 6 characters.");
            setMessageType("error");
            return;
        }

        setLoading(true);

        try {
            const endpoint =
                accountType === "EMPLOYER"
                    ? "/users/register-employer"
                    : "/users/register";

            const registrationData = {
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password,
                phone: formData.phone.trim()
            };

            if (accountType === "JOB_SEEKER") {
                registrationData.education = formData.education.trim();
            }

            const response = await API.post(endpoint, registrationData);

            if (response.status === 200 || response.status === 201) {
                setMessage(
                    accountType === "EMPLOYER"
                        ? "Employer registration successful! You can login now."
                        : "Job Seeker registration successful! You can login now."
                );

                setMessageType("success");

                setFormData({
                    name: "",
                    email: "",
                    password: "",
                    phone: "",
                    education: ""
                });

                setTimeout(() => {
                    navigate("/login", { replace: true });
                }, 1500);
            }

        } catch (error) {
            console.error("Registration Error:", error);

            setMessage(
                error.response?.data?.message ||
                error.response?.data ||
                "Registration Failed! Please try again."
            );

            setMessageType("error");

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-container">

            {/* LEFT SIDE */}

            <div className="register-left">

                <div className="register-brand">
                    <div className="register-brand-icon">JP</div>
                    <span>JobPortal</span>
                </div>

                <div className="register-left-content">

                    <span className="register-tagline">
                        START YOUR JOURNEY TODAY
                    </span>

                    <h1>
                        Create Your Account.
                        <br />
                        Shape Your <span>Future.</span>
                    </h1>

                    <p>
                        Join JobPortal to discover career opportunities,
                        connect with companies and build your professional
                        journey with confidence.
                    </p>

                    <div className="register-benefits">

                        <div className="register-benefit">
                            <span className="register-benefit-check">✓</span>
                            Create your professional profile
                        </div>

                        <div className="register-benefit">
                            <span className="register-benefit-check">✓</span>
                            Explore opportunities and careers
                        </div>

                        <div className="register-benefit">
                            <span className="register-benefit-check">✓</span>
                            Connect with employers and candidates
                        </div>

                    </div>

                    <div className="register-quote">
                        "Every great career begins with one step."
                    </div>

                </div>

                <div className="register-left-footer">
                    © 2026 JobPortal. All Rights Reserved.
                </div>

            </div>

            {/* RIGHT SIDE */}

            <div className="register-right">

                <div className="register-card">

                    <div className="register-card-icon">
                        <span>+</span>
                    </div>

                    <h2>Create Account</h2>

                    <p className="register-subtitle">
                        Fill in your details to get started.
                    </p>

                    {/* ACCOUNT TYPE */}

                    <div className="account-type-selection">

                        <button
                            type="button"
                            className={
                                accountType === "JOB_SEEKER"
                                    ? "account-type-btn active"
                                    : "account-type-btn"
                            }
                            onClick={() => {
                                setAccountType("JOB_SEEKER");
                                setMessage("");
                                setMessageType("");
                            }}
                        >
                            <span className="account-type-icon">👤</span>
                            <span>Job Seeker</span>
                        </button>

                        <button
                            type="button"
                            className={
                                accountType === "EMPLOYER"
                                    ? "account-type-btn active"
                                    : "account-type-btn"
                            }
                            onClick={() => {
                                setAccountType("EMPLOYER");
                                setMessage("");
                                setMessageType("");
                            }}
                        >
                            <span className="account-type-icon">🏢</span>
                            <span>Employer</span>
                        </button>

                    </div>

                    {message && (
                        <div className={`register-message ${messageType}`}>
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleRegister}>

                        {/* NAME */}

                        <label htmlFor="register-name">
                            {accountType === "EMPLOYER"
                                ? "Employer Name"
                                : "Full Name"}
                        </label>

                        <input
                            id="register-name"
                            type="text"
                            name="name"
                            placeholder={
                                accountType === "EMPLOYER"
                                    ? "Enter employer name"
                                    : "Enter your full name"
                            }
                            value={formData.name}
                            onChange={handleChange}
                            autoComplete="name"
                            required
                        />

                        {/* EMAIL */}

                        <label htmlFor="register-email">
                            Email Address
                        </label>

                        <input
                            id="register-email"
                            type="email"
                            name="email"
                            placeholder="Enter your email address"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                            required
                        />

                        {/* PHONE */}

                        <label htmlFor="register-phone">
                            Phone Number
                        </label>

                        <input
                            id="register-phone"
                            type="tel"
                            name="phone"
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            autoComplete="tel"
                            required
                        />

                        {/* PASSWORD */}

                        <div className="register-password-label">
                            <label htmlFor="register-password">
                                Password
                            </label>
                        </div>

                        <div className="register-password-wrapper">

                            <input
                                id="register-password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Create your password"
                                value={formData.password}
                                onChange={handleChange}
                                autoComplete="new-password"
                                minLength={6}
                                required
                            />

                            <button
                                type="button"
                                className="register-show-password"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>

                        </div>

                        {/* EDUCATION - JOB SEEKER ONLY */}

                        {accountType === "JOB_SEEKER" && (
                            <>
                                <label htmlFor="register-education">
                                    Education
                                </label>

                                <input
                                    id="register-education"
                                    type="text"
                                    name="education"
                                    placeholder="Example: B.Tech, BCA, MCA"
                                    value={formData.education}
                                    onChange={handleChange}
                                    required
                                />
                            </>
                        )}

                        {/* SUBMIT */}

                        <button
                            type="submit"
                            className="register-submit-btn"
                            disabled={loading}
                        >
                            {loading
                                ? "Creating Account..."
                                : accountType === "EMPLOYER"
                                    ? "Register as Employer"
                                    : "Register as Job Seeker"
                            }

                            {!loading && <span>→</span>}
                        </button>

                    </form>

                    <div className="register-divider">
                        <span>WELCOME TO JOBPORTAL</span>
                    </div>

                    <p className="register-footer">
                        Already have an account?
                        <Link to="/login"> Sign In</Link>
                    </p>

                </div>

                <div className="register-right-footer">
                    Secure Registration | Your Career, Our Priority
                </div>

            </div>

        </div>
    );
}

export default Register;
