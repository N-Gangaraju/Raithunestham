import { Link, useNavigate, useLocation } from "react-router-dom";
import {
    Leaf,
    ChevronDown,
    UserRound,
    Rocket,
    UserCircle,
    LayoutDashboard
} from "lucide-react";

import {
    getCurrentUser,
    isLoggedIn,
    logoutUser
} from "../services/authUtils";

function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const currentUser = getCurrentUser();
    const user = currentUser?.user ?? currentUser;
    const loggedIn = isLoggedIn();

    // Navigate to the correct dashboard based on role
    const handleDashboard = () => {
        if (user?.role === "FARMER") {
            navigate("/farmer-dashboard");
        } else if (user?.role === "BUYER") {
            navigate("/buyer-dashboard");
        } else if (user?.role === "ADMIN") {
            navigate("/admin-dashboard");
        } else {
            navigate("/login");
        }
    };

    const handleLogout = () => {
        logoutUser();
        navigate("/login");
    };

   const handleMyProfile = () => {

        if (user?.role === "FARMER") {
            navigate("/farmer-dashboard?tab=My%20Profile");

        } else if (user?.role === "BUYER") {
            localStorage.setItem("buyerActiveTab", "My Profile");
            navigate("/buyer-dashboard");

        } else if (user?.role === "ADMIN") {
            navigate("/admin-dashboard");

        } else {
            navigate("/login");
        }
    };

    return (
        <nav className="navbar">

            <Link to="/" className="brand">
                <div className="brand-icon">
                    <Leaf size={42} />
                </div>

                <div>
                    <h2>RaithuNestham</h2>
                    <span>🌿 రైతు నేస్తం</span>
                </div>
            </Link>

            <div className="nav-links">

                <Link
                    to="/"
                    className={location.pathname === "/" ? "active" : ""}
                >
                    Home
                </Link>

                <Link
                    to="/products"
                    className={
                        location.pathname.startsWith("/products")
                            ? "active"
                            : ""
                    }
                >
                    Explore Products <ChevronDown size={15} />
                </Link>

                <Link to="/how-it-works">How It Works</Link>
                <Link to="/about">About Us</Link>

            </div>

            <div className="nav-actions">

                {loggedIn ? (
                    <>
                        <span className="nav-user-name">
                            <UserRound size={18} />
                            {user?.name || "Welcome"}
                        </span>

                        {/* DASHBOARD BUTTON */}
                        <button
                            className="login-btn"
                            onClick={handleDashboard}
                        >
                            <LayoutDashboard size={18} />
                            Dashboard
                        </button>

                        <button
                            className="login-btn"
                            onClick={handleMyProfile}
                        >
                            <UserCircle size={18} />
                            My Profile
                        </button>

                        <button
                            className="login-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            className="login-btn"
                            onClick={() => navigate("/login")}
                        >
                            <UserRound size={19} /> Login
                        </button>

                        <button
                            className="get-started-btn"
                            onClick={() => navigate("/register")}
                        >
                            <Rocket size={18} /> Get Started
                        </button>
                    </>
                )}

            </div>

        </nav>
    );
}

export default Navbar;