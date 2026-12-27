import { useState, useEffect } from "react";
import { API_BASE_URL } from "../services/api";
import {
    LayoutDashboard,
    ShoppingBag,
    Package,
    MessageCircle,
    UserRound,
    Menu,
    X,
    Clock,
    CheckCircle,
    ShoppingCart,
    ArrowRight
} from "lucide-react";

import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import { getMyOrders } from "../services/orderService";
import { cancelBuyerOrder } from "../services/orderService";
import {
    getConversations,
    getMessages,
    sendMessage
} from "../services/chatService";
import { getAllProducts } from "../services/productService";

const BuyerDashboard = () => {

    const [activeTab, setActiveTab] = useState(
        () => localStorage.getItem("buyerActiveTab") || "Overview"
    );

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    const token = localStorage.getItem("token");
    const buyer = storedUser?.user;

    const menuItems = [
        { name: "Overview", icon: LayoutDashboard },
        { name: "Explore Products", icon: ShoppingBag },
        { name: "My Orders", icon: Package },
        { name: "Messages", icon: MessageCircle },
        { name: "My Profile", icon: UserRound }
    ];
    const [products, setProducts] = useState([]);
    const [productsLoading, setProductsLoading] = useState(false);

    // CHAT STATES

    const [conversations, setConversations] = useState([]);

    const [selectedConversation, setSelectedConversation] = useState(() => {
        const saved = localStorage.getItem("buyerSelectedConversation");
        return saved ? JSON.parse(saved) : null;
    });

    const [chatMessages, setChatMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [chatLoading, setChatLoading] = useState(false);

      // BUYER PROFILE STATES
        const [buyerProfile, setBuyerProfile] = useState(null);

        const [profileLoading, setProfileLoading] = useState(false);
        const [profileSaving, setProfileSaving] = useState(false);
        const [isEditingProfile, setIsEditingProfile] = useState(false);

        const [states, setStates] = useState([]);
        const [districts, setDistricts] = useState([]);
        const [mandals, setMandals] = useState([]);
        const [villages, setVillages] = useState([]);

       const [profileForm, setProfileForm] = useState({
        name: buyer?.name || "",
        phone: buyer?.phone || "",
        address: "",
        stateId: "",
        districtId: "",
        mandalId: "",
        villageId: ""
    });

        useEffect(() => {
        if (activeTab !== "Explore Products") return;

        const fetchProducts = async () => {
            try {
                setProductsLoading(true);

                const data = await getAllProducts();

                console.log("Products received from backend:", data);

                setProducts(
                    Array.isArray(data)
                        ? data
                        : data?.content || data?.products || []
                );

            } catch (error) {
                console.error("Failed to load products:", error);
                toast.error("Unable to load products");
            } finally {
                setProductsLoading(false);
            }
        };

        fetchProducts();
    }, [activeTab]);

        useEffect(() => {
        console.log("isEditingProfile:", isEditingProfile);
    }, [isEditingProfile]);  


    // FETCH BUYER ORDERS

    useEffect(() => {
        fetchBuyerOrders();
    }, []);

    const fetchBuyerOrders = async () => {
        try {
            setLoading(true);

            const data = await getMyOrders();

            setOrders(Array.isArray(data) ? data : []);

        } catch (error) {
            console.error("Failed to fetch buyer orders:", error);
            toast.error("Unable to load your orders");
        } finally {
            setLoading(false);
        }
    };


    // ORDER STATISTICS

    const totalOrders = orders.length;

    const pendingOrders = orders.filter(order =>
        ["PLACED", "ACCEPTED", "SHIPPED"].includes(order.status)
    ).length;

    const completedOrders = orders.filter(
        order => order.status === "DELIVERED"
    ).length;

    const recentOrders = [...orders]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);


    // CANCEL ORDER

    const handleCancelOrder = async (orderId) => {

        const confirmed = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmed) return;

        try {
            const updatedOrder = await cancelBuyerOrder(orderId);

            setOrders((prevOrders) =>
                prevOrders.map((order) =>
                    order.id === orderId ? updatedOrder : order
                )
            );

            toast.success("Order cancelled successfully!");

        } catch (error) {
            console.error("Failed to cancel order:", error);

            toast.error(
                error.response?.data?.message ||
                "Unable to cancel this order."
            );
        }
    };


    // FETCH CONVERSATIONS

    useEffect(() => {

        if (activeTab !== "Messages") return;

        const fetchConversations = async () => {
            try {
                setChatLoading(true);

                const data = await getConversations();

                setConversations(
                    Array.isArray(data) ? data : []
                );

            } catch (error) {
                console.error("Failed to fetch conversations:", error);
                toast.error("Unable to load conversations");
            } finally {
                setChatLoading(false);
            }
        };

        fetchConversations();

    }, [activeTab]);


    // OPEN CONVERSATION

    const openConversation = (conversation) => {

        setSelectedConversation(conversation);

        localStorage.setItem(
            "buyerSelectedConversation",
            JSON.stringify(conversation)
        );
    };


    // FETCH MESSAGES

    useEffect(() => {

        if (!selectedConversation) return;

        const fetchMessages = async () => {
            try {
                setChatLoading(true);

                const data = await getMessages(
                    selectedConversation.id
                );

                setChatMessages(
                    Array.isArray(data) ? data : []
                );

            } catch (error) {
                console.error("Failed to load messages:", error);
                toast.error("Unable to load messages");
            } finally {
                setChatLoading(false);
            }
        };

        fetchMessages();

    }, [selectedConversation]);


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

            setChatMessages((prev) => [
                ...prev,
                sentMessage
            ]);

            setNewMessage("");

        } catch (error) {
            console.error("Failed to send message:", error);
            toast.error("Failed to send message");
        }
    };

 const handleSaveProfile = async () => {
        if (profileSaving) return;

        if (!token) {
            toast.error("Your session has expired. Please log in again.");
            return;
        }

        if (!profileForm.name.trim() || !profileForm.phone.trim()) {
            toast.error("Name and phone number are required.");
            return;
        }

        if (!profileForm.address.trim()) {
            toast.error("Please enter your address.");
            return;
        }

        try {
            setProfileSaving(true);

            // 1. Update buyer name and phone in Auth Service.
            const authResponse = await fetch(
               `${API_BASE_URL}/api/auth/buyer/profile`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        name: profileForm.name.trim(),
                        phone: profileForm.phone.trim()
                    })
                }
            );

            if (!authResponse.ok) {
                const errorText = await authResponse.text();
                throw new Error(
                    errorText || `Name/phone update failed (${authResponse.status})`
                );
            }

            const updatedUser = await authResponse.json();

            // 2. Update buyer address in Farmer Service through API Gateway.
            const addressResponse = await fetch(
               `${API_BASE_URL}/api/farmers/buyer-profile`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        address: profileForm.address.trim()
                    })
                }
            );

            if (!addressResponse.ok) {
                const errorText = await addressResponse.text();
                throw new Error(
                    errorText || `Address update failed (${addressResponse.status})`
                );
            }

            // 3. Keep updated Auth user details in localStorage.
            const updatedStoredUser = {
                ...storedUser,
                user: {
                    ...storedUser?.user,
                    ...updatedUser
                }
            };

            localStorage.setItem("user", JSON.stringify(updatedStoredUser));

            toast.success("Profile updated successfully!");
            setIsEditingProfile(false);

            // Allow the toast to display before refreshing the dashboard.
            window.setTimeout(() => {
                window.location.reload();
            }, 1500);

        } catch (error) {
            console.error("Profile update error:", error);
            toast.error(error.message || "Unable to update profile.");
        } finally {
            setProfileSaving(false);
        }
    };

    return (
        <>
            <Navbar />

            <div className="buyer-dashboard">

                {/* SIDEBAR */}

                <aside className={`buyer-sidebar ${sidebarOpen ? "open" : ""}`}>

                    <h2>Buyer Panel</h2>

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.name}
                                className={activeTab === item.name ? "active" : ""}
                               onClick={() => {
                                setSidebarOpen(false);

                                if (item.name === "Explore Products") {
                                    window.location.href = "/products";
                                    return;
                                }

                                setActiveTab(item.name);
                                localStorage.setItem("buyerActiveTab", item.name);
                            }}
                            >
                                <Icon size={20} />
                                {item.name}
                            </button>
                        );
                    })}

                </aside>


                {/* MAIN CONTENT */}

                <main className="buyer-main">

                    <button
                        className="buyer-menu-toggle"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        {sidebarOpen ? <X /> : <Menu />}
                    </button>

                    


                    {/* OVERVIEW */}

                    {activeTab === "Overview" && (

                        <>

                            <div className="buyer-welcome">

                                <h2>
                                    Welcome, {buyer?.name || "Buyer"}! 🌱
                                </h2>

                                <p>
                                    Discover fresh agricultural products
                                    directly from farmers and manage your orders
                                    in one place.
                                </p>

                            </div>


                            {/* STATISTICS */}

                            <div className="buyer-stats-grid">

                                <div className="buyer-stat-card">

                                    <div className="buyer-stat-icon total">
                                        <ShoppingCart size={25} />
                                    </div>

                                    <div>
                                        <p>Total Orders</p>
                                        <h2>{loading ? "..." : totalOrders}</h2>
                                    </div>

                                </div>


                                <div className="buyer-stat-card">

                                    <div className="buyer-stat-icon pending">
                                        <Clock size={25} />
                                    </div>

                                    <div>
                                        <p>Pending Orders</p>
                                        <h2>{loading ? "..." : pendingOrders}</h2>
                                    </div>

                                </div>


                                <div className="buyer-stat-card">

                                    <div className="buyer-stat-icon completed">
                                        <CheckCircle size={25} />
                                    </div>

                                    <div>
                                        <p>Completed Orders</p>
                                        <h2>{loading ? "..." : completedOrders}</h2>
                                    </div>

                                </div>

                            </div>


                            {/* RECENT ORDERS */}

                            <div className="buyer-recent-orders">

                                <div className="buyer-section-heading">

                                    <div>
                                        <h2>Recent Orders</h2>
                                        <p>Track your latest purchases.</p>
                                    </div>

                                    <button
                                        onClick={() => setActiveTab("My Orders")}
                                    >
                                        View All <ArrowRight size={16} />
                                    </button>

                                </div>


                                {loading ? (

                                    <p className="buyer-orders-message">
                                        Loading your orders...
                                    </p>

                                ) : recentOrders.length === 0 ? (

                                    <div className="buyer-orders-message">
                                        <Package size={35} />
                                        <h3>No orders yet</h3>
                                        <p>
                                            Explore agricultural products
                                            and place your first order!
                                        </p>
                                    </div>

                                ) : (

                                    <div className="buyer-recent-list">

                                        {recentOrders.map(order => (

                                            <div
                                                className="buyer-recent-item"
                                                key={order.id}
                                            >

                                                <div>
                                                    <h3>
                                                        {order.cropName || "Product"}
                                                    </h3>

                                                    <p>
                                                        Order #{order.id}
                                                    </p>
                                                </div>

                                                <div className="buyer-recent-details">

                                                    <span>
                                                        {order.quantity} {order.unit}
                                                    </span>

                                                    <strong>
                                                        ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                                                    </strong>

                                                    <span className={`buyer-status ${order.status?.toLowerCase()}`}>
                                                        {order.status}
                                                    </span>

                                                </div>

                                            </div>

                                        ))}

                                    </div>

                                )}

                            </div>

                        </>

                    )}

                    {activeTab === "Explore Products" && (
                       <section className="buyer-explore-section">

                            <h2>No Products</h2>
                        </section>
                    )}

                    {activeTab === "My Orders" && (
                        <section className="buyer-orders-section">

                            <div className="buyer-section-heading">
                                <h2>My Orders</h2>
                                <p>Track and manage the orders you placed with farmers.</p>
                            </div>

                            {loading ? (
                                <p className="buyer-loading">Loading your orders...</p>
                            ) : orders.length === 0 ? (
                                <div className="buyer-empty-state">
                                    <ShoppingBag size={45} />
                                    <h3>No Orders Yet</h3>
                                    <p>Explore products and place your first order!</p>
                                </div>
                            ) : (
                                <div className="buyer-orders-list">

                                    {orders.map((order) => (
                                        <div className="buyer-order-card" key={order.id}>

                                            <div className="buyer-order-top">
                                                <div>
                                                    <h3>{order.cropName}</h3>
                                                    <span>Order #{order.id}</span>
                                                </div>

                                                <span
                                                    className={`buyer-status ${order.status?.toLowerCase()}`}
                                                >
                                                    {order.status}
                                                </span>
                                            </div>

                                            <div className="buyer-order-details">
                                                <div>
                                                    <span>Quantity</span>
                                                    <strong>
                                                        {order.quantity} {order.unit}
                                                    </strong>
                                                </div>

                                                <div>
                                                    <span>Total Amount</span>
                                                    <strong>
                                                        ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                                                    </strong>
                                                </div>

                                                <div>
                                                    <span>Order Date</span>
                                                    <strong>
                                                        {order.createdAt
                                                            ? new Date(order.createdAt).toLocaleDateString("en-IN")
                                                            : "N/A"}
                                                    </strong>
                                                </div>
                                            </div>

                                            {["PLACED", "ACCEPTED"].includes(order.status) && (
                                                <div className="buyer-order-actions">
                                                    <button
                                                        className="buyer-cancel-btn"
                                                        onClick={() => handleCancelOrder(order.id)}
                                                    >
                                                        Cancel Order
                                                    </button>
                                                </div>
                                            )}

                                        </div>
                                    ))}

                                </div>
                            )}

                        </section>
                    )}
                        
                   {activeTab === "Messages" && (
                        <section className="buyer-messages-section">

                            {!selectedConversation ? (
                                <>
                                    <div className="buyer-messages-heading">
                                        <div>
                                            <h2>Messages</h2>
                                            <p>Chat directly with farmers about their products.</p>
                                        </div>

                                        <span className="messages-count">
                                            {conversations.length} Conversations
                                        </span>
                                    </div>

                                    {chatLoading ? (
                                        <div className="buyer-messages-empty">
                                            Loading conversations...
                                        </div>
                                    ) : conversations.length === 0 ? (
                                        <div className="buyer-messages-empty">
                                            <h3>No Conversations Yet</h3>
                                            <p>
                                                Visit a product and select Contact Farmer
                                                to start chatting.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="buyer-conversations-list">
                                            {conversations.map((conversation) => (
                                                <div
                                                    className="buyer-conversation-card"
                                                    key={conversation.id}
                                                >
                                                    <h3>
                                                        Farmer #{conversation.farmerAuthUserId}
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
                                <div className="buyer-chat-window">

                                    <div className="buyer-chat-header">
                                        <button
                                            onClick={() => {
                                                setSelectedConversation(null);
                                                setChatMessages([]);
                                                localStorage.removeItem("buyerSelectedConversation");
                                            }}
                                        >
                                            ← Back
                                        </button>

                                        <div>
                                            <h2>
                                                Farmer #{selectedConversation.farmerAuthUserId}
                                            </h2>
                                            <p>RaithuNestham Chat</p>
                                        </div>
                                    </div>

                                    <div className="buyer-chat-messages">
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
                                                        message.senderAuthUserId === buyer?.id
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
                                        className="buyer-chat-input"
                                        onSubmit={handleSendMessage}
                                    >
                                        <input
                                            type="text"
                                            placeholder="Type your message..."
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                        />

                                        <button type="submit">Send</button>
                                    </form>

                                </div>
                            )}

                        </section>
                    )}

                    {activeTab === "My Profile" && (
                    <section className="buyer-profile-section">

                        <div className="buyer-profile-heading">
                            <div>
                                <h2>My Profile</h2>
                                <p>Manage your personal information and account details.</p>
                            </div>

                            <div className="buyer-profile-actions">

                                <span className="buyer-profile-badge">
                                    BUYER ACCOUNT
                                </span>

                               <button
                                    className="buyer-edit-profile-btn"
                                    onClick={() => setIsEditingProfile(true)}
                                >
                                    Edit Profile
                                </button>

                            </div>
                        </div>

                        <div className="buyer-profile-card">

                            {isEditingProfile ? (

                            <div className="buyer-edit-profile-card">

                                <h2>Edit Buyer Profile</h2>

                                <p>
                                    Update your personal and delivery information.
                                </p>

                                <div className="profile-form-group">
                                    <label>Full Name</label>
                                   <input
                                        type="text"
                                        value={profileForm.name}
                                        onChange={(e) =>
                                            setProfileForm(prev => ({
                                                ...prev,
                                                name: e.target.value
                                            }))
                                        }
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        value={buyer?.email || ""}
                                        disabled
                                    />
                                </div>

                                <div className="profile-form-group">
                                    <label>Phone Number</label>
                                    <input
                                        type="text"
                                        value={profileForm.phone}
                                        onChange={(e) =>
                                            setProfileForm(prev => ({
                                                ...prev,
                                                phone: e.target.value
                                            }))
                                        }
                                    />
                                </div>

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
                                        placeholder="Enter your complete address"
                                    />
                                    <p>Current Address: {profileForm.address}</p>
                                </div>

                                <div className="profile-form-actions">

                                    <button
                                        type="button"
                                        className="save-profile-btn"
                                        onClick={handleSaveProfile}
                                        disabled={profileSaving}
                                    >
                                        {profileSaving ? "Saving..." : "Save Changes"}
                                    </button>

                                    <button
                                        className="cancel-profile-btn"
                                        onClick={() => setIsEditingProfile(false)}
                                    >
                                        Cancel
                                    </button>

                                </div>

                            </div>
                                                       
                        ) : (
                         <>
                            <div className="buyer-profile-avatar">
                                <UserRound size={45} />
                            </div>

                            <h3>{buyer?.name || "Buyer"}</h3>
                            <p className="buyer-profile-subtitle">
                                RaithuNestham Buyer
                            </p>

                            <div className="buyer-profile-details">

                                <div className="buyer-profile-field">
                                    <label>Full Name</label>
                                    <p>{buyer?.name || "Not available"}</p>
                                </div>

                                <div className="buyer-profile-field">
                                    <label>Email Address</label>
                                    <p>{buyer?.email || "Not available"}</p>
                                </div>

                                <div className="buyer-profile-field">
                                    <label>Phone Number</label>
                                    <p>{buyer?.phone || "Not available"}</p>
                                </div>

                                <div className="buyer-profile-field">
                                    <label>Account Type</label>
                                    <p>{buyer?.role || "BUYER"}</p>
                                </div>

                            </div>
                        </>  
                    )}  

                        </div>

                    </section>
                )}

                </main>

            </div>
        </>
    );
};

export default BuyerDashboard;