import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Login.css";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const response = await API.post("/users/login", {
                email,
                password,
            });

            const data = response.data;

            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);

            setMessage("Login Successful!");

            if (data.role === "ADMIN") {
                window.location.href = "/admin-dashboard";

            } else if (data.role === "EMPLOYER") {
                window.location.href = "/employer-dashboard";

            } else if (data.role === "JOB_SEEKER") {
                window.location.href = "/jobseeker-dashboard";
            }

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Login Failed!"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">

            {/* LEFT SIDE */}

            <div className="login-left">

                <div className="login-brand">
                    <div className="brand-icon">JP</div>
                    <span>JobPortal</span>
                </div>

                <div className="login-left-content">

                    <span className="login-tagline">
                        YOUR CAREER STARTS HERE
                    </span>

                    <h1>
                        Find Your Dream Job.
                        <br />
                        Build Your <span>Future.</span>
                    </h1>

                    <p>
                        Discover exciting career opportunities,
                        connect with employers and take the next
                        step towards your professional success.
                    </p>

                    <div className="login-benefits">

                        <div className="login-benefit">
                            <span className="benefit-check">✓</span>
                            Explore exciting job opportunities
                        </div>

                        <div className="login-benefit">
                            <span className="benefit-check">✓</span>
                            Track your job applications
                        </div>

                        <div className="login-benefit">
                            <span className="benefit-check">✓</span>
                            Connect with potential employers
                        </div>

                    </div>

                    <div className="login-quote">
                        "Your next opportunity could change
                        your future."
                    </div>

                </div>

                <div className="login-left-footer">
                    © 2026 JobPortal. All Rights Reserved.
                </div>

            </div>

            {/* RIGHT SIDE */}

            <div className="login-right">

                <div className="login-card">

                    <div className="login-card-icon">
                        <span>↗</span>
                    </div>

                    <h2>Welcome Back!</h2>

                    <p className="login-subtitle">
                        Please enter your details to sign in.
                    </p>

                    {message && (
                        <div className={
                            message === "Login Successful!"
                                ? "login-message success"
                                : "login-message"
                        }>
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleLogin}>

                        <label htmlFor="login-email">
                            Email Address
                        </label>

                        <input
                            id="login-email"
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="username"
                            required
                        />

                        <div className="password-label-row">
                            <label htmlFor="login-password">
                                Password
                            </label>
                        </div>

                        <div className="password-input-wrapper">

                            <input
                                id="login-password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                            />

                            <button
                                type="button"
                                className="show-password-btn"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>

                        </div>

                        <button
                            type="submit"
                            className="login-submit-btn"
                            disabled={loading}
                        >
                            {loading ? "Signing In..." : "Sign In"}
                            {!loading && <span>→</span>}
                        </button>

                    </form>

                    <div className="login-divider">
                        <span>WELCOME TO JOBPORTAL</span>
                    </div>

                    <p className="login-footer">
                        Don't have an account?
                        <Link to="/register"> Create Account</Link>
                    </p>

                </div>

                <div className="login-right-footer">
                    Secure Login | Your Career, Our Priority
                </div>

            </div>

        </div>
    );
}

export default Login;