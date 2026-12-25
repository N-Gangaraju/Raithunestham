import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams, Link } from "react-router-dom";
import {
    ArrowLeft,
    Package,
    MapPin,
    IndianRupee,
    ShoppingCart,
    Home,
    Leaf,
    MessageCircle,
    UserCircle,
    ChevronDown
} from "lucide-react";

import { getProductById } from "../services/productService";
import paddyImage from "../assets/images/paddy.jpg";
import bannerImage from "../assets/images/farm-2.jpg";
import Navbar from "../components/Navbar";
import { getCurrentUser, isLoggedIn } from "../services/authUtils";
function ProductDetails() {

    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchProduct = async () => {
            try {
                const data = await getProductById(id);
                setProduct(data);
            } catch (err) {
                setError("Unable to load product details.");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();

    }, [id]);

    if (loading) {
        return (
            <div className="details-loading">
                Loading product details...
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="details-loading">
                {error || "Product not found."}
            </div>
        );
    }

    const productImage =
        product.imageUrl &&
        product.imageUrl.startsWith("https://") &&
        product.imageUrl !== "string"
            ? product.imageUrl
            : paddyImage;

    return (

        <div className="details-page">

            <Navbar />


            {/* PAGE CONTENT */}

            <main className="details-main">

                <div className="details-top">

                    <Link to="/products" className="details-back">
                        <ArrowLeft size={21} />
                        Back to Marketplace
                    </Link>

                    <span className="details-mini-brand">
                        <Leaf size={23} />
                        RaithuNestham
                    </span>

                </div>


                {/* PRODUCT CARD */}

                <section className="details-card">

                    {/* PRODUCT IMAGE */}

                    <div className="details-image-wrapper">

                        <img
                            src={productImage}
                            alt={product.cropName}
                            className="details-product-image"
                            onError={(e) => {
                                e.currentTarget.src = paddyImage;
                            }}
                        />

                        <div className="details-image-badge">
                            <Leaf size={19} />
                            Fresh from Telangana Farmers
                        </div>

                    </div>


                    {/* PRODUCT INFORMATION */}

                    <div className="details-information">

                        <div className="details-availability">
                            <span></span>
                            Available for Purchase
                        </div>

                        <p className="details-category">
                            AGRICULTURAL PRODUCT
                        </p>

                        <h1>{product.cropName}</h1>

                        <div className="details-price">
                            ₹{Number(product.pricePerUnit).toLocaleString("en-IN")}
                            <span> / {product.unit}</span>
                        </div>

                        <p className="details-description">
                            {product.description}
                        </p>

                        <div className="details-separator"></div>

                        <h3 className="details-info-heading">
                            <span>●</span>
                            Product Information
                        </h3>


                        {/* INFORMATION TILES */}

                        <div className="details-info-grid">

                            <div className="details-info-tile">
                                <Package size={30} />

                                <div>
                                    <small>Available Quantity</small>
                                    <strong>
                                        {product.quantityAvailable} {product.unit}
                                    </strong>
                                </div>
                            </div>


                            <div className="details-info-tile">
                                <MapPin size={30} />

                                <div>
                                    <small>Product Location</small>
                                    <strong>Telangana</strong>
                                </div>
                            </div>


                            <div className="details-info-tile">
                                <IndianRupee size={30} />

                                <div>
                                    <small>Pricing</small>
                                    <strong>Per {product.unit}</strong>
                                </div>
                            </div>

                        </div>


                        {/* ORDER BUTTON */}

                            <button
                                className="details-order-button"
                                onClick={() => {
                                    const user = getCurrentUser();

                                    if (!isLoggedIn() || !user?.user) {
                                        navigate("/login");
                                        return;
                                    }

                                    if (user.user.role !== "BUYER") {
                                        alert("Only buyers can place orders.");
                                        return;
                                    }

                                    navigate("/place-order/" + product.id);
                                }}
                            >
                                <ShoppingCart size={23} />
                                Order Now
                            </button>

                    </div>

                </section>


               {/* FARMER SUPPORT BANNER */}

                    <div
                        className="details-farmer-banner"
                        style={{
                            background: "#335e1c",
                            border: "1px solid #d5e5ce",
                            borderRadius: "10px",
                            minHeight: "82px",
                            padding: "8px 15px"
                        }}
                    >

                        {/* LEFT CONTENT */}
                        <div className="details-banner-content">

                            <div className="details-farmer-icon">
                                👨‍🌾
                            </div>

                            <div className="details-banner-text">
                                <h3>Supporting Local Farmers</h3>

                                <p>
                                    Empowering agriculture and connecting farmers
                                    directly with buyers.
                                </p>
                            </div>

                        </div>

                        {/* RIGHT SIDE PHOTO */}
                        <div className="details-banner-image">
                            <img
                                src={bannerImage}
                                alt="Fresh agricultural produce"
                            />
                        </div>

                    </div>

            </main>

        </div>
    );
}

export default ProductDetails;