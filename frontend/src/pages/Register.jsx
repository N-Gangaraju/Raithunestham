import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    User, Mail, Lock, Phone, Eye, EyeOff,
    Leaf, ArrowRight
} from "lucide-react";
import toast from "react-hot-toast";

import { registerUser } from "../services/authService";

import farmerImage from "../assets/images/register-farmer1.jpg";
import buyerImage from "../assets/images/register-farmer8.jpg";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        role: "FARMER"
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const isFarmer = formData.role === "FARMER";

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRoleChange = (role) => {
        setFormData({
            ...formData,
            role
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password.length < 8) {
            toast.error("Password must contain at least 8 characters");
            return;
        }

        try {
            setLoading(true);

            await registerUser(formData);

            toast.success("Registration successful! Please login.");

            navigate("/login");

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">

            <div className="register-card">
            {/* LEFT IMAGE SECTION */}

            <section
                className="register-visual"
                style={{
                    backgroundImage: `linear-gradient(
                        to top,
                        rgba(5, 48, 24, 0.92),
                        rgba(5, 48, 24, 0.10)
                    ), url(${isFarmer ? farmerImage : buyerImage})`
                }}
            >

                <Link to="/" className="register-brand">
                    
                </Link>

                <div className="register-visual-content">

                   

                    <h1>
                        {isFarmer
                            ? "Growing Together. Growing Stronger."
                            : "Fresh from Farms. Direct to You."
                        }
                    </h1>

                    <p>
                        {isFarmer
                            ? "Showcase your harvest, reach more buyers and grow your agricultural business with RaithuNestham."
                            : "Discover fresh agricultural products and connect directly with farmers across Telangana."
                        }
                    </p>

                    <div className="register-trust">
                        <Leaf size={18} />
                        Connecting Farmers. Empowering Agriculture.
                    </div>

                </div>

            </section>


            {/* RIGHT REGISTRATION SECTION */}

            <section className="register-form-section">

                <div className="register-form-container">

                    <div className="register-mobile-brand">
                        <Leaf size={27} />
                        RaithuNestham
                    </div>

                    <div className="register-heading">
                        <span>JOIN OUR COMMUNITY</span>
                        <h2>Create Your Account</h2>
                        <p>
                            Start your journey with RaithuNestham today.
                        </p>
                    </div>


                    {/* ROLE SELECTOR */}

                    <div className="register-role-selector">

                        <button
                            type="button"
                            className={isFarmer ? "active" : ""}
                            onClick={() => handleRoleChange("FARMER")}
                        >
                            <span>🌾</span>
                            <div>
                                <strong>Farmer</strong>
                                <small>Sell your harvest</small>
                            </div>
                        </button>

                        <button
                            type="button"
                            className={!isFarmer ? "active" : ""}
                            onClick={() => handleRoleChange("BUYER")}
                        >
                            <span>🛒</span>
                            <div>
                                <strong>Buyer</strong>
                                <small>Explore products</small>
                            </div>
                        </button>

                    </div>


                    {/* REGISTRATION FORM */}

                    <form onSubmit={handleSubmit}>

                        <label>Full Name</label>

                        <div className="register-input">
                            <User size={19} />

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>


                        <label>Email Address</label>

                        <div className="register-input">
                            <Mail size={19} />

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>


                        <label>Phone Number <span>(Optional)</span></label>

                        <div className="register-input">
                            <Phone size={19} />

                            <input
                                type="tel"
                                name="phone"
                                placeholder="Enter your phone number"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>


                        <label>Password</label>

                        <div className="register-input">
                            <Lock size={19} />

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Minimum 8 characters"
                                value={formData.password}
                                onChange={handleChange}
                                minLength={8}
                                required
                            />

                            <button
                                type="button"
                                className="register-eye"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword
                                    ? <EyeOff size={19} />
                                    : <Eye size={19} />
                                }
                            </button>
                        </div>


                        <button
                            type="submit"
                            className="register-submit"
                            disabled={loading}
                        >
                            {loading ? "Creating Account..." : "Create Account"}

                            {!loading && <ArrowRight size={19} />}
                        </button>

                    </form>


                    <div className="register-login-link">
                        Already have an account?
                        <Link to="/login"> Sign in</Link>
                    </div>

                    <Link to="/" className="register-back-home">
                        ← Back to Home
                    </Link>

                </div>

            </section>
            </div>

        </div>
    );
}

export default Register;