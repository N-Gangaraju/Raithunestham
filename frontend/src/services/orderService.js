import api from "./api";

// Get orders received by the logged-in farmer
export const getFarmerOrders = async () => {
    const response = await api.get("/api/orders/farmer-orders");
    return response.data;
};

// Update order status
export const updateOrderStatus = async (orderId, status) => {
    const response = await api.put(
        `/api/orders/${orderId}/status`,
        null,
        {
            params: { status }
        }
    );

    return response.data;
};

// Get orders placed by the logged-in buyer
export const getMyOrders = async () => {
    const response = await api.get("/api/orders/my-orders");
    return response.data;
};

// Cancel an order placed by the logged-in buyer
export const cancelBuyerOrder = async (orderId) => {
    const response = await api.delete(
        `/api/orders/${orderId}/cancel`
    );

    return response.data;
};
// Place a new order
export const placeOrder = async (orderData) => {
    const response = await api.post("/api/orders", orderData);
    return response.data;
};