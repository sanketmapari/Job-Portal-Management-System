
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Profile.css";

function Profile() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        role: "",
        phone: "",
        skills: "",
        education: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Change Password State
    const [showPasswordForm, setShowPasswordForm] = useState(false);

    const [passwordData, setPasswordData] = useState({
        oldPassword: "",
        newPassword: ""
    });

    const [passwordLoading, setPasswordLoading] = useState(false);
    const [passwordError, setPasswordError] = useState("");

    // Load Profile
    useEffect(() => {
        let ignore = false;

        const fetchProfile = async () => {
            try {
                const response = await API.get("/users/profile");

                if (!ignore) {
                    setProfile({
                        name: response.data.name || "",
                        email: response.data.email || "",
                        role: response.data.role || "",
                        phone: response.data.phone || "",
                        skills: response.data.skills || "",
                        education: response.data.education || ""
                    });
                }

            } catch (err) {
                if (!ignore) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to load profile."
                    );
                }

            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        fetchProfile();

        return () => {
            ignore = true;
        };
    }, []);

    // Handle Profile Input
    const handleProfileChange = (e) => {
        const { name, value } = e.target;

        setProfile((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Update Profile
    const handleUpdateProfile = async (e) => {
        e.preventDefault();

        setSaving(true);
        setMessage("");
        setError("");

        try {
            const response = await API.put("/users/profile", {
                name: profile.name,
                phone: profile.phone,
                skills: profile.skills,
                education: profile.education
            });

            setMessage(
                typeof response.data === "string"
                    ? response.data
                    : "Profile updated successfully!"
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update profile."
            );

        } finally {
            setSaving(false);
        }
    };

    // Handle Password Input
    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPasswordData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Open Password Popup
    const openPasswordPopup = () => {
        setPasswordData({
            oldPassword: "",
            newPassword: ""
        });

        setPasswordError("");
        setShowPasswordForm(true);
    };

    // Close Password Popup
    const closePasswordPopup = () => {
        if (passwordLoading) return;

        setShowPasswordForm(false);

        setPasswordData({
            oldPassword: "",
            newPassword: ""
        });

        setPasswordError("");
    };

    // Change Password
    const handleChangePassword = async (e) => {
        e.preventDefault();
        setPasswordError("");

        if (!passwordData.oldPassword || !passwordData.newPassword) {
            setPasswordError("Please fill all password fields.");
            return;
        }

        if (passwordData.newPassword.length < 6) {
            setPasswordError(
                "New password must contain at least 6 characters."
            );
            return;
        }

        if (passwordData.oldPassword === passwordData.newPassword) {
            setPasswordError(
                "New password must be different from old password."
            );
            return;
        }

        setPasswordLoading(true);

        try {
            await API.put("/users/change-password", {
                oldPassword: passwordData.oldPassword,
                newPassword: passwordData.newPassword
            });

            setPasswordData({
                oldPassword: "",
                newPassword: ""
            });

            setShowPasswordForm(false);
            setMessage("Password changed successfully!");
            setError("");

        } catch (err) {
            setPasswordError(
                err.response?.data?.message ||
                "Unable to change password. Check your old password."
            );

        } finally {
            setPasswordLoading(false);
        }
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/login");
    };

    // Loading Screen
    if (loading) {
        return (
            <div className="profile-loading">
                <div className="profile-spinner"></div>
                <h3>Loading Your Profile...</h3>
                <p>Please wait a moment.</p>
            </div>
        );
    }

    return (
        <div className="profile-page">

            {/* Navbar */}
            <nav className="profile-navbar">

                <h2
                    className="profile-brand"
                    onClick={() => navigate("/jobseeker-dashboard")}
                >
                    <span>Job</span>Portal
                </h2>

                <div className="profile-nav-actions">

                    <button
                        type="button"
                        className="profile-dashboard-btn"
                        onClick={() => navigate("/jobseeker-dashboard")}
                    >
                        Dashboard
                    </button>

                    

                    <button
                        type="button"
                        className="profile-logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </nav>

            {/* Main Content */}
            <main className="profile-container">

                <div className="profile-heading">

                    <div>
                        <span className="profile-subtitle">
                            ACCOUNT SETTINGS
                        </span>

                        <h1>My Profile</h1>

                        <p>
                            Manage your personal information and
                            keep your professional profile updated.
                        </p>
                    </div>

                </div>

                {/* Profile Overview */}
                <section className="profile-overview">

                    <div className="profile-avatar">
                        {profile.name
                            ? profile.name.charAt(0).toUpperCase()
                            : "U"}
                    </div>

                    <div className="profile-overview-details">

                        <h2>{profile.name || "User"}</h2>

                        <p>{profile.email}</p>

                        <span className="profile-role-badge">
                            {profile.role || "JOB SEEKER"}
                        </span>

                    </div>

                </section>

                {/* Profile Form Card */}
                <section className="profile-card">

                    <div className="profile-card-heading">
                        <div>
                            <h2>Personal Information</h2>
                            <p>
                                Update your details and professional
                                information.
                            </p>
                        </div>

                        <span className="profile-card-icon">👤</span>
                    </div>

                    {message && (
                        <div className="profile-success">
                            <span>✓</span>
                            {message}
                        </div>
                    )}

                    {error && (
                        <div className="profile-error">
                            {error}
                        </div>
                    )}

                    <form
                        className="profile-form"
                        onSubmit={handleUpdateProfile}
                    >

                        <div className="profile-form-grid">

                            <div className="profile-field">
                                <label htmlFor="profile-name">
                                    Full Name
                                </label>

                                <input
                                    id="profile-name"
                                    type="text"
                                    name="name"
                                    value={profile.name}
                                    onChange={handleProfileChange}
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label htmlFor="profile-email">
                                    Email Address
                                </label>

                                <input
                                    id="profile-email"
                                    type="email"
                                    value={profile.email}
                                    disabled
                                />

                                <small>Email address cannot be changed.</small>
                            </div>

                            <div className="profile-field">
                                <label htmlFor="profile-role">
                                    Account Role
                                </label>

                                <input
                                    id="profile-role"
                                    type="text"
                                    value={profile.role}
                                    disabled
                                />
                            </div>

                            <div className="profile-field">
                                <label htmlFor="profile-phone">
                                    Phone Number
                                </label>

                                <input
                                    id="profile-phone"
                                    type="tel"
                                    name="phone"
                                    value={profile.phone}
                                    onChange={handleProfileChange}
                                    placeholder="Enter phone number"
                                />
                            </div>

                            <div className="profile-field profile-full-width">
                                <label htmlFor="profile-skills">
                                    Professional Skills
                                </label>

                                <textarea
                                    id="profile-skills"
                                    name="skills"
                                    value={profile.skills}
                                    onChange={handleProfileChange}
                                    rows="4"
                                    placeholder="Example: Java, Spring Boot, React, MySQL"
                                />
                            </div>

                            <div className="profile-field profile-full-width">
                                <label htmlFor="profile-education">
                                    Education
                                </label>

                                <textarea
                                    id="profile-education"
                                    name="education"
                                    value={profile.education}
                                    onChange={handleProfileChange}
                                    rows="4"
                                    placeholder="Enter your educational qualifications"
                                />
                            </div>

                        </div>

                        <div className="profile-form-footer">

                            <p>
                                Keep your profile updated to improve
                                your job opportunities.
                            </p>

                            <button
                                type="submit"
                                className="profile-update-btn"
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving Changes..."
                                    : "Save Changes"}
                            </button>

                        </div>

                    </form>

                </section>

                {/* Security Card */}
                <section className="profile-security-card">

                    <div className="security-icon">🔒</div>

                    <div className="security-details">
                        <h3>Account Security</h3>
                        <p>
                            Protect your account by updating your
                            password regularly.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={openPasswordPopup}
                    >
                        Change Password
                    </button>

                </section>

            </main>

            {/* Change Password Modal */}
            {showPasswordForm && (
                <div
                    className="password-modal-overlay"
                    onClick={closePasswordPopup}
                >

                    <div
                        className="password-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="password-modal-header">

                            <div>
                                <span className="password-modal-subtitle">
                                    ACCOUNT SECURITY
                                </span>

                                <h2>Change Password</h2>

                                <p>
                                    Create a strong password for your account.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="password-close-btn"
                                onClick={closePasswordPopup}
                                disabled={passwordLoading}
                                aria-label="Close password form"
                            >
                                ×
                            </button>

                        </div>

                        <form
                            className="password-modal-form"
                            onSubmit={handleChangePassword}
                        >

                            {passwordError && (
                                <div className="profile-error">
                                    {passwordError}
                                </div>
                            )}

                            <div className="profile-field">
                                <label htmlFor="old-password">
                                    Current Password
                                </label>

                                <input
                                    id="old-password"
                                    type="password"
                                    name="oldPassword"
                                    value={passwordData.oldPassword}
                                    onChange={handlePasswordChange}
                                    placeholder="Enter current password"
                                    autoComplete="current-password"
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label htmlFor="new-password">
                                    New Password
                                </label>

                                <input
                                    id="new-password"
                                    type="password"
                                    name="newPassword"
                                    value={passwordData.newPassword}
                                    onChange={handlePasswordChange}
                                    placeholder="Enter new password"
                                    minLength="6"
                                    autoComplete="new-password"
                                    required
                                />

                                <small>
                                    Password must contain at least 6 characters.
                                </small>
                            </div>

                            <div className="password-modal-actions">

                                <button
                                    type="button"
                                    className="password-cancel-btn"
                                    onClick={closePasswordPopup}
                                    disabled={passwordLoading}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="password-submit-btn"
                                    disabled={passwordLoading}
                                >
                                    {passwordLoading
                                        ? "Updating..."
                                        : "Update Password"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>
            )}

            {/* Footer */}
            <footer className="profile-footer">
                <p>
                    © {new Date().getFullYear()} JobPortal.
                    All rights reserved.
                </p>
            </footer>

        </div>
    );
}

export default Profile;
