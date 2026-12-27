import { useState, useEffect } from "react";
import {
    LayoutDashboard,
    Package,
    ShoppingBag,
    MessageCircle,
    UserRound,
    Plus,
    TrendingUp,
    Menu,
    X,
    Sprout
} from "lucide-react";

import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import farmerImage from "../assets/images/hero-farmer2.png";
import { useNavigate, useLocation } from "react-router-dom";

import {
    getMyProducts,
    deleteProduct
} from "../services/productService";

import {
    getFarmerOrders,
    updateOrderStatus
} from "../services/orderService";

import {
    getConversations,
    getMessages,
    sendMessage
} from "../services/chatService";

import {
    getFarmerProfile,
    createFarmerProfile,
    updateFarmerProfile
} from "../services/farmerService";

import { getCurrentUser } from "../services/authUtils";

import {
    getStates,
    getDistricts,
    getMandals,
    getVillages
} from "../services/locationService";


function FarmerDashboard() {

 
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [myProducts, setMyProducts] = useState([]);
    const [farmerOrders, setFarmerOrders] = useState([]);
   const [conversations, setConversations] = useState([]);
    const [selectedConversation, setSelectedConversation] = useState(null); 
    const [chatMessages, setChatMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [chatLoading, setChatLoading] = useState(false);

    const [ordersLoading, setOrdersLoading] = useState(false);
    const [productsLoading, setProductsLoading] = useState(false);
    const [messagesLoading, setMessagesLoading] = useState(false);

    const [farmerProfile, setFarmerProfile] = useState(null);
    const [profileLoading, setProfileLoading] = useState(false);

    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [profileSaving, setProfileSaving] = useState(false);

    const [states, setStates] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [mandals, setMandals] = useState([]);
    const [villages, setVillages] = useState([]);

    const [profileForm, setProfileForm] = useState({
        farmName: "",
        address: "",
        stateId: "",
        districtId: "",
        mandalId: "",
        villageId: ""
    });

    const navigate = useNavigate();
    const location = useLocation();

    const currentUser = getCurrentUser();
    const userDetails = currentUser?.user ?? currentUser;
    const [activeTab, setActiveTab] = useState(
        () => new URLSearchParams(location.search).get("tab") || "Overview"
    );

    // DELETE PRODUCT

    const handleDeleteProduct = async (productId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) return;

        try {

            await deleteProduct(productId);

            setMyProducts(prev =>
                prev.filter(product => product.id !== productId)
            );

            toast.success("Product deleted successfully!");

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Failed to delete product"
            );
        }
    };


    // UPDATE ORDER STATUS

    const handleUpdateOrderStatus = async (orderId, status) => {

        try {

            const updatedOrder = await updateOrderStatus(orderId, status);

            setFarmerOrders(prev =>
                prev.map(order =>
                    order.id === orderId ? updatedOrder : order
                )
            );

            toast.success(
                `Order ${status.toLowerCase()} successfully!`
            );

        } catch (error) {

            console.error("Failed to update order:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to update order status"
            );
        }
    };


    // PROFILE STATE CHANGE

    const handleProfileStateChange = async (e) => {

        const stateId = e.target.value;

        setProfileForm(prev => ({
            ...prev,
            stateId,
            districtId: "",
            mandalId: "",
            villageId: ""
        }));

        setDistricts([]);
        setMandals([]);
        setVillages([]);

        if (stateId) {

            try {

                const data = await getDistricts(stateId);
                setDistricts(data);

            } catch (error) {

                console.error(error);
                toast.error("Failed to load districts");
            }
        }
    };


    // PROFILE DISTRICT CHANGE

    const handleProfileDistrictChange = async (e) => {

        const districtId = e.target.value;

        setProfileForm(prev => ({
            ...prev,
            districtId,
            mandalId: "",
            villageId: ""
        }));

        setMandals([]);
        setVillages([]);

        if (districtId) {

            try {

                const data = await getMandals(districtId);
                setMandals(data);

            } catch (error) {

                console.error(error);
                toast.error("Failed to load mandals");
            }
        }
    };


    // PROFILE MANDAL CHANGE

    const handleProfileMandalChange = async (e) => {

        const mandalId = e.target.value;

        setProfileForm(prev => ({
            ...prev,
            mandalId,
            villageId: ""
        }));

        setVillages([]);

        if (mandalId) {

            try {

                const data = await getVillages(mandalId);
                setVillages(data);

            } catch (error) {

                console.error(error);
                toast.error("Failed to load villages");
            }
        }
    };

    //  CREATE PROFILE

    const handleCreateProfile = async () => {
        try {
            const stateList = await getStates();

            setStates(stateList);
            setDistricts([]);
            setMandals([]);
            setVillages([]);

            setProfileForm({
                farmName: "",
                address: "",
                stateId: "",
                districtId: "",
                mandalId: "",
                villageId: ""
            });

            setIsEditingProfile(true);

        } catch (error) {
            console.error("Failed to load locations:", error);
            toast.error("Failed to load location details");
        }
};

    // EDIT PROFILE

    const handleEditProfile = async () => {

        if (!farmerProfile) return;

        try {

            const stateList = await getStates();
            setStates(stateList);

            const districtList = await getDistricts(
                farmerProfile.stateId
            );
            setDistricts(districtList);

            const mandalList = await getMandals(
                farmerProfile.districtId
            );
            setMandals(mandalList);

            const villageList = await getVillages(
                farmerProfile.mandalId
            );
            setVillages(villageList);

            setProfileForm({
                farmName: farmerProfile.farmName || "",
                address: farmerProfile.address || "",
                stateId: String(farmerProfile.stateId),
                districtId: String(farmerProfile.districtId),
                mandalId: String(farmerProfile.mandalId),
                villageId: String(farmerProfile.villageId)
            });

            setIsEditingProfile(true);

        } catch (error) {

            console.error(
                "Failed to load profile locations:",
                error
            );

            toast.error("Failed to load profile details");
        }
    };


    // SAVE PROFILE

    const handleSaveProfile = async () => {
        if (
            !profileForm.farmName ||
            !profileForm.address ||
            !profileForm.stateId ||
            !profileForm.districtId ||
            !profileForm.mandalId ||
            !profileForm.villageId
        ) {
            toast.error("Please fill all profile details");
            return;
        }

        try {
            setProfileSaving(true);

            const isUpdating = Boolean(farmerProfile);

            const payload = {
                farmName: profileForm.farmName,
                address: profileForm.address,
                stateId: Number(profileForm.stateId),
                districtId: Number(profileForm.districtId),
                mandalId: Number(profileForm.mandalId),
                villageId: Number(profileForm.villageId)
            };

            const response = isUpdating
                ? await updateFarmerProfile(payload)
                : await createFarmerProfile(payload);

            setFarmerProfile(response);
            setIsEditingProfile(false);

            toast.success(
                isUpdating
                    ? "Farmer profile updated successfully!"
                    : "Farmer profile created successfully!"
            );

        } catch (error) {
            console.error("Profile save failed:", error);

            toast.error(
                error.response?.data?.message || "Failed to save farmer profile"
            );
        } finally {
            setProfileSaving(false);
        }
    };

    // OPEN CONVERSATION

    const openConversation = async (conversation) => {
        try {
            setSelectedConversation(conversation);
            setChatLoading(true);

            const data = await getMessages(conversation.id);
            setChatMessages(data);

        } catch (error) {
            console.error("Failed to load messages:", error);
            toast.error("Failed to load conversation");
        } finally {
            setChatLoading(false);
        }
    };

    // SEND MESSAGE
    const handleSendMessage = async (e) => {
        e.preventDefault();

        if (!newMessage.trim() || !selectedConversation) {
            return;
        }

        try {
            const sentMessage = await sendMessage(
                selectedConversation.id,
                newMessage.trim()
            );

            setChatMessages((prev) => [...prev, sentMessage]);
            setNewMessage("");

        } catch (error) {
            console.error("Failed to send message:", error);
            toast.error("Failed to send message");
        }
    };

    // LOAD ACTIVE TAB FROM URL

    useEffect(() => {
        const tab = new URLSearchParams(location.search).get("tab");

        if (tab) {
            setActiveTab(tab);
        }
    }, [location.search]);

    // LOAD ACTIVE TAB FROM NAVIGATION

    useEffect(() => {

        if (location.state?.activeTab) {
            setActiveTab(location.state.activeTab);
        }

    }, [location.state]);


    // FETCH MY PRODUCTS

    useEffect(() => {

        const fetchMyProducts = async () => {

            try {

                setProductsLoading(true);

                const data = await getMyProducts();

                setMyProducts(data);

            } catch (error) {

                console.error(
                    "Failed to fetch farmer products:",
                    error
                );

            } finally {

                setProductsLoading(false);
            }
        };

        fetchMyProducts();

    }, []);


    // FETCH FARMER ORDERS

    useEffect(() => {

        const fetchFarmerOrders = async () => {

            try {

                setOrdersLoading(true);

                const data = await getFarmerOrders();

                setFarmerOrders(data);

            } catch (error) {

                console.error(
                    "Failed to fetch farmer orders:",
                    error
                );

                toast.error("Failed to load orders");

            } finally {

                setOrdersLoading(false);
            }
        };

        fetchFarmerOrders();

    }, []);


    // FETCH CONVERSATIONS

    useEffect(() => {

        const fetchConversations = async () => {

            try {

                setMessagesLoading(true);

                const data = await getConversations();

                setConversations(data);

            } catch (error) {

                console.error(
                    "Failed to fetch conversations:",
                    error
                );

                toast.error("Failed to load conversations");

            } finally {

                setMessagesLoading(false);
            }
        };

        fetchConversations();

    }, []);


    // FETCH FARMER PROFILE

   useEffect(() => {
    const fetchFarmerProfile = async () => {
        try {
            setProfileLoading(true);

            const data = await getFarmerProfile();
            setFarmerProfile(data);

        } catch (error) {
            if (error.response?.status === 404) {
                // New farmer: profile does not exist yet
                setFarmerProfile(null);
            } else {
                console.error("Failed to fetch farmer profile:", error);
                toast.error("Failed to load farmer profile");
            }
        } finally {
            setProfileLoading(false);
        }
    };

    fetchFarmerProfile();
    }, []);


    // SIDEBAR MENU

    const menuItems = [
        { name: "Overview", icon: LayoutDashboard },
        { name: "My Products", icon: Package },
        { name: "Orders", icon: ShoppingBag },
        { name: "Messages", icon: MessageCircle },
        { name: "My Profile", icon: UserRound }
    ];


    return (

        <div className="farmer-dashboard-page">

            <Navbar />

            <div className="farmer-dashboard">

                {/* SIDEBAR */}

                <aside className={`farmer-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

                    <div className="farmer-sidebar-heading">

                        <div>
                            <Sprout size={23} />
                            <span>Farmer Panel</span>
                        </div>

                        <button onClick={() => setSidebarOpen(false)}>
                            <X size={20} />
                        </button>

                    </div>

                    <div className="farmer-menu">

                        {menuItems.map((item) => {

                            const Icon = item.icon;

                            return (

                                <button
                                    key={item.name}
                                    className={
                                        activeTab === item.name ? "active" : ""
                                    }
                                    onClick={() => {
                                        setActiveTab(item.name);
                                        setSidebarOpen(false);
                                    }}
                                >
                                    <Icon size={19} />
                                    <span>{item.name}</span>
                                </button>

                            );
                        })}

                    </div>

                    <div className="farmer-sidebar-footer">
                        <Sprout size={20} />
                    </div>

                </aside>


                {/* MAIN CONTENT */}

                <main className="farmer-dashboard-content">

                    <div className="farmer-dashboard-topbar">

                        <button
                            className="farmer-menu-toggle"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <Menu size={23} />
                        </button>

                        <div>
                            <span>FARMER DASHBOARD</span>
                            
                        </div>

                        <div className="farmer-dashboard-badge">
                            <Sprout size={17} />
                            Farmer
                        </div>

                    </div>


                    {/* OVERVIEW */}

                    {activeTab === "Overview" && (

                        <>

                            <section className="farmer-welcome">

                                <div className="farmer-welcome-text">

                                    <span>WELCOME TO RAITHUNESTHAM</span>

                                    <h1>Your Harvest, Your Marketplace.</h1>

                                    <p>
                                        Manage your products, track orders and
                                        connect directly with buyers.
                                    </p>

                                    <button
                                        onClick={() => setActiveTab("My Products")}
                                    >
                                        <Plus size={18} />
                                        Manage My Products
                                    </button>

                                </div>

                                <div className="farmer-welcome-image">

                                    <img
                                        src={farmerImage}
                                        alt="Indian farmer in a field"
                                    />

                                </div>

                            </section>


                            <section className="farmer-stats">

                                <div className="farmer-stat-card">

                                    <div className="farmer-stat-icon">
                                        <Package size={22} />
                                    </div>

                                    <p>My Products</p>
                                    <h2>{myProducts.length}</h2>
                                    <small>Products listed by you</small>

                                </div>


                                <div className="farmer-stat-card">

                                    <div className="farmer-stat-icon">
                                        <ShoppingBag size={22} />
                                    </div>

                                    <p>Total Orders</p>
                                    <h2>{farmerOrders.length}</h2>
                                    <small>Orders received</small>

                                </div>


                                <div className="farmer-stat-card">

                                    <div className="farmer-stat-icon">
                                        <MessageCircle size={22} />
                                    </div>

                                    <p>Messages</p>
                                    <h2>{conversations.length}</h2>
                                    <small>Buyer conversations</small>

                                </div>


                                <div className="farmer-stat-card">

                                    <div className="farmer-stat-icon">
                                        <TrendingUp size={22} />
                                    </div>

                                    <p>Marketplace</p>
                                    <h2>Active</h2>
                                    <small>Your farming journey</small>

                                </div>

                            </section>


                            {/* QUICK ACTIONS */}

                            <section className="farmer-quick-actions">

                                <div className="farmer-section-heading">

                                    <h2>Quick Actions</h2>
                                    <p>Manage your farming activities</p>

                                </div>


                                <div className="farmer-action-grid">

                                    <button
                                        onClick={() => setActiveTab("My Products")}
                                    >
                                        <Package size={25} />
                                        <h3>My Products</h3>
                                        <p>View and manage your listings</p>
                                    </button>


                                    <button
                                        onClick={() => setActiveTab("Orders")}
                                    >
                                        <ShoppingBag size={25} />
                                        <h3>Manage Orders</h3>
                                        <p>View orders from buyers</p>
                                    </button>


                                    <button
                                        onClick={() => setActiveTab("Messages")}
                                    >
                                        <MessageCircle size={25} />
                                        <h3>Messages</h3>
                                        <p>Connect with your buyers</p>
                                    </button>


                                    <button
                                        onClick={() => setActiveTab("My Profile")}
                                    >
                                        <UserRound size={25} />
                                        <h3>My Profile</h3>
                                        <p>Manage your farmer profile</p>
                                    </button>

                                </div>

                            </section>

                        </>

                    )}


                    {/* MY PRODUCTS */}

                    {activeTab === "My Products" && (

                        <section className="farmer-my-products">

                            <div className="farmer-products-header">

                                <h2>
                                    My Products
                                </h2>

                                <button
                                    className="add-product-btn"
                                    onClick={() => navigate("/add-product")}
                                >
                                    <Plus size={18} />
                                    Add New Product
                                </button>

                            </div>


                            {productsLoading ? (

                                <p>Loading your products...</p>

                            ) : myProducts.length === 0 ? (

                                <div className="farmer-placeholder">

                                    <Package size={38} />

                                    <h2>No Products Yet</h2>

                                    <p>
                                        You haven't listed any products yet.
                                    </p>

                                </div>

                            ) : (

                                <div className="farmer-products-grid">

                                    {myProducts.map((product) => (

                                        <div
                                            className="farmer-product-card"
                                            key={product.id}
                                        >

                                            <img
                                                src={
                                                    product.imageUrl ||
                                                    "/placeholder.png"
                                                }
                                                alt={product.cropName}
                                            />

                                            <div className="farmer-product-info">

                                                <h3>{product.cropName}</h3>

                                                <p>
                                                    ₹{product.pricePerUnit} /
                                                    {product.unit}
                                                </p>

                                                <span>
                                                    Available: {product.quantityAvailable}{" "}
                                                    {product.unit}
                                                </span>


                                                <div className="farmer-product-actions">

                                                    <button
                                                        className="edit-product-btn"
                                                        onClick={() =>
                                                            navigate(
                                                                `/edit-product/${product.id}`
                                                            )
                                                        }
                                                    >
                                                        Edit
                                                    </button>


                                                    <button
                                                        className="delete-product-btn"
                                                        onClick={() =>
                                                            handleDeleteProduct(
                                                                product.id
                                                            )
                                                        }
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </section>

                    )}


                    {/* ORDERS */}

                    {activeTab === "Orders" && (

                        <section className="farmer-orders-section">

                            <div className="farmer-orders-heading">

                                <div>
                                    <h2>Customer Orders</h2>
                                    <p>
                                        Manage orders received from your buyers.
                                    </p>
                                </div>

                                <span className="orders-count">
                                    {farmerOrders.length} Orders
                                </span>

                            </div>


                            {ordersLoading ? (

                                <div className="farmer-orders-empty">
                                    Loading orders...
                                </div>

                            ) : farmerOrders.length === 0 ? (

                                <div className="farmer-orders-empty">

                                    <ShoppingBag size={42} />

                                    <h3>No Orders Yet</h3>

                                    <p>
                                        You haven't received any orders from buyers.
                                    </p>

                                </div>

                            ) : (

                                <div className="farmer-orders-grid">

                                    {farmerOrders.map((order) => (

                                        <div
                                            className="farmer-order-card"
                                            key={order.id}
                                        >

                                            <div className="farmer-order-top">

                                                <div>
                                                    <span>ORDER ID</span>
                                                    <h3>#{order.id}</h3>
                                                </div>

                                                <span
                                                    className={`order-status ${order.status?.toLowerCase()}`}
                                                >
                                                    {order.status}
                                                </span>

                                            </div>


                                            <div className="farmer-order-details">

                                                <div>
                                                    <span>Crop Name</span>
                                                    <strong>{order.cropName}</strong>
                                                </div>

                                                <div>
                                                    <span>Buyer ID</span>
                                                    <strong>
                                                        #{order.buyerAuthUserId}
                                                    </strong>
                                                </div>

                                                <div>
                                                    <span>Quantity</span>
                                                    <strong>
                                                        {order.quantity} {order.unit}
                                                    </strong>
                                                </div>

                                                <div>
                                                    <span>Price Per Unit</span>
                                                    <strong>
                                                        ₹{order.pricePerUnit}
                                                    </strong>
                                                </div>

                                                <div>
                                                    <span>Total Amount</span>
                                                    <strong className="order-total">
                                                        ₹{order.totalAmount}
                                                    </strong>
                                                </div>

                                                <div>
                                                    <span>Order Date</span>
                                                    <strong>
                                                        {order.createdAt
                                                            ? new Date(
                                                                order.createdAt
                                                            ).toLocaleDateString()
                                                            : "N/A"}
                                                    </strong>
                                                </div>

                                            </div>


                                            <div className="farmer-order-address">

                                                <span>Delivery Address</span>

                                                <p>
                                                    {order.deliveryAddress ||
                                                        "Not provided"}
                                                </p>

                                            </div>


                                            <div className="farmer-order-actions">

                                                {order.status === "PLACED" && (

                                                    <>

                                                        <button
                                                            className="accept-order-btn"
                                                            onClick={() =>
                                                                handleUpdateOrderStatus(
                                                                    order.id,
                                                                    "ACCEPTED"
                                                                )
                                                            }
                                                        >
                                                            Accept Order
                                                        </button>


                                                        <button
                                                            className="reject-order-btn"
                                                            onClick={() =>
                                                                handleUpdateOrderStatus(
                                                                    order.id,
                                                                    "REJECTED"
                                                                )
                                                            }
                                                        >
                                                            Reject Order
                                                        </button>

                                                    </>

                                                )}


                                                {order.status === "ACCEPTED" && (

                                                    <button
                                                        className="ship-order-btn"
                                                        onClick={() =>
                                                            handleUpdateOrderStatus(
                                                                order.id,
                                                                "SHIPPED"
                                                            )
                                                        }
                                                    >
                                                        Mark as Shipped
                                                    </button>

                                                )}


                                                {order.status === "SHIPPED" && (

                                                    <button
                                                        className="deliver-order-btn"
                                                        onClick={() =>
                                                            handleUpdateOrderStatus(
                                                                order.id,
                                                                "DELIVERED"
                                                            )
                                                        }
                                                    >
                                                        Mark as Delivered
                                                    </button>

                                                )}


                                                {order.status === "DELIVERED" && (

                                                    <span className="order-completed">
                                                        ✓ Order Completed
                                                    </span>

                                                )}


                                                {order.status === "REJECTED" && (

                                                    <span className="order-rejected">
                                                        Order Rejected
                                                    </span>

                                                )}

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </section>

                    )}


                    {/* MESSAGES */}

                   {activeTab === "Messages" && (
                        <section className="farmer-messages-section">

                            {!selectedConversation ? (
                                <>
                                    <div className="farmer-messages-heading">
                                        <div>
                                            <h2>Messages</h2>
                                            <p>Connect and communicate with your buyers.</p>
                                        </div>

                                        <span className="messages-count">
                                            {conversations.length} Conversations
                                        </span>
                                    </div>

                                    {messagesLoading ? (
                                        <div className="farmer-messages-empty">
                                            Loading conversations...
                                        </div>
                                    ) : conversations.length === 0 ? (
                                        <div className="farmer-messages-empty">
                                            <h3>No Conversations Yet</h3>
                                            <p>
                                                When buyers contact you, their conversations
                                                will appear here.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="farmer-conversations-list">

                                            {conversations.map((conversation) => (
                                                <div
                                                    className="farmer-conversation-card"
                                                    key={conversation.id}
                                                >
                                                    <h3>
                                                        Buyer #{conversation.buyerAuthUserId}
                                                    </h3>

                                                    <p>
                                                        Conversation ID: {conversation.id}
                                                    </p>

                                                    <button
                                                        onClick={() => openConversation(conversation)}
                                                    >
                                                        Open Conversation
                                                    </button>
                                                </div>
                                            ))}

                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="farmer-chat-window">

                                    <div className="farmer-chat-header">
                                        <button
                                            onClick={() => {
                                                setSelectedConversation(null);
                                                setChatMessages([]);
                                            }}
                                        >
                                            ← Back
                                        </button>

                                        <div>
                                            <h2>
                                                Buyer #{selectedConversation.buyerAuthUserId}
                                            </h2>
                                            <p>RaithuNestham Chat</p>
                                        </div>
                                    </div>

                                    <div className="farmer-chat-messages">

                                        {chatLoading ? (
                                            <p>Loading messages...</p>
                                        ) : chatMessages.length === 0 ? (
                                            <p className="empty-chat">
                                                No messages yet. Start the conversation!
                                            </p>
                                        ) : (
                                            chatMessages.map((message) => (
                                                <div
                                                    key={message.id}
                                                    className={
                                                        message.senderAuthUserId === userDetails?.id
                                                            ? "chat-message sent"
                                                            : "chat-message received"
                                                    }
                                                >
                                                    <p>{message.content}</p>

                                                    <small>
                                                        {new Date(message.sentAt).toLocaleString()}
                                                    </small>
                                                </div>
                                            ))
                                        )}

                                    </div>

                                    <form
                                        className="farmer-chat-input"
                                        onSubmit={handleSendMessage}
                                    >
                                        <input
                                            type="text"
                                            placeholder="Type your message..."
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                        />

                                        <button type="submit">
                                            Send
                                        </button>
                                    </form>

                                </div>
                            )}

                        </section>
                    )}

                    {/* MY PROFILE */}

                                {activeTab === "My Profile" && (

                                    <section className="farmer-profile-section">

                                        {profileLoading ? (

                                            <p>Loading profile...</p>

                                        ) : (

                                            <>

                                                {/* PROFILE HEADING */}

                                                {farmerProfile && !isEditingProfile && (

                                                    <div className="farmer-profile-heading">

                                                        <div className="farmer-profile-avatar">
                                                            {userDetails?.name
                                                                ?.charAt(0)
                                                                ?.toUpperCase()}
                                                        </div>

                                                        <div>
                                                            <h2>{userDetails?.name}</h2>
                                                            <p>{farmerProfile.farmName}</p>
                                                            <span>FARMER</span>
                                                        </div>

                                                        <button
                                                            className="edit-profile-btn"
                                                            onClick={handleEditProfile}
                                                        >
                                                            Edit Profile
                                                        </button>

                                                    </div>

                                                )}


                                                {/* PROFILE CARD */}

                                                <div className="farmer-profile-card">

                                                    {isEditingProfile ? (

                                                        <div className="farmer-edit-profile-card">

                                                            <h2>
                                                                {farmerProfile
                                                                    ? "Edit Farmer Profile"
                                                                    : "Complete Your Farmer Profile 🌾"}
                                                            </h2>

                                                            {/* FARM NAME */}

                                                            <div className="profile-form-group">
                                                                <label>Farm Name</label>

                                                                <input
                                                                    type="text"
                                                                    value={profileForm.farmName}
                                                                    onChange={(e) =>
                                                                        setProfileForm(prev => ({
                                                                            ...prev,
                                                                            farmName: e.target.value
                                                                        }))
                                                                    }
                                                                />
                                                            </div>


                                                            {/* ADDRESS */}

                                                            <div className="profile-form-group">
                                                                <label>Complete Address</label>

                                                                <textarea
                                                                    value={profileForm.address}
                                                                    onChange={(e) =>
                                                                        setProfileForm(prev => ({
                                                                            ...prev,
                                                                            address: e.target.value
                                                                        }))
                                                                    }
                                                                />
                                                            </div>


                                                            {/* STATE */}

                                                            <div className="profile-form-group">
                                                                <label>State</label>

                                                                <select
                                                                    value={profileForm.stateId}
                                                                    onChange={handleProfileStateChange}
                                                                >
                                                                    <option value="">Select State</option>

                                                                    {states.map(state => (
                                                                        <option
                                                                            key={state.id}
                                                                            value={state.id}
                                                                        >
                                                                            {state.stateName}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            </div>


                                                            {/* DISTRICT */}

                                                            <div className="profile-form-group">
                                                                <label>District</label>

                                                                <select
                                                                    value={profileForm.districtId}
                                                                    onChange={handleProfileDistrictChange}
                                                                    disabled={!profileForm.stateId}
                                                                >
                                                                    <option value="">Select District</option>

                                                                    {districts.map(district => (
                                                                        <option
                                                                            key={district.id}
                                                                            value={district.id}
                                                                        >
                                                                            {district.districtName}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            </div>


                                                            {/* MANDAL */}

                                                            <div className="profile-form-group">
                                                                <label>Mandal</label>

                                                                <select
                                                                    value={profileForm.mandalId}
                                                                    onChange={handleProfileMandalChange}
                                                                    disabled={!profileForm.districtId}
                                                                >
                                                                    <option value="">Select Mandal</option>

                                                                    {mandals.map(mandal => (
                                                                        <option
                                                                            key={mandal.id}
                                                                            value={mandal.id}
                                                                        >
                                                                            {mandal.mandalName}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            </div>


                                                            {/* VILLAGE */}

                                                            <div className="profile-form-group">
                                                                <label>Village</label>

                                                                <select
                                                                    value={profileForm.villageId}
                                                                    onChange={(e) =>
                                                                        setProfileForm(prev => ({
                                                                            ...prev,
                                                                            villageId: e.target.value
                                                                        }))
                                                                    }
                                                                    disabled={!profileForm.mandalId}
                                                                >
                                                                    <option value="">Select Village</option>

                                                                    {villages.map(village => (
                                                                        <option
                                                                            key={village.id}
                                                                            value={village.id}
                                                                        >
                                                                            {village.villageName}
                                                                        </option>
                                                                    ))}
                                                                </select>
                                                            </div>


                                                            {/* FORM BUTTONS */}

                                                            <div className="profile-form-actions">

                                                                <button
                                                                    className="save-profile-btn"
                                                                    onClick={handleSaveProfile}
                                                                    disabled={profileSaving}
                                                                >
                                                                    {profileSaving
                                                                        ? "Saving..."
                                                                        : farmerProfile
                                                                            ? "Save Changes"
                                                                            : "Create Profile"}
                                                                </button>

                                                                {farmerProfile && (
                                                                    <button
                                                                        className="cancel-profile-btn"
                                                                        onClick={() =>
                                                                            setIsEditingProfile(false)
                                                                        }
                                                                        disabled={profileSaving}
                                                                    >
                                                                        Cancel
                                                                    </button>
                                                                )}

                                                            </div>

                                                        </div>

                                                    ) : farmerProfile ? (

                                                        <>

                                                            {/* PROFILE DETAILS */}

                                                            <div className="farmer-profile-header">

                                                                <div className="farmer-profile-avatar">
                                                                    {userDetails?.name
                                                                        ?.charAt(0)
                                                                        ?.toUpperCase()}
                                                                </div>

                                                                <div>
                                                                    <h2>{userDetails?.name}</h2>
                                                                    <p>{farmerProfile.farmName}</p>
                                                                    <span>FARMER</span>
                                                                </div>

                                                            </div>


                                                            <div className="farmer-profile-details">

                                                                <div className="profile-detail">
                                                                    <label>Full Name</label>
                                                                    <p>{userDetails?.name || "Not available"}</p>
                                                                </div>

                                                                <div className="profile-detail">
                                                                    <label>Email Address</label>
                                                                    <p>{userDetails?.email || "Not available"}</p>
                                                                </div>

                                                                <div className="profile-detail">
                                                                    <label>Phone Number</label>
                                                                    <p>{userDetails?.phone || "Not available"}</p>
                                                                </div>

                                                                <div className="profile-detail">
                                                                    <label>Farm Name</label>
                                                                    <p>{farmerProfile.farmName}</p>
                                                                </div>

                                                                <div className="profile-detail">
                                                                    <label>State</label>
                                                                    <p>{farmerProfile.stateName}</p>
                                                                </div>

                                                                <div className="profile-detail">
                                                                    <label>District</label>
                                                                    <p>{farmerProfile.districtName}</p>
                                                                </div>

                                                                <div className="profile-detail">
                                                                    <label>Mandal</label>
                                                                    <p>{farmerProfile.mandalName}</p>
                                                                </div>

                                                                <div className="profile-detail">
                                                                    <label>Village</label>
                                                                    <p>{farmerProfile.villageName}</p>
                                                                </div>

                                                                <div className="profile-detail full-width">
                                                                    <label>Complete Address</label>
                                                                    <p>{farmerProfile.address}</p>
                                                                </div>

                                                            </div>

                                                        </>

                                                    ) : (

                                                        <div className="farmer-profile-empty">
                                                            <h2>Welcome to RaithuNestham! 🌾</h2>

                                                            <p>
                                                                Complete your farmer profile to get started
                                                                with your agricultural marketplace.
                                                            </p>

                                                            <button
                                                                type="button"
                                                                onClick={handleCreateProfile}
                                                                className="farmer-primary-btn"
                                                            >
                                                                Create Farmer Profile
                                                            </button>
                                                        </div>

                                                    )}

                                                </div>

                                            </>

                                        )}

                                    </section>

                                )}

                </main>

            </div>

        </div>

    );
}

export default FarmerDashboard;