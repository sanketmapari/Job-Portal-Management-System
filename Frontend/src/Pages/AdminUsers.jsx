
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Admin.css";

function AdminUsers() {

    const [users, setUsers] = useState([]);
    const [role, setRole] = useState("ALL");
    const [message, setMessage] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {

        let isMounted = true;

        const loadUsers = async () => {
            try {
                const response = role === "ALL"
                    ? await API.get("/admin/users")
                    : await API.get(`/admin/users/role/${role}`);

                if (isMounted) {
                    setUsers(response.data);
                    setMessage("");
                }

            } catch {
                if (isMounted) {
                    setMessage("Unable to load users.");
                }
            }
        };

        loadUsers();

        return () => {
            isMounted = false;
        };

    }, [role, refreshKey]);

    const deleteUser = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/admin/users/${id}`);

            setMessage("User deleted successfully.");
            setRefreshKey(prev => prev + 1);

        } catch {
            setMessage("Unable to delete user.");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        window.location.href = "/login";
    };

    return (

        <div className="admin-container">

            <nav className="admin-navbar">

                <h2>JobPortal Admin</h2>

                <div className="admin-nav-links">

                    <Link to="/admin-dashboard">Dashboard</Link>

                    <Link to="/admin-users">Users</Link>

                    <Link to="/admin-jobs">Jobs</Link>

                    <Link to="/admin-applications">Applications</Link>

                    <Link to="/create-employer">Create Employer</Link>

                    <button onClick={handleLogout}>
                        Logout
                    </button>

                </div>

            </nav>

            <main className="admin-content">

                <h1>Manage Users</h1>

                <div className="admin-filter">

                    <label>Filter Users:</label>

                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="ALL">All Users</option>
                        <option value="JOB_SEEKER">Job Seekers</option>
                        <option value="EMPLOYER">Employers</option>
                        <option value="ADMIN">Admins</option>
                    </select>

                </div>

                {message && (
                    <p className="admin-message">{message}</p>
                )}

                <div className="admin-table-wrapper">

                    <table className="admin-table">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Role</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {users.map((user) => (

                                <tr key={user.id}>

                                    <td>{user.id}</td>

                                    <td>{user.name}</td>

                                    <td>{user.email}</td>

                                    <td>{user.phone || "N/A"}</td>

                                    <td>{user.role}</td>

                                    <td>

                                        {user.role !== "ADMIN" && (

                                            <button
                                                className="admin-delete-btn"
                                                onClick={() => deleteUser(user.id)}
                                            >
                                                Delete
                                            </button>

                                        )}

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                    {users.length === 0 && (
                        <p className="admin-empty">
                            No users found.
                        </p>
                    )}

                </div>

            </main>

        </div>
    );
}

export default AdminUsers;
