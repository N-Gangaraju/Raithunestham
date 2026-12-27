
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import toast from "react-hot-toast";
import { loginUser } from "../services/authService";
import farmerImage from "../assets/images/register-farmer5.jpg";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        setLoading(true);

        // Remove any previous login session
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        const response = await loginUser(formData);

        // Validate login response
        if (!response?.token || !response?.user?.role) {
            throw new Error("Invalid login response");
        }

        const role = response.user.role;

        if (!["FARMER", "BUYER", "ADMIN"].includes(role)) {
            throw new Error("Invalid user role");
        }

        // Store credentials only after successful validation
        localStorage.setItem("token", response.token);
        localStorage.setItem("user", JSON.stringify(response));

        toast.success("Login successful!");

        if (role === "FARMER") {
            navigate("/farmer-dashboard", { replace: true });
        } 
        else if (role === "BUYER") {
            navigate("/buyer-dashboard", { replace: true });
        } 
        else if (role === "ADMIN") {
            navigate("/admin-dashboard", { replace: true });
        }

    } catch (error) {

        // Clear any previous session
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        toast.error(
            error.response?.data?.message ||
            error.message ||
            "Invalid email or password"
        );

    } finally {
        setLoading(false);
    }
};

    return (
        <div className="login-page">
            <div className="register-card">

                <section
                    className="register-visual"
                    style={{
                        backgroundImage: `linear-gradient(rgba(0,45,20,.65), rgba(0,45,20,.65)), url(${farmerImage})`
                    }}
                >
                    <div className="register-brand">
                    
                    </div>

                    <div className="register-visual-content">
                        <h1>Welcome Back!</h1>
                        <p>
                            Your farming journey continues here.
                            Connect with farmers and buyers through
                            RaithuNestham.
                        </p>
                    </div>

                    <div className="register-visual-footer">
                        
                    </div>
                </section>

                <section className="register-form-section">
                    <div className="register-form-container">

                        <div className="register-heading">
                            <h2>Login to Your Account</h2>
                            <p>Enter your details to continue</p>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="register-input-group">
                                <label>Email Address</label>
                                <div className="register-input-wrapper">
                                    <Mail size={17} />
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="register-input-group">
                                <label>Password</label>
                                <div className="register-input-wrapper">
                                    <Lock size={17} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                    >
                                        {showPassword
                                            ? <EyeOff size={17} />
                                            : <Eye size={17} />
                                        }
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="register-submit"
                                disabled={loading}
                            >
                                {loading ? "Logging in..." : "Login"}
                            </button>

                        </form>

                        <p className="register-login-link">
                            Don't have an account?{" "}
                            <Link to="/register">Create Account</Link>
                        </p>

                        <Link to="/" className="register-back-home">
                            ← Back to Home
                        </Link>

                    </div>
                </section>

            </div>
        </div>
    );
}

export default Login;