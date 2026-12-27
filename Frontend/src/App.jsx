
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

// Job Seeker Pages
import JobSeekerDashboard from "./pages/JobSeekerDashboard";
import BrowseJobs from "./pages/BrowseJobs";
import MyApplications from "./pages/MyApplications";
import ApplicationHistory from "./pages/ApplicationHistory";
import Profile from "./pages/Profile";
import SavedJobs from "./pages/SavedJobs";
import Notifications from "./pages/Notifications";

// Employer Pages
import EmployerDashboard from "./pages/EmployerDashboard";
import EmployerJobs from "./pages/EmployerJobs";
import EmployerApplications from "./pages/EmployerApplications";
import PostJob from "./pages/PostJob";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminJobs from "./pages/AdminJobs";
import AdminApplications from "./pages/AdminApplications";
import CreateEmployer from "./pages/CreateEmployer";

import "./App.css";

// Home Page
function Home() {

    return (
        <div className="home-container">

            <nav className="navbar">

                <h2>JobPortal</h2>

                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/browse-jobs">Find Jobs</Link>
                    <a href="#about">About</a>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </div>

            </nav>

            <section className="hero-section">

                <h1>Find Your Dream Job Today</h1>

                <p>
                    Discover thousands of job opportunities
                    and take the next step in your career.
                </p>

                <Link to="/browse-jobs" className="hero-btn">
                    Explore Jobs
                </Link>

            </section>

            <section className="features-section" id="about">

                <h2>Why Choose JobPortal?</h2>

                <div className="features-container">

                    <div className="feature-card">
                        <h3>Find Jobs</h3>
                        <p>
                            Explore job opportunities from different
                            companies and industries.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>Apply Easily</h3>
                        <p>
                            Apply for jobs and track your application
                            status in one place.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>For Employers</h3>
                        <p>
                            Post job openings and manage applications
                            from potential candidates.
                        </p>
                    </div>

                </div>

            </section>

            <footer className="footer">
                <p>
                    © 2026 JobPortal. All Rights Reserved.
                </p>
            </footer>

        </div>
    );
}

// Main App
function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Home */}
                <Route path="/" element={<Home />} />

                {/* Authentication */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Job Seeker Routes */}
                <Route
                    path="/jobseeker-dashboard"
                    element={<JobSeekerDashboard />}
                />

                <Route
                    path="/browse-jobs"
                    element={<BrowseJobs />}
                />

                <Route
                    path="/my-applications"
                    element={<MyApplications />}
                />

                <Route
                    path="/application-history/:applicationId"
                    element={<ApplicationHistory />}
                />

                <Route
                    path="/profile"
                    element={<Profile />}
                />

                <Route
                    path="/saved-jobs"
                    element={<SavedJobs />}
                />

                <Route
                    path="/notifications"
                    element={<Notifications />}
                />

                {/* Employer Routes */}
                <Route
                    path="/employer-dashboard"
                    element={<EmployerDashboard />}
                />

                <Route
                    path="/employer-jobs"
                    element={<EmployerJobs />}
                />

                <Route
                    path="/employer-applications"
                    element={<EmployerApplications />}
                />

                <Route
                    path="/post-job"
                    element={<PostJob />}
                />

                {/* Admin Routes */}
                <Route
                    path="/admin-dashboard"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/admin-users"
                    element={<AdminUsers />}
                />

                <Route
                    path="/admin-jobs"
                    element={<AdminJobs />}
                />

                <Route
                    path="/admin-applications"
                    element={<AdminApplications />}
                />

                {/* Create Employer */}
                <Route
                    path="/create-employer"
                    element={<CreateEmployer />}
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;
