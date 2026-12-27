import { motion } from "framer-motion";
import {
    Sprout,
    Target,
    Eye,
    Heart,
    Users,
    Handshake,
    Leaf,
    TrendingUp,
    ShieldCheck,
    ArrowRight,
    Lightbulb,
    Globe
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

import farmerImage from "../assets/images/veg-2.jpeg";
import farmerStory from "../assets/images/veg-4.jpeg";
import farmImage from "../assets/images/farm-6.jpg";
import produceImage from "../assets/images/register-farmer6.jpg";


function About() {

    const navigate = useNavigate();

    const objectives = [
        {
            icon: <Users />,
            title: "Empower Farmers",
            description: "Provide farmers with a digital platform to showcase their agricultural products and connect with buyers."
        },
        {
            icon: <Handshake />,
            title: "Connect Buyers and Farmers",
            description: "Build a common marketplace where agricultural producers and buyers can discover and communicate with each other."
        },
        {
            icon: <TrendingUp />,
            title: "Simplify Agricultural Trading",
            description: "Make product discovery, ordering and order management more convenient through technology."
        },
        {
            icon: <ShieldCheck />,
            title: "Build Digital Trust",
            description: "Create an organized marketplace with dedicated access and tools for farmers, buyers and administrators."
        }
    ];

    return (
        <div className="about-page">

            <Navbar />

            {/* HERO SECTION */}

            <section className="about-hero">

                <img
                    src={farmerImage}
                    alt="Indian farmer standing in agricultural field"
                />

                <div className="about-hero-overlay"></div>

                <motion.div
                    className="about-hero-content"
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >

                    <span>OUR STORY • OUR PURPOSE</span>

                    <h1>
                        Growing Together.
                        <strong> Connecting Agriculture.</strong>
                    </h1>

                    <p>
                        Discover the purpose behind RaithuNestham,
                        a digital agricultural marketplace created
                        to bring farmers and buyers closer.
                    </p>

                    <button onClick={() => navigate("/how-it-works")}>
                        Discover How It Works
                        <ArrowRight size={19} />
                    </button>

                </motion.div>

            </section>


            {/* INTRODUCTION */}

            <section className="about-introduction">

                <div className="about-intro-image">

                    <img
                        src={farmerStory}
                        alt="Farmer working in the agricultural sector"
                    />

                    <div className="about-intro-image-label">
                        <Leaf size={25} />
                        <span>Rooted in Agriculture</span>
                    </div>

                </div>


                <div className="about-intro-content">

                    <span className="about-section-tag">
                        WHO WE ARE
                    </span>

                    <h2>
                        Meet <strong>RaithuNestham.</strong>
                    </h2>

                    <p>
                        RaithuNestham (రైతు నేస్తం) is a digital
                        agricultural marketplace designed to connect
                        farmers and buyers through technology.
                    </p>

                    <p>
                        Agriculture plays an important role in our
                        society. Farmers work throughout the year to
                        produce the crops that support our communities.
                        We believe technology can make it easier for
                        farmers to present their products and connect
                        with potential buyers.
                    </p>

                    <p>
                        Through RaithuNestham, farmers can create
                        profiles, list agricultural products, manage
                        orders and communicate with buyers. Buyers
                        can explore products and place orders through
                        the same platform.
                    </p>

                    <div className="about-intro-highlight">
                        <Sprout size={27} />
                        <strong>
                            A Digital Friend for Every Farmer.
                        </strong>
                    </div>

                </div>

            </section>


            {/* OUR STORY */}

            <section className="about-story-section">

                <div className="about-story-content">

                    <span>THE IDEA BEHIND OUR PROJECT</span>

                    <h2>
                        Agriculture Deserves
                        <strong> Better Digital Connections.</strong>
                    </h2>

                    <p>
                        Agricultural trading involves farmers,
                        buyers, products and markets. Finding a
                        convenient way to connect these participants
                        can be challenging.
                    </p>

                    <p>
                        We developed RaithuNestham with the idea
                        of bringing these activities together
                        in one digital platform.
                    </p>

                    <p>
                        Instead of treating farmers and buyers
                        as separate participants, our platform
                        brings them into one connected marketplace.
                    </p>

                </div>

                <div className="about-story-image">

                    <img
                        src={farmImage}
                        alt="Agricultural landscape"
                    />

                </div>

            </section>


            {/* MISSION AND VISION */}

            <section className="about-purpose-section">

                <div className="about-purpose-heading">

                    <span>WHAT DRIVES US</span>

                    <h2>
                        Our Mission.
                        <strong> Our Vision.</strong>
                    </h2>

                    <p>
                        Building meaningful connections between
                        agricultural communities and technology.
                    </p>

                </div>


                <div className="about-purpose-grid">

                    <div className="about-purpose-card">

                        <div className="about-purpose-icon">
                            <Target size={35} />
                        </div>

                        <span>01 • OUR MISSION</span>

                        <h3>Making Agriculture More Connected</h3>

                        <p>
                            Our mission is to provide a simple digital
                            marketplace where farmers can showcase
                            their harvest, connect with buyers and
                            manage their agricultural orders.
                        </p>

                    </div>


                    <div className="about-purpose-card vision-card">

                        <div className="about-purpose-icon">
                            <Eye size={35} />
                        </div>

                        <span>02 • OUR VISION</span>

                        <h3>A Stronger Agricultural Community</h3>

                        <p>
                            Our vision is to create a connected
                            agricultural ecosystem where technology
                            helps farmers and buyers discover
                            better opportunities.
                        </p>

                    </div>

                </div>

            </section>


            {/* OBJECTIVES */}

            <section className="about-objectives-section">

                <div className="about-purpose-heading">

                    <span>OUR OBJECTIVES</span>

                    <h2>
                        What We Aim
                        <strong> to Achieve.</strong>
                    </h2>

                    <p>
                        Our platform focuses on practical solutions
                        for agricultural marketplace activities.
                    </p>

                </div>


                <div className="about-objectives-grid">

                    {objectives.map((item, index) => (

                        <motion.div
                            className="about-objective-card"
                            key={item.title}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.12 }}
                        >

                            <div className="about-objective-icon">
                                {item.icon}
                            </div>

                            <span>
                                OBJECTIVE {String(index + 1).padStart(2, "0")}
                            </span>

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>

                        </motion.div>

                    ))}

                </div>

            </section>


            {/* AGRICULTURE IMAGE BANNER */}

            <section className="about-agriculture-banner">

                <img
                    src={produceImage}
                    alt="Fresh agricultural produce"
                />

                <div className="about-agriculture-overlay">

                    <Heart size={38} />

                    <h2>
                        Respecting Farmers.
                        <br />
                        Celebrating Agriculture.
                    </h2>

                    <p>
                        Every crop represents hard work.
                        Every farmer deserves opportunity.
                        Every connection can make a difference.
                    </p>

                </div>

            </section>


            {/* OUR PLATFORM */}

            <section className="about-platform-section">

                <div className="about-platform-content">

                    <span>OUR DIGITAL MARKETPLACE</span>

                    <h2>
                        One Platform.
                        <strong> Multiple Possibilities.</strong>
                    </h2>

                    <p>
                        RaithuNestham brings essential marketplace
                        activities together through dedicated
                        experiences for farmers, buyers and administrators.
                    </p>

                    <div className="about-platform-points">

                        <div>
                            <CheckIcon />
                            Farmer product management
                        </div>

                        <div>
                            <CheckIcon />
                            Buyer product discovery and ordering
                        </div>

                        <div>
                            <CheckIcon />
                            Farmer-buyer communication
                        </div>

                        <div>
                            <CheckIcon />
                            Order management and tracking
                        </div>

                    </div>

                    <button onClick={() => navigate("/how-it-works")}>
                        Explore the Platform
                        <ArrowRight size={19} />
                    </button>

                </div>

                <div className="about-platform-image">

                    <img
                        src={farmerImage}
                        alt="Farmer in a green agricultural field"
                    />

                </div>

            </section>


            {/* FINAL CTA */}

            <section className="about-final-section">

                <div>
                    <Globe size={39} />

                    <h2>
                        Let's Grow Together.
                    </h2>

                    <p>
                        Be part of a digital agricultural community
                        that brings farmers and buyers closer.
                    </p>

                    <button onClick={() => navigate("/register")}>
                        Join RaithuNestham
                        <ArrowRight size={19} />
                    </button>
                </div>

            </section>


           

        </div>
    );
}

function CheckIcon() {
    return <span className="about-check-icon">✓</span>;
}

export default About;