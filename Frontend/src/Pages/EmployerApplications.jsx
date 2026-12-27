
import { useEffect, useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import API from "../services/api";

import "./Employer.css";

function EmployerApplications() {

    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    // Fetch Employer Applications
    useEffect(() => {

        let ignore = false;

        API.get("/applications/employer/my")

            .then((response) => {

                if (!ignore) {

                    setApplications(response.data || []);

                    setLoading(false);

                }

            })

            .catch((err) => {

                if (!ignore) {

                    console.error("Applications Error:", err);

                    setError(
                        err.response?.data?.message ||
                        "Failed to load applications."
                    );

                    setLoading(false);

                }

            });

        return () => {

            ignore = true;

        };

    }, []);

    // Update Application Status
    const updateStatus = async (applicationId, status) => {

        try {

            await API.put(
                `/applications/employer/${applicationId}/status`,
                { status }
            );

            setApplications((previousApplications) =>

                previousApplications.map((application) =>

                    application.applicationId === applicationId

                        ? { ...application, status }

                        : application

                )

            );

            alert("Application status updated successfully!");

        } catch (err) {

            console.error("Status Update Error:", err);

            alert(
                err.response?.data?.message ||
                "Failed to update application status."
            );

        }

    };

    // Logout
    const handleLogout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("role");

        navigate("/login");

    };

    return (

        <div className="employer-container">

            {/* Navbar */}

            <nav className="employer-navbar">

                <h2>JobPortal Employer</h2>

                <div className="employer-nav-links">

                    <Link to="/employer-dashboard">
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

            {/* Page Content */}

            <div className="employer-content">

                <h2>Received Applications</h2>

                {loading && <p>Loading applications...</p>}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {!loading && !error && applications.length === 0 && (
                    <p>No applications received yet.</p>
                )}

                {/* Applications List */}

                <div className="applications-list">

                    {applications.map((application) => (

                        <div
                            className="application-card"
                            key={application.applicationId}
                        >

                            <h3>{application.jobSeekerName}</h3>

                            <p>
                                <strong>Job Title:</strong>{" "}
                                {application.jobTitle}
                            </p>

                            <p>
                                <strong>Company Name:</strong>{" "}
                                {application.companyName || "Not Available"}
                            </p>

                            <p>
                                <strong>Email:</strong>{" "}
                                {application.email}
                            </p>

                            <p>
                                <strong>Phone:</strong>{" "}
                                {application.phone || "Not Available"}
                            </p>

                            <p>
                                <strong>Skills:</strong>{" "}
                                {application.skills || "Not Available"}
                            </p>

                            <p>
                                <strong>Education:</strong>{" "}
                                {application.education || "Not Available"}
                            </p>

                            <p>
                                <strong>Status:</strong>{" "}
                                {application.status}
                            </p>

                            <div className="application-actions">

                                <button
                                    onClick={() =>
                                        updateStatus(
                                            application.applicationId,
                                            "UNDER_REVIEW"
                                        )
                                    }
                                >
                                    Under Review
                                </button>

                                <button
                                    onClick={() =>
                                        updateStatus(
                                            application.applicationId,
                                            "ACCEPTED"
                                        )
                                    }
                                >
                                    Accept
                                </button>

                                <button
                                    onClick={() =>
                                        updateStatus(
                                            application.applicationId,
                                            "REJECTED"
                                        )
                                    }
                                >
                                    Reject
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    );

}

export default EmployerApplications;
