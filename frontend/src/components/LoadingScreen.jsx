import React from "react";
import "./LoadingScreen.css";
import farmerImage from "../assets/images/farmer-logo2.png";

const LoadingScreen = () => {
    return (
        <div className="raithu-loading-screen">

            <div className="loading-glow"></div>

            <div className="loading-content">

                <div className="loading-logo">
                    <img src={farmerImage} alt="Indian Farmer" />
                </div>

                <h1>
                    RAITHU<span>NESTHAM</span>
                </h1>

                <h2>రైతు నేస్తం</h2>

                <p className="loading-tagline">
                    Connecting Farmers. Empowering Agriculture.
                </p>

                <div className="loading-animation">
                    <div className="loading-progress">
                        <div className="loading-progress-fill"></div>
                    </div>
                </div>

                <p className="loading-message">
                    Growing opportunities for farmers...
                </p>

            </div>

            <div className="loading-footer">
                Together for a Better Farming Future
            </div>

        </div>
    );
};

export default LoadingScreen;