import { motion } from "framer-motion";
import {
  Search,
  ArrowRight,
  Leaf,
  Handshake,
  ShieldCheck,
  UserRound,
  Rocket,
  ChevronDown,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getCurrentUser, isLoggedIn, logoutUser } from "../services/authUtils";
import { useNavigate } from "react-router-dom";
import heroFarmer from "../assets/images/hero-farmer.png";
import raithuStory from "../assets/images/dev-farmer-2.png";
import veg3 from "../assets/images/veg-3.jpeg";
import veg1 from "../assets/images/veg-1.jpeg";
import paddyImage from "../assets/images/paddy.jpg";
import cottonImage from "../assets/images/cotton.jpg";
import maizeImage from "../assets/images/maize.jpg";
import mirchiImage from "../assets/images/mirchi-1.jpg";
import farm1 from "../assets/images/farm-1.jpg";
import Navbar from "../components/Navbar";
import { useState } from "react";


function Home() {

    
    const navigate = useNavigate();
    const user = getCurrentUser();
    const loggedIn = isLoggedIn();

    const handleLogout = () => {
        logoutUser();
        navigate("/login");
    };
    const [homeSearch, setHomeSearch] = useState("");
  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">

        <img
          src={heroFarmer}
          alt="Indian farmer holding freshly harvested paddy"
          className="hero-image"
        />

        <div className="hero-overlay"></div>

          <Navbar />

        {/* HERO CONTENT */}
        <div className="hero-content">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >

            <span className="hero-tag">
              🌿 FARMERS' FRIEND • BUYERS' TRUST
            </span>

            <h1>
              We Are One,
              <br />
              <span>We Become One.</span>
            </h1>

            <p className="hero-description">
              Support Local Farmers&nbsp; • &nbsp;
              Get Fresh Produce&nbsp; • &nbsp;
              Build a Better Tomorrow
            </p>

            <div className="hero-search">
              <Search size={23} />

              <input
                  type="text"
                  placeholder="Search for crops like paddy, cotton, maize..."
                  value={homeSearch}
                  onChange={(e) => setHomeSearch(e.target.value)}
                  onKeyDown={(e) => {
                      if (e.key === "Enter") {
                          navigate(`/products?search=${encodeURIComponent(homeSearch)}`);
                      }
                  }}
              />

              <button
                  onClick={() => {
                      navigate(`/products?search=${encodeURIComponent(homeSearch)}`);
                  }}
              >
                  Explore Products <ArrowRight size={19} />
              </button>
          </div>

            {/* TRUST BADGES */}
            <div className="trust-badges">

              <div className="trust-item">
                <Leaf size={34} />
                <div>
                  <strong>100%</strong>
                  <span>Farm Fresh</span>
                </div>
              </div>

              <div className="trust-item">
                <Handshake size={36} />
                <div>
                  <strong>Direct from</strong>
                  <span>Farmers</span>
                </div>
              </div>

              <div className="trust-item">
                <ShieldCheck size={36} />
                <div>
                  <strong>Trusted</strong>
                  <span>Marketplace</span>
                </div>
              </div>

            </div>

          </motion.div>

        </div>

      </section>

           {/* RAITHUNESTHAM INTRODUCTION */}

        <section className="story-section project-intro" id="project-intro">

          <div className="story-image">
            <img
              src={raithuStory}
              alt="RaithuNestham connecting farmers and technology"
            />
          </div>

          <div className="story-content">

            <span className="story-tag">
              INTRODUCING RAITHUNESTHAM
            </span>

            <h2>
              Technology Meets Agriculture.
              <span> Together, We Grow.</span>
            </h2>

            <h3>What is RaithuNestham?</h3>

            <p>
              RaithuNestham is a digital agricultural marketplace
              that brings farmers and buyers together on one platform.
              Our mission is to make agricultural trading simpler
              and create better opportunities for farmers.
            </p>

            <p>
              Farmers can showcase their harvest, manage their
              products and connect directly with buyers. Buyers
              can discover agricultural produce, explore prices
              and conveniently place orders.
            </p>

            <div className="story-highlight">
              🌾 Empowering Farmers. Connecting Buyers. Growing Together.
            </div>

          </div>

        </section>
          {/* STORY SECTION 1 */}
    <section className="story-section story-one" id="about">

      <div className="story-image">
        <img
          src={veg3}
          alt="Fresh agricultural produce"
        />
      </div>

      <div className="story-content">
        <span className="story-tag">OUR ROOTS • OUR PRIDE</span>

        <h2>
          Every Harvest Has a Story.
          <span> Every Farmer Has a Dream.</span>
        </h2>

        <p>
          Behind every grain of rice and every crop is a farmer
          who works tirelessly through every season.
          Their dedication feeds millions, yet their efforts
          deserve greater recognition and opportunities.
        </p>

        <p>
          At RaithuNestham, we believe every farmer deserves
          a stronger connection to the market and a brighter future.
        </p>

        <div className="story-highlight">
          🌱 Respecting the hands that feed our nation.
        </div>
      </div>

    </section>


    {/* STORY SECTION 2 */}
    <section className="story-section story-two" id="how-it-works">

      <div className="story-content">
        <span className="story-tag">BRIDGING THE GAP</span>

        <h2>
          From the Hands That Grow,
          <span> To the People Who Need.</span>
        </h2>

        <p>
          We bring farmers and buyers together through one
          simple digital marketplace.
        </p>

        <div className="story-points">
          <div>
            <span>🌾</span>
            <div>
              <h3>For Farmers</h3>
              <p>Showcase your harvest and connect with buyers.</p>
            </div>
          </div>

          <div>
            <span>🛒</span>
            <div>
              <h3>For Buyers</h3>
              <p>Discover agricultural products directly from farmers.</p>
            </div>
          </div>

          <div>
            <span>🤝</span>
            <div>
              <h3>For Everyone</h3>
              <p>Build stronger relationships through trust.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="story-image">
        <img
          src={farm1}
          alt="Fresh agricultural produce"
        />
      </div>

    </section>


    {/* STORY SECTION 3 */}
    <section className="mission-section">

      <div className="mission-overlay">

        <span>OUR VISION • OUR PROMISE</span>

        <h2>
          When Farmers Prosper,
          <br />
          Communities Flourish.
        </h2>

        <p>
          We dream of an agricultural community where farmers
          receive better opportunities, buyers find quality
          produce, and everyone grows together.
        </p>

        <div className="mission-quote">
          "One Community. One Connection. One Future."
        </div>

      </div>

    </section>

    {/* FEATURED PRODUCTS */}
      <section className="featured-section" id="products">

        <div className="section-heading">
          <span>🌿</span>
          <h2>Featured Products</h2>
          <span>🌿</span>
        </div>

        <p className="featured-description">
          Explore the best agricultural produce directly from Telangana farmers.
        </p>

        <div className="product-grid">

          <div className="product-card">
             <div className="product-image rice-bg">
                <span className="product-badge">Popular</span>
                <img src={paddyImage} alt="Premium Paddy" />
              </div>
            <div className="product-info">
              <span className="product-category">GRAINS</span>
              <h3>Premium Paddy</h3>
              <p className="product-location">📍 Rajanna Sircilla, Telangana</p>
              <div className="product-bottom">
                <div>
                  <strong>₹2,400</strong>
                  <span>/ Quintal</span>
                </div>
                <span className="stock-label">Available</span>
              </div>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image cotton-bg">
              <span className="product-badge">Quality</span>
              <img src={cottonImage} alt="Natural Cotton" />
            </div>
            <div className="product-info">
              <span className="product-category">CASH CROPS</span>
              <h3>Natural Cotton</h3>
              <p className="product-location">📍 Karimnagar, Telangana</p>
              <div className="product-bottom">
                <div>
                  <strong>₹7,000</strong>
                  <span>/ Quintal</span>
                </div>
                <span className="stock-label">Available</span>
              </div>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image maize-bg">
              <span className="product-badge">Fresh</span>
              <img src={maizeImage} alt="Fresh Maize" />
            </div>
            <div className="product-info">
              <span className="product-category">GRAINS</span>
              <h3>Fresh Maize</h3>
              <p className="product-location">📍 Jagtial, Telangana</p>
              <div className="product-bottom">
                <div>
                  <strong>₹2,200</strong>
                  <span>/ Quintal</span>
                </div>
                <span className="stock-label">Available</span>
              </div>
            </div>
          </div>

          <div className="product-card">
            <div className="product-image maize-bg">
              <span className="product-badge">Fresh</span>
              <img src={mirchiImage} alt="Fresh Mirchi" />
            </div>
            <div className="product-info">
              <span className="product-category">MIRCHI</span>
              <h3>Fresh Mirchi</h3>
              <p className="product-location">📍 Jogapur, Telangana</p>
              <div className="product-bottom">
                <div>
                  <strong>₹20.50</strong>
                  <span>/ KG</span>
                </div>
                <span className="stock-label">Available</span>
              </div>
            </div>
          </div>

        </div>

          <br />
          <br />
        <Link to="/products" className="explore-products-btn">
          Explore All Products →
        </Link>

      </section>

    </div>
  );
}

export default Home;