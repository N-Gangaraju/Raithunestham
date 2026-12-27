import { motion } from "framer-motion";
import {
    Sprout,
    UserRound,
    Package,
    ShoppingCart,
    Search,
    MessageCircle,
    Handshake,
    CheckCircle,
    ArrowRight,
    ClipboardList,
    Truck,
    TrendingUp,
    ShieldCheck
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

import farmerImage from "../assets/images/farm-7.jpg";
import farmImage from "../assets/images/farm-10.jpg";
import produceImage from "../assets/images/farm-9.jpg";
import paddyImage from "../assets/images/farm-8.jpg";

function HowItWorks() {

    const navigate = useNavigate();

    const farmerSteps = [
        {
            icon: <UserRound />,
            title: "Register as a Farmer",
            description: "Create your account and set up your farmer profile with your farm and location details."
        },
        {
            icon: <Package />,
            title: "Add Your Products",
            description: "List your agricultural products with crop names, descriptions, prices, quantities and photographs."
        },
        {
            icon: <MessageCircle />,
            title: "Connect With Buyers",
            description: "Receive buyer orders and communicate with interested customers through the platform."
        },
        {
            icon: <ClipboardList />,
            title: "Manage Your Orders",
            description: "View incoming orders, accept or reject requests and update order progress."
        },
        {
            icon: <TrendingUp />,
            title: "Grow Your Opportunities",
            description: "Showcase your harvest to more buyers and build stronger market connections."
        }
    ];

    const buyerSteps = [
        {
            icon: <UserRound />,
            title: "Create Your Buyer Account",
            description: "Register on RaithuNestham and access the agricultural marketplace."
        },
        {
            icon: <Search />,
            title: "Explore Agricultural Products",
            description: "Discover available crops and filter products based on your requirements and location."
        },
        {
            icon: <ShoppingCart />,
            title: "Place Your Order",
            description: "Select a product, choose the required quantity and submit your order."
        },
        {
            icon: <MessageCircle />,
            title: "Communicate With Farmers",
            description: "Use the messaging facility to connect with farmers regarding your purchases."
        },
        {
            icon: <CheckCircle />,
            title: "Track Your Orders",
            description: "View your orders and follow their status through the marketplace."
        }
    ];

    const features = [
        {
            icon: <Search />,
            title: "Product Discovery",
            description: "Explore agricultural products and find crops based on your preferences."
        },
        {
            icon: <Handshake />,
            title: "Farmer-Buyer Connection",
            description: "Connect farmers and buyers through a common digital platform."
        },
        {
            icon: <ShoppingCart />,
            title: "Order Management",
            description: "Place orders and manage the ordering process conveniently."
        },
        {
            icon: <ShieldCheck />,
            title: "Role-Based Access",
            description: "Dedicated experiences for farmers, buyers and administrators."
        }
    ];

    return (
        <div className="how-page">

            <Navbar />

            {/* HERO */}

            <section className="how-hero">

                <img
                    src={farmerImage}
                    alt="Farmer working in agricultural fields"
                />

                <div className="how-hero-overlay"></div>

                <motion.div
                    className="how-hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <span>DISCOVER OUR PLATFORM</span>

                    <h1>
                        How <strong>RaithuNestham</strong> Works
                    </h1>

                    <p>
                        A simple digital marketplace connecting farmers
                        and buyers. Discover how every step brings
                        agricultural communities closer.
                    </p>

                    <button onClick={() => navigate("/register")}>
                        Join Our Community <ArrowRight size={19} />
                    </button>
                </motion.div>

            </section>


            {/* INTRODUCTION */}

            <section className="how-intro-section">

                <div className="how-intro-content">

                    <span className="how-section-tag">
                        ONE PLATFORM • TWO JOURNEYS
                    </span>

                    <h2>
                        Bringing Agriculture
                        <span> Closer Through Technology.</span>
                    </h2>

                    <p>
                        RaithuNestham provides a common platform where
                        farmers can showcase their agricultural products
                        and buyers can discover and order produce.
                    </p>

                    <p>
                        From account registration to product listing,
                        order management and communication, the platform
                        makes these activities accessible through one
                        digital marketplace.
                    </p>

                </div>

                <div className="how-intro-image">
                    <img
                        src={farmImage}
                        alt="Agricultural farm"
                    />
                </div>

            </section>


            {/* FARMER JOURNEY */}

            <section className="how-journey-section farmer-journey-section">

                <div className="how-journey-heading">

                    <span>FOR FARMERS</span>

                    <h2>
                        Your Harvest.
                        <strong> Your Opportunities.</strong>
                    </h2>

                    <p>
                        A straightforward journey to showcase your crops
                        and connect with potential buyers.
                    </p>

                </div>


                <div className="how-journey-layout">

                    <div className="how-journey-photo">
                        <img
                            src={paddyImage}
                            alt="Freshly harvested paddy"
                        />

                        <div className="how-photo-caption">
                            <Sprout size={30} />
                            <h3>Every Harvest Matters</h3>
                            <p>Give your agricultural products a digital presence.</p>
                        </div>
                    </div>


                    <div className="how-steps-list">

                        {farmerSteps.map((step, index) => (

                            <motion.div
                                className="how-step-card"
                                key={step.title}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >

                                <div className="how-step-number">
                                    {String(index + 1).padStart(2, "0")}
                                </div>

                                <div className="how-step-icon">
                                    {step.icon}
                                </div>

                                <div>
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                </div>

                            </motion.div>

                        ))}

                    </div>

                </div>

            </section>


            {/* BUYER JOURNEY */}

            <section className="how-journey-section buyer-journey-section">

                <div className="how-journey-heading">

                    <span>FOR BUYERS</span>

                    <h2>
                        Discover Produce.
                        <strong> Connect With Farmers.</strong>
                    </h2>

                    <p>
                        Explore agricultural products, place orders
                        and connect with farmers through one platform.
                    </p>

                </div>


                <div className="how-journey-layout buyer-layout">

                    <div className="how-steps-list">

                        {buyerSteps.map((step, index) => (

                            <motion.div
                                className="how-step-card buyer-how-step"
                                key={step.title}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >

                                <div className="how-step-number">
                                    {String(index + 1).padStart(2, "0")}
                                </div>

                                <div className="how-step-icon">
                                    {step.icon}
                                </div>

                                <div>
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                </div>

                            </motion.div>

                        ))}

                    </div>


                    <div className="how-journey-photo">
                        <img
                            src={produceImage}
                            alt="Fresh agricultural produce"
                        />

                        <div className="how-photo-caption">
                            <ShoppingCart size={30} />
                            <h3>Find What You Need</h3>
                            <p>Explore agricultural products in one place.</p>
                        </div>
                    </div>

                </div>

            </section>


            {/* PLATFORM FEATURES */}

            <section className="how-features-section">

                <div className="how-journey-heading">

                    <span>PLATFORM HIGHLIGHTS</span>

                    <h2>
                        Everything Connected.
                        <strong> One Marketplace.</strong>
                    </h2>

                </div>


                <div className="how-features-grid">

                    {features.map((feature) => (

                        <div className="how-feature-card" key={feature.title}>

                            <div className="how-feature-icon">
                                {feature.icon}
                            </div>

                            <h3>{feature.title}</h3>

                            <p>{feature.description}</p>

                        </div>

                    ))}

                </div>

            </section>


            {/* CTA */}

            <section className="how-final-cta">

                <div>
                    <span>GROW TOGETHER WITH RAITHUNESTHAM</span>

                    <h2>
                        Be Part of a Connected
                        Agricultural Community.
                    </h2>

                    <p>
                        Join our platform and discover a simpler way
                        to connect farmers and buyers.
                    </p>

                    <button onClick={() => navigate("/register")}>
                        Get Started <ArrowRight size={19} />
                    </button>
                </div>

            </section>


           

        </div>
    );
}

export default HowItWorks;