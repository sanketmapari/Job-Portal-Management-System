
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

    // Change Password Popup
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

        setProfile(previous => ({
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

        setPasswordData(previous => ({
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

            // Close popup after successful update
            setShowPasswordForm(false);

            // Show success message on profile page
            setMessage("Password changed successfully!");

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

    if (loading) {
        return (
            <div className="profile-loading">
                Loading Profile...
            </div>
        );
    }

    return (

        <div className="profile-page">

            {/* Navbar */}
            <nav className="profile-navbar">

                <h2>Job Portal</h2>

                <div>

                    <button
                        type="button"
                        onClick={() => navigate("/jobseeker-dashboard")}
                    >
                        Dashboard
                    </button>

                    <button
                        type="button"
                        className="navbar-password-btn"
                        onClick={openPasswordPopup}
                    >
                        Change Password
                    </button>

                    <button
                        type="button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </nav>

            {/* Profile Content */}
            <div className="profile-container">

                <h2>My Profile</h2>

                <p>View and update your personal information.</p>

                {/* Profile Form */}
                <div className="profile-card">

                    <h3>Personal Information</h3>

                    {message && (
                        <p className="profile-success">
                            {message}
                        </p>
                    )}

                    {error && (
                        <p className="profile-error">
                            {error}
                        </p>
                    )}

                    <form
                        className="profile-form"
                        onSubmit={handleUpdateProfile}
                    >

                        <div className="profile-field">

                            <label>Full Name</label>

                            <input
                                type="text"
                                name="name"
                                value={profile.name}
                                onChange={handleProfileChange}
                                required
                            />

                        </div>

                        <div className="profile-field">

                            <label>Email</label>

                            <input
                                type="email"
                                value={profile.email}
                                disabled
                            />

                        </div>

                        <div className="profile-field">

                            <label>Role</label>

                            <input
                                type="text"
                                value={profile.role}
                                disabled
                            />

                        </div>

                        <div className="profile-field">

                            <label>Phone</label>

                            <input
                                type="text"
                                name="phone"
                                value={profile.phone}
                                onChange={handleProfileChange}
                            />

                        </div>

                        <div className="profile-field">

                            <label>Skills</label>

                            <textarea
                                name="skills"
                                value={profile.skills}
                                onChange={handleProfileChange}
                                rows="3"
                            />

                        </div>

                        <div className="profile-field">

                            <label>Education</label>

                            <textarea
                                name="education"
                                value={profile.education}
                                onChange={handleProfileChange}
                                rows="3"
                            />

                        </div>

                        <button
                            type="submit"
                            className="profile-update-btn"
                            disabled={saving}
                        >
                            {saving ? "Updating..." : "Update Profile"}
                        </button>

                    </form>

                </div>

            </div>

            {/* Change Password Popup */}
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

                                <h2>Change Password</h2>

                                <p>
                                    Update your account password securely.
                                </p>

                            </div>

                            <button
                                type="button"
                                className="password-close-btn"
                                onClick={closePasswordPopup}
                                disabled={passwordLoading}
                            >
                                ×
                            </button>

                        </div>

                        <form
                            className="password-modal-form"
                            onSubmit={handleChangePassword}
                        >

                            {passwordError && (
                                <p className="profile-error">
                                    {passwordError}
                                </p>
                            )}

                            <div className="profile-field">

                                <label>Current Password</label>

                                <input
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

                                <label>New Password</label>

                                <input
                                    type="password"
                                    name="newPassword"
                                    value={passwordData.newPassword}
                                    onChange={handlePasswordChange}
                                    placeholder="Enter new password"
                                    minLength="6"
                                    autoComplete="new-password"
                                    required
                                />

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
                                    className="profile-update-btn"
                                    disabled={passwordLoading}
                                >
                                    {passwordLoading
                                        ? "Changing..."
                                        : "Update Password"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>

    );

}

export default Profile;
