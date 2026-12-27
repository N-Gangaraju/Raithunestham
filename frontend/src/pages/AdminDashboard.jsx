
import "./AdminDashboard.css";
import { API_BASE_URL } from "../services/api";
import {
    LayoutDashboard,
    Users,
    Package,
    ShoppingCart,
    LogOut,
    Menu,
    X,
    Leaf,
    ShieldCheck
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";

function AdminDashboard() {

    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState("Overview");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    const admin = storedUser?.user;
    const [users, setUsers] = useState([]);
    const [usersLoading, setUsersLoading] = useState(false);
    const [usersError, setUsersError] = useState("");
    const [products, setProducts] = useState([]);
const [productsLoading, setProductsLoading] = useState(false);
const [productsError, setProductsError] = useState("");
const [orders, setOrders] = useState([]);
const [ordersLoading, setOrdersLoading] = useState(false);
const [ordersError, setOrdersError] = useState("");

    const menuItems = [
        {
            name: "Overview",
            icon: <LayoutDashboard size={19} />
        },
        {
            name: "Manage Users",
            icon: <Users size={19} />
        },
        {
            name: "Manage Products",
            icon: <Package size={19} />
        },
        {
            name: "Manage Orders",
            icon: <ShoppingCart size={19} />
        }
    ];

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

        useEffect(() => {

        if (activeTab !== "Manage Users") {
            return;
        }

        const fetchUsers = async () => {

            setUsersLoading(true);
            setUsersError("");

            try {

                const token = localStorage.getItem("token");

                const response = await fetch(
                    `${API_BASE_URL}/api/auth/admin/users`,
                    {
                        method: "GET",
                        headers: {
                            "Authorization": `Bearer ${token}`,
                            "Content-Type": "application/json"
                        }
                    }
                );

                if (!response.ok) {
                    throw new Error(`Unable to fetch users (${response.status})`);
                }

                const data = await response.json();

                setUsers(data);

            } catch (error) {

                console.error("Users API Error:", error);
                setUsersError(error.message);

            } finally {

                setUsersLoading(false);

            }
        };

        fetchUsers();

    }, [activeTab]);


    useEffect(() => {
    if (activeTab !== "Manage Products") return;

    const fetchProducts = async () => {
        try {
            setProductsLoading(true);
            setProductsError("");

            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_BASE_URL}/api/products/admin/all`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await response.json();

            console.log("ADMIN PRODUCTS API RESPONSE:", data);

            setProducts(data);

        } catch (error) {
            console.error("Products fetch error:", error);
            setProductsError(error.message);
        } finally {
            setProductsLoading(false);
        }
    };

    fetchProducts();

}, [activeTab]);

const handleDeactivateProduct = async (productId) => {

    const confirmDeactivate = window.confirm(
        "Are you sure you want to deactivate this product?"
    );

    if (!confirmDeactivate) return;

    try {
        const token = localStorage.getItem("token");

        const response = await fetch(
            `${API_BASE_URL}/api/products/admin/${productId}/deactivate`,
            {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("Failed to deactivate product");
        }

        const updatedProduct = await response.json();

        setProducts(previousProducts =>
            previousProducts.map(product =>
                product.id === productId ? updatedProduct : product
            )
        );

        alert("Product deactivated successfully!");

    } catch (error) {
        console.error("Deactivate product error:", error);
        alert(error.message);
    }
};

useEffect(() => {
    if (activeTab !== "Manage Orders") return;

    const fetchOrders = async () => {
        try {
            setOrdersLoading(true);
            setOrdersError("");

            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_BASE_URL}/api/orders/admin/all`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Failed to fetch orders");
            }

            const data = await response.json();

            console.log("ADMIN ORDERS API RESPONSE:", data);

            setOrders(data);

        } catch (error) {
            console.error("Orders fetch error:", error);
            setOrdersError(error.message);
        } finally {
            setOrdersLoading(false);
        }
    };

    fetchOrders();

}, [activeTab]);

    return (

        <div className="admin-dashboard">

            {/* MOBILE MENU BUTTON */}

            <button
                className="admin-mobile-menu"
                onClick={() => setSidebarOpen(!sidebarOpen)}
            >
                {sidebarOpen ? <X /> : <Menu />}
            </button>


            {/* SIDEBAR */}

            <aside className={`admin-sidebar ${sidebarOpen ? "admin-sidebar-open" : ""}`}>

                <div className="admin-brand">

                    <div className="admin-brand-icon">
                        <Leaf size={27} />
                    </div>

                    <div>
                        <h2>RaithuNestham</h2>
                        <span>ADMIN PANEL</span>
                    </div>

                </div>


                <div className="admin-profile">

                    <div className="admin-avatar">
                        <ShieldCheck size={25} />
                    </div>

                    <div>
                        <h3>{admin?.name || "Administrator"}</h3>
                        <p>System Administrator</p>
                    </div>

                </div>


                <p className="admin-menu-heading">MAIN MENU</p>


                <nav className="admin-navigation">

                    {menuItems.map((item) => (

                        <button
                            key={item.name}
                            className={`admin-nav-item ${
                                activeTab === item.name ? "active" : ""
                            }`}
                            onClick={() => {
                                setActiveTab(item.name);
                                setSidebarOpen(false);
                            }}
                        >

                            {item.icon}

                            <span>{item.name}</span>

                        </button>

                    ))}

                </nav>


                <div className="admin-sidebar-bottom">

                    <button
                        className="admin-logout-button"
                        onClick={handleLogout}
                    >
                        <LogOut size={19} />
                        <span>Logout</span>
                    </button>

                    <p>© {new Date().getFullYear()} RaithuNestham</p>

                </div>

            </aside>


            {/* MAIN CONTENT */}

            <main className="admin-main-content">

                {/* TOP HEADER */}

                <header className="admin-topbar">

                    <div>
                        
                      
                    </div>

                    <div className="admin-topbar-right">

                        <div className="admin-role-badge">
                            <ShieldCheck size={16} />
                            ADMIN
                        </div>

                    </div>

                </header>


                {/* OVERVIEW */}

                {activeTab === "Overview" && (

                    <section className="admin-overview">

                        <div className="admin-welcome-card">

                            <div>
                                <span>ADMINISTRATION</span>

                                <h2>
                                    Welcome Back, {admin?.name || "Admin"}!
                                </h2>

                                <p>
                                    Manage farmers, buyers, agricultural
                                    products and orders from one place.
                                </p>
                            </div>

                            <div className="admin-welcome-icon">
                                <Leaf size={65} />
                            </div>

                        </div>


                        <div className="admin-section-title">

                            <div>
                                <h2>Platform Management</h2>
                                <p>Manage your marketplace activities.</p>
                            </div>

                        </div>


                        <div className="admin-overview-grid">

                            <div
                                className="admin-overview-card users-card"
                                onClick={() => setActiveTab("Manage Users")}
                            >

                                <div className="admin-card-icon">
                                    <Users size={26} />
                                </div>

                                <h3>Manage Users</h3>

                                <p>
                                    View registered farmers and buyers.
                                </p>

                                <span>View Users →</span>

                            </div>


                            <div
                                className="admin-overview-card products-card"
                                onClick={() => setActiveTab("Manage Products")}
                            >

                                <div className="admin-card-icon">
                                    <Package size={26} />
                                </div>

                                <h3>Manage Products</h3>

                                <p>
                                    Monitor agricultural products.
                                </p>

                                <span>View Products →</span>

                            </div>


                            <div
                                className="admin-overview-card orders-card"
                                onClick={() => setActiveTab("Manage Orders")}
                            >

                                <div className="admin-card-icon">
                                    <ShoppingCart size={26} />
                                </div>

                                <h3>Manage Orders</h3>

                                <p>
                                    Monitor marketplace orders.
                                </p>

                                <span>View Orders →</span>

                            </div>

                        </div>


                        <div className="admin-note-card">

                            <ShieldCheck size={23} />

                            <div>
                                <h3>Administrator Access</h3>

                                <p>
                                    You have administrator access to
                                    manage the RaithuNestham platform.
                                </p>
                            </div>

                        </div>

                    </section>

                )}


                {activeTab === "Manage Users" && (

    <section className="admin-users-section">

        <div className="admin-users-heading">

            <div>
                <h2>Registered Users</h2>
                <p>View all farmers, buyers and administrators.</p>
            </div>

            <div className="admin-users-count">
                <Users size={19} />
                <span>{users.length} Total Users</span>
            </div>

        </div>


        {usersLoading ? (

            <div className="admin-users-message">
                Loading registered users...
            </div>

        ) : usersError ? (

            <div className="admin-users-error">
                <p>{usersError}</p>

                <button onClick={() => setActiveTab("Overview")}>
                    Back to Overview
                </button>
            </div>

        ) : users.length === 0 ? (

            <div className="admin-users-message">
                No registered users found.
            </div>

        ) : (

            <div className="admin-users-table-container">

                <table className="admin-users-table">

                    <thead>
                        <tr>
                            <th>User ID</th>
                            <th>Name</th>
                            <th>Email Address</th>
                            <th>Mobile Number</th>
                            <th>Role</th>
                        </tr>
                    </thead>

                    <tbody>

                        {users.map((user) => (

                            <tr key={user.id}>

                                <td>#{user.id}</td>

                                <td className="admin-user-name">
                                    {user.name}
                                </td>

                                <td>{user.email}</td>

                                <td>{user.phone || "Not Provided"}</td>

                                <td>
                                    <span className={`admin-user-role ${user.role?.toLowerCase()}`}>
                                        {user.role}
                                    </span>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        )}

    </section>

)}


                {/* MANAGE PRODUCTS */}
{activeTab === "Manage Products" && (
    <section className="admin-products-section">

        <div className="admin-section-heading">
            <div>
                <h2>Manage Products 🌾</h2>
                <p>Monitor and manage products listed by farmers.</p>
            </div>

            <span className="admin-total-count">
                {products.length} Products
            </span>
        </div>

        <div className="admin-product-stats">

            <div className="admin-product-stat-card">
                <h3>Total Products</h3>
                <p>{products.length}</p>
            </div>

            <div className="admin-product-stat-card">
                <h3>Active Products</h3>
                <p>{products.filter(product => product.active).length}</p>
            </div>

            <div className="admin-product-stat-card">
                <h3>Inactive Products</h3>
                <p>{products.filter(product => !product.active).length}</p>
            </div>

        </div>

        {productsLoading ? (
            <p className="admin-loading">Loading products...</p>
        ) : productsError ? (
            <p className="admin-error">{productsError}</p>
        ) : products.length === 0 ? (
            <p className="admin-empty">No products found.</p>
        ) : (

            <div className="admin-products-table-wrapper">

                <table className="admin-products-table">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Crop Name</th>
                            <th>Farmer ID</th>
                            <th>Price</th>
                            <th>Available Stock</th>
                            <th>Unit</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map(product => (
                            <tr key={product.id}>

                                <td>#{product.id}</td>

                                <td>{product.cropName}</td>

                                <td>{product.farmerAuthUserId}</td>

                                <td>₹{product.pricePerUnit}</td>

                                <td>{product.quantityAvailable}</td>

                                <td>{product.unit}</td>

                                <td>
                                    <span className={
                                        product.active
                                            ? "admin-product-active"
                                            : "admin-product-inactive"
                                    }>
                                        {product.active ? "Active" : "Inactive"}
                                    </span>
                                </td>
                                <td>
                                    {product.active ? (
                                        <button
                                            className="admin-deactivate-btn"
                                            onClick={() => handleDeactivateProduct(product.id)}
                                        >
                                            Deactivate
                                        </button>
                                    ) : (
                                        <span className="admin-already-inactive">
                                            Deactivated
                                        </span>
                                    )}
                                </td>

                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>
        )}

    </section>
)}

                {/* MANAGE ORDERS */}

               {activeTab === "Manage Orders" && (
    <section className="admin-orders-section">

        <div className="admin-section-heading">
            <div>
                <h2>Manage Orders 📦</h2>
                <p>Monitor all transactions between farmers and buyers.</p>
            </div>

            <span className="admin-total-count">
                {orders.length} Orders
            </span>
        </div>

        {/* ORDER STATISTICS */}

        <div className="admin-order-stats">

            <div className="admin-order-stat-card">
                <h3>Total Orders</h3>
                <p>{orders.length}</p>
            </div>

            <div className="admin-order-stat-card">
                <h3>Pending Orders</h3>
                <p>
                    {orders.filter(order =>
                        order.status === "PENDING"
                    ).length}
                </p>
            </div>

            <div className="admin-order-stat-card">
                <h3>Delivered Orders</h3>
                <p>
                    {orders.filter(order =>
                        order.status === "DELIVERED"
                    ).length}
                </p>
            </div>

            <div className="admin-order-stat-card">
                <h3>Rejected / Cancelled</h3>
                <p>
                    {orders.filter(order =>
                        ["REJECTED", "CANCELLED"].includes(order.status)
                    ).length}
                </p>
            </div>

        </div>

        {/* ORDERS TABLE */}

        {ordersLoading ? (
            <p className="admin-loading">Loading orders...</p>
        ) : ordersError ? (
            <p className="admin-error">{ordersError}</p>
        ) : orders.length === 0 ? (
            <p className="admin-empty">No orders found.</p>
        ) : (

            <div className="admin-orders-table-wrapper">

                <table className="admin-orders-table">

                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Buyer ID</th>
                            <th>Farmer ID</th>
                            <th>Crop</th>
                            <th>Quantity</th>
                            <th>Price / Unit</th>
                            <th>Total Amount</th>
                            <th>Status</th>
                            <th>Order Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map(order => (

                            <tr key={order.id}>

                                <td>#{order.id}</td>

                                <td>{order.buyerAuthUserId}</td>

                                <td>{order.farmerAuthUserId}</td>

                                <td>{order.cropName}</td>

                                <td>
                                    {order.quantity} {order.unit}
                                </td>

                                <td>
                                    ₹{order.pricePerUnit}
                                </td>

                                <td className="admin-order-amount">
                                    ₹{order.totalAmount}
                                </td>

                                <td>
                                    <span className={`admin-order-status ${order.status?.toLowerCase()}`}>
                                        {order.status}
                                    </span>
                                </td>

                                <td>
                                    {order.createdAt
                                        ? new Date(order.createdAt).toLocaleDateString("en-IN")
                                        : "-"}
                                </td>

                            </tr>

                        ))}
                    </tbody>

                </table>

            </div>

        )}

    </section>
)}

            </main>

        </div>

    );
}

export default AdminDashboard;