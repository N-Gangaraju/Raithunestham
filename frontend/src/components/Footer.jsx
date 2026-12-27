import { Link } from "react-router-dom";
import {
    Leaf,
    MapPin,
    Phone,
    Mail,
    ArrowUpRight,
    Heart
} from "lucide-react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="main-footer">

            <div className="footer-container">

                {/* BRAND SECTION */}
                <div className="footer-brand">
                    <div className="footer-logo">
                        <div className="footer-logo-icon">
                            <Leaf size={27} />
                        </div>
                        <h2>Raithu<span>Nestham</span></h2>
                    </div>

                    <p className="footer-brand-description">
                        Connecting farmers and buyers through technology.
                        Empowering agriculture, supporting farmers, and
                        building a stronger agricultural community.
                    </p>

                    <div className="footer-location">
                        <MapPin size={18} />
                        <span>Telangana, India</span>
                    </div>
                </div>

                {/* QUICK LINKS */}
                <div className="footer-links">
                    <h3>Quick Links</h3>

                    <Link to="/">Home</Link>
                    <Link to="/products">Explore Products</Link>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Join RaithuNestham</Link>
                </div>

                {/* PLATFORM */}
                <div className="footer-links">
                    <h3>Our Platform</h3>

                    <a href="/#about">About Us</a>
                    <a href="/#how-it-works">How It Works</a>
                    <a href="/#products">Featured Products</a>
                </div>

                {/* FOUNDER */}
                <div className="footer-founder">
                    <span className="footer-founder-label">
                        THE PERSON BEHIND THE VISION
                    </span>

                    <h3>Founder</h3>

                    <h2>Nagam Raju</h2>

                    <p>
                        Building meaningful connections between
                        farmers and buyers through innovation.
                    </p>

                    <a href="tel:8464091858" className="footer-contact">
                        <Phone size={17} />
                        +91 84640 91858
                        <ArrowUpRight size={15} />
                    </a>
                </div>

            </div>

            {/* FOOTER BOTTOM */}
            <div className="footer-bottom">

                <p>
                    © {new Date().getFullYear()} RaithuNestham.
                    All Rights Reserved.
                </p>

                <p className="footer-made">
                    Made with <Heart size={15} fill="currentColor" />
                    for Indian Agriculture
                </p>

                <span>🌾 Empowering Farmers. Growing Together.</span>

            </div>

        </footer>
    );
}

export default Footer;