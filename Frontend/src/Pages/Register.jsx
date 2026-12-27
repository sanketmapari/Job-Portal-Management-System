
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
        education: "",
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Handle registration
    const handleRegister = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const endpoint =
                accountType === "EMPLOYER"
                    ? "/users/register-employer"
                    : "/users/register";

            const registrationData = {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                phone: formData.phone,
            };

            if (accountType === "JOB_SEEKER") {
                registrationData.education = formData.education;
            }

            const response = await API.post(
                endpoint,
                registrationData
            );

            if (response.status === 200 || response.status === 201) {
                setMessage(
                    accountType === "EMPLOYER"
                        ? "Employer registration successful! You can login now."
                        : "Job Seeker registration successful! You can login now."
                );

                setFormData({
                    name: "",
                    email: "",
                    password: "",
                    phone: "",
                    education: "",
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

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-container">

            <div className="register-card">

                <h2>Create Account</h2>

                <p>Join JobPortal and get started</p>

                {message && (
                    <div className="register-message">
                        {message}
                    </div>
                )}

                {/* Account Type Selection */}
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
                        }}
                    >
                        Job Seeker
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
                        }}
                    >
                        Employer
                    </button>

                </div>

                <form onSubmit={handleRegister}>

                    {/* Name */}
                    <label>
                        {accountType === "EMPLOYER"
                            ? "Employer Name"
                            : "Full Name"}
                    </label>

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={
                            accountType === "EMPLOYER"
                                ? "Enter employer name"
                                : "Enter your name"
                        }
                        required
                    />

                    {/* Email */}
                    <label>Email</label>

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                    />

                    {/* Password */}
                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Create password"
                        required
                        minLength="6"
                    />

                    {/* Phone */}
                    <label>Phone</label>

                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                        required
                    />

                    {/* Education - Only Job Seeker */}
                    {accountType === "JOB_SEEKER" && (
                        <>
                            <label>Education</label>

                            <input
                                type="text"
                                name="education"
                                value={formData.education}
                                onChange={handleChange}
                                placeholder="Example: B.Tech"
                                required
                            />
                        </>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Registering..."
                            : accountType === "EMPLOYER"
                                ? "Register as Employer"
                                : "Register as Job Seeker"}
                    </button>

                </form>

                <p className="register-footer">
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>

            </div>

        </div>
    );
}

export default Register;
