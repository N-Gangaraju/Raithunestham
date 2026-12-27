import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Register from "./pages/Register";
import Login from "./pages/Login";

import { Toaster } from "react-hot-toast";

import FarmerDashboard from "./pages/FarmerDashboard";
import BuyerDashboard from "./pages/BuyerDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";

import HowItWorks from "./pages/HowItWorks";
import About from "./pages/About";
import PlaceOrder from "./pages/PlaceOrder";

import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import ScrollToTop from "./components/ScrollToTop";


// ROLE-BASED ROUTE PROTECTION
const ProtectedRoute = ({ allowedRole, children }) => {

    const token = localStorage.getItem("token");
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");

    if (!token || !storedUser) {
        return <Navigate to="/login" replace />;
    }

    const role = storedUser.user?.role;

    if (role !== allowedRole) {

        if (role === "FARMER") {
            return <Navigate to="/farmer-dashboard" replace />;
        }

        if (role === "BUYER") {
            return <Navigate to="/buyer-dashboard" replace />;
        }

        if (role === "ADMIN") {
            return <Navigate to="/" replace />;
        }

        return <Navigate to="/login" replace />;
    }

    return children;
};


function App() {

    const [showLoading, setShowLoading] = useState(true);
    const [fadeLoading, setFadeLoading] = useState(false);

    useEffect(() => {

        const fadeTimer = setTimeout(() => {
            setFadeLoading(true);
        }, 2500);

        const removeTimer = setTimeout(() => {
            setShowLoading(false);
        }, 3200);

        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(removeTimer);
        };

    }, []);


    return (
        <BrowserRouter>
                <ScrollToTop />
            <Toaster
                position="top-right"
                reverseOrder={false}
                toastOptions={{
                    duration: 3000,
                    style: {
                        borderRadius: "10px",
                        fontSize: "14px"
                    }
                }}
            />

            <Routes>

                {/* PUBLIC ROUTES */}

                <Route path="/" element={<Home />} />

                <Route path="/products" element={<Products />} />

                <Route path="/products/:id" element={<ProductDetails />} />

                <Route path="/register" element={<Register />} />

                <Route path="/login" element={<Login />} />

                <Route path="/how-it-works" element={<HowItWorks />} />

                <Route path="/about" element={<About />} />


                {/* FARMER ROUTES */}

                <Route
                    path="/farmer-dashboard"
                    element={
                        <ProtectedRoute allowedRole="FARMER">
                            <FarmerDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/add-product"
                    element={
                        <ProtectedRoute allowedRole="FARMER">
                            <AddProduct />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/edit-product/:id"
                    element={
                        <ProtectedRoute allowedRole="FARMER">
                            <EditProduct />
                        </ProtectedRoute>
                    }
                />


                {/* BUYER ROUTES */}

                <Route
                    path="/buyer-dashboard"
                    element={
                        <ProtectedRoute allowedRole="BUYER">
                            <BuyerDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/place-order/:id"
                    element={
                        <ProtectedRoute allowedRole="BUYER">
                            <PlaceOrder />
                        </ProtectedRoute>
                    }
                />


                {/* ADMIN ROUTE */}

                <Route
                    path="/admin-dashboard"
                    element={
                        <ProtectedRoute allowedRole="ADMIN">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

            </Routes>

            <Footer />


            {/* RAITHUNESTHAM OPENING LOADING SCREEN */}

            {showLoading && (
                <div className={`loading-screen-overlay ${fadeLoading ? "fading" : ""}`}>
                    <LoadingScreen />
                </div>
            )}

        </BrowserRouter>
    );
}

export default App;