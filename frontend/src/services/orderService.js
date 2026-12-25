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