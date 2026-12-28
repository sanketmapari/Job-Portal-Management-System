
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Admin.css";

function AdminUsers() {

    const [users, setUsers] = useState([]);
    const [role, setRole] = useState("ALL");
    const [search, setSearch] = useState("");
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("success");
    const [loading, setLoading] = useState(true);
    const [refreshKey, setRefreshKey] = useState(0);
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {

        let isMounted = true;

        const loadUsers = async () => {

            setLoading(true);
            setMessage("");

            try {

                const response = role === "ALL"
                    ? await API.get("/admin/users")
                    : await API.get(`/admin/users/role/${role}`);

                if (isMounted) {
                    setUsers(response.data);
                }

            } catch  {

                if (isMounted) {
                    setMessage("Unable to load users. Please try again.");
                    setMessageType("error");
                }

            } finally {

                if (isMounted) {
                    setLoading(false);
                }

            }
        };

        loadUsers();

        return () => {
            isMounted = false;
        };

    }, [role, refreshKey]);

    const filteredUsers = useMemo(() => {

        const searchText = search.toLowerCase().trim();

        return users.filter((user) =>
            (user.name || "").toLowerCase().includes(searchText) ||
            (user.email || "").toLowerCase().includes(searchText) ||
            String(user.id).includes(searchText) ||
            (user.phone || "").toLowerCase().includes(searchText)
        );

    }, [users, search]);

    const totalUsers = users.length;

    const jobSeekers = users.filter(
        user => user.role === "JOB_SEEKER"
    ).length;

    const employers = users.filter(
        user => user.role === "EMPLOYER"
    ).length;

    const admins = users.filter(
        user => user.role === "ADMIN"
    ).length;

    const deleteUser = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user? This action cannot be undone."
        );

        if (!confirmDelete) return;

        setDeletingId(id);
        setMessage("");

        try {

            await API.delete(`/admin/users/${id}`);

            setMessage("User deleted successfully.");
            setMessageType("success");

            setRefreshKey(prev => prev + 1);

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Unable to delete user. Please try again."
            );

            setMessageType("error");

        } finally {

            setDeletingId(null);

        }
    };

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");

        window.location.href = "/login";

    };

    const getRoleClass = (userRole) => {

        switch (userRole) {
            case "ADMIN":
                return "admin-role-badge admin-role-admin";

            case "EMPLOYER":
                return "admin-role-badge admin-role-employer";

            case "JOB_SEEKER":
                return "admin-role-badge admin-role-seeker";

            default:
                return "admin-role-badge";
        }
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

                    <Link
                        to="/admin-users"
                        className="admin-nav-active"
                    >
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

            <main className="admin-content">

                {/* PAGE HEADER */}

                <div className="admin-users-header">

                    <div>
                        <span className="admin-users-label">
                            ADMINISTRATION
                        </span>

                        <h1>Manage Users</h1>

                        <p>
                            View, search, filter and manage all registered
                            users on your JobPortal platform.
                        </p>
                    </div>

                    <div className="admin-users-header-icon">
                        👥
                    </div>

                </div>

                {/* USER STATISTICS */}

                <div className="admin-user-summary">

                    <div className="admin-user-summary-card">

                        <div className="admin-user-summary-icon summary-blue">
                            👥
                        </div>

                        <div>
                            <h3>Total Users</h3>
                            <h2>{totalUsers}</h2>
                        </div>

                    </div>

                    <div className="admin-user-summary-card">

                        <div className="admin-user-summary-icon summary-green">
                            💼
                        </div>

                        <div>
                            <h3>Job Seekers</h3>
                            <h2>{jobSeekers}</h2>
                        </div>

                    </div>

                    <div className="admin-user-summary-card">

                        <div className="admin-user-summary-icon summary-purple">
                            🏢
                        </div>

                        <div>
                            <h3>Employers</h3>
                            <h2>{employers}</h2>
                        </div>

                    </div>

                    <div className="admin-user-summary-card">

                        <div className="admin-user-summary-icon summary-orange">
                            🛡️
                        </div>

                        <div>
                            <h3>Admins</h3>
                            <h2>{admins}</h2>
                        </div>

                    </div>

                </div>

                {/* USER MANAGEMENT */}

                <section className="admin-users-section">

                    <div className="admin-users-section-heading">

                        <div>
                            <h2>User Directory</h2>
                            <p>
                                Manage registered accounts and user roles.
                            </p>
                        </div>

                        <button
                            className="admin-refresh-btn"
                            onClick={() => setRefreshKey(prev => prev + 1)}
                            disabled={loading}
                        >
                            ↻ Refresh
                        </button>

                    </div>

                    {/* SEARCH AND FILTER */}

                    <div className="admin-users-toolbar">

                        <div className="admin-users-search">

                            <span>⌕</span>

                            <input
                                type="text"
                                placeholder="Search by name, email, phone or ID..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                        </div>

                        <div className="admin-users-filter">

                            <label htmlFor="userRoleFilter">
                                Filter by Role
                            </label>

                            <select
                                id="userRoleFilter"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="ALL">All Users</option>
                                <option value="JOB_SEEKER">Job Seekers</option>
                                <option value="EMPLOYER">Employers</option>
                                <option value="ADMIN">Admins</option>
                            </select>

                        </div>

                    </div>

                    {/* MESSAGE */}

                    {message && (

                        <div className={`admin-users-message ${messageType}`}>
                            {message}
                        </div>

                    )}

                    {/* USERS TABLE */}

                    <div className="admin-table-wrapper">

                        {loading ? (

                            <div className="admin-loading">
                                <div className="admin-loader"></div>
                                <p>Loading users...</p>
                            </div>

                        ) : (

                            <table className="admin-table admin-users-table">

                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>User Details</th>
                                        <th>Email Address</th>
                                        <th>Phone</th>
                                        <th>Role</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {filteredUsers.map((user) => (

                                        <tr key={user.id}>

                                            <td>
                                                <span className="admin-user-id">
                                                    #{user.id}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="admin-user-details">

                                                    <div className="admin-user-avatar">
                                                        {(user.name || "U")
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </div>

                                                    <span>
                                                        {user.name || "N/A"}
                                                    </span>

                                                </div>
                                            </td>

                                            <td>
                                                <span className="admin-user-email">
                                                    {user.email || "N/A"}
                                                </span>
                                            </td>

                                            <td>
                                                {user.phone || "N/A"}
                                            </td>

                                            <td>
                                                <span className={getRoleClass(user.role)}>
                                                    {user.role
                                                        ? user.role.replace("_", " ")
                                                        : "UNKNOWN"}
                                                </span>
                                            </td>

                                            <td>

                                                {user.role !== "ADMIN" ? (

                                                    <button
                                                        className="admin-delete-btn"
                                                        onClick={() => deleteUser(user.id)}
                                                        disabled={deletingId === user.id}
                                                    >
                                                        {deletingId === user.id
                                                            ? "Deleting..."
                                                            : "Delete"}
                                                    </button>

                                                ) : (

                                                    <span className="admin-protected-label">
                                                        Protected
                                                    </span>

                                                )}

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        )}

                        {!loading && filteredUsers.length === 0 && (

                            <div className="admin-users-empty">

                                <div>🔍</div>

                                <h3>No Users Found</h3>

                                <p>
                                    No users match your current search or filter.
                                </p>

                            </div>

                        )}

                    </div>

                    {/* TABLE FOOTER */}

                    {!loading && filteredUsers.length > 0 && (

                        <div className="admin-users-table-footer">
                            Showing <strong>{filteredUsers.length}</strong> of{" "}
                            <strong>{users.length}</strong> users
                        </div>

                    )}

                </section>

                {/* FOOTER */}

                <div className="admin-dashboard-footer">
                    <p>
                        © 2026 JobPortal Admin Panel. All rights reserved.
                    </p>
                </div>

            </main>

        </div>

    );

}

export default AdminUsers;
