import api from "./api";

// Start a conversation with a farmer
export const startConversation = async (farmerId) => {
    const response = await api.post(
        `/api/chat/conversations?farmerId=${farmerId}`
    );
    return response.data;
};

// Get all conversations
export const getConversations = async () => {
    const response = await api.get("/api/chat/conversations");
    return response.data;
};

// Get messages in a conversation
export const getMessages = async (conversationId) => {
    const response = await api.get(
        `/api/chat/conversations/${conversationId}/messages`
    );
    return response.data;
};

// Send a message
export const sendMessage = async (conversationId, content) => {
    const response = await api.post(
        `/api/chat/conversations/${conversationId}/messages`,
        { content }
    );
    return response.data;
};