import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Package, MapPin, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import { getProductById } from "../services/productService";
import { placeOrder } from "../services/orderService";

import paddyImage from "../assets/images/paddy.jpg";

const PlaceOrder = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [deliveryAddress, setDeliveryAddress] = useState("");
    const [loading, setLoading] = useState(true);
    const [placingOrder, setPlacingOrder] = useState(false);

    useEffect(() => {

        const fetchProduct = async () => {
            try {
                const data = await getProductById(id);
                setProduct(data);
            } catch (error) {
                console.error(error);
                toast.error("Unable to load product.");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();

    }, [id]);

    const totalAmount = product
        ? Number(product.pricePerUnit) * Number(quantity)
        : 0;

    const handlePlaceOrder = async (e) => {

        e.preventDefault();

        if (!quantity || Number(quantity) <= 0) {
            toast.error("Enter a valid quantity.");
            return;
        }

        if (Number(quantity) > Number(product.quantityAvailable)) {
            toast.error("Requested quantity exceeds available stock.");
            return;
        }

        if (!deliveryAddress.trim()) {
            toast.error("Please enter your delivery address.");
            return;
        }

        try {

            setPlacingOrder(true);

            const orderData = {
                productId: Number(id),
                quantity: Number(quantity),
                deliveryAddress: deliveryAddress.trim()
            };

            await placeOrder(orderData);

            toast.success("Order placed successfully!");

            navigate("/buyer-dashboard");

        } catch (error) {

            console.error("Order placement failed:", error);

            toast.error(
                error.response?.data?.message ||
                "Unable to place order."
            );

        } finally {
            setPlacingOrder(false);
        }
    };

    if (loading) {
        return <div className="details-loading">Loading checkout...</div>;
    }

    if (!product) {
        return <div className="details-loading">Product not found.</div>;
    }

    const productImage =
        product.imageUrl &&
        product.imageUrl.startsWith("https://") &&
        product.imageUrl !== "string"
            ? product.imageUrl
            : paddyImage;

    return (
        <>
            <Navbar />

            <div className="checkout-page">

                <div className="checkout-container">

                    <button
                        className="checkout-back"
                        onClick={() => navigate(`/products/${id}`)}
                    >
                        <ArrowLeft size={19} />
                        Back to Product
                    </button>

                    <div className="checkout-heading">
                        <h1>Complete Your Order</h1>
                        <p>Review your product and confirm your purchase.</p>
                    </div>

                    <div className="checkout-content">

                        {/* PRODUCT DETAILS */}

                        <div className="checkout-product-card">

                            <img
                                src={productImage}
                                alt={product.cropName}
                                onError={(e) => {
                                    e.currentTarget.src = paddyImage;
                                }}
                            />

                            <div className="checkout-product-info">

                                <span className="checkout-label">
                                    SELECTED PRODUCT
                                </span>

                                <h2>{product.cropName}</h2>

                                <p>
                                    ₹{Number(product.pricePerUnit).toLocaleString("en-IN")}
                                    / {product.unit}
                                </p>

                                <span className="checkout-stock">
                                    <Package size={16} />
                                    {product.quantityAvailable} {product.unit} available
                                </span>

                            </div>

                        </div>

                        {/* ORDER FORM */}

                        <form
                            className="checkout-form"
                            onSubmit={handlePlaceOrder}
                        >

                            <h2>
                                <ShoppingBag size={22} />
                                Order Information
                            </h2>

                            <label>Quantity ({product.unit})</label>

                            <input
                                type="number"
                                min="0.01"
                                max={product.quantityAvailable}
                                step="0.01"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                required
                            />

                            <label>Delivery Address</label>

                            <textarea
                                placeholder="Enter your complete delivery address..."
                                value={deliveryAddress}
                                onChange={(e) => setDeliveryAddress(e.target.value)}
                                rows="4"
                                required
                            />

                            <div className="checkout-total">

                                <div>
                                    <span>Product</span>
                                    <strong>{product.cropName}</strong>
                                </div>

                                <div>
                                    <span>Quantity</span>
                                    <strong>
                                        {quantity || 0} {product.unit}
                                    </strong>
                                </div>

                                <div className="checkout-grand-total">
                                    <span>Total Amount</span>
                                    <strong>
                                        ₹{totalAmount.toLocaleString("en-IN", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </strong>
                                </div>

                            </div>

                            <button
                                type="submit"
                                className="checkout-confirm-btn"
                                disabled={placingOrder}
                            >
                                {placingOrder
                                    ? "Placing Order..."
                                    : "Confirm Order"}
                            </button>

                        </form>

                    </div>

                </div>

            </div>
        </>
    );
};

export default PlaceOrder;