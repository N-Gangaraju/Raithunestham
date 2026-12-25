import api from "./api";

// Get farmer conversations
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
export const sendMessage = async (conversationId, message) => {
    const response = await api.post(
        `/api/chat/conversations/${conversationId}/messages`,
        { message }
    );
    return response.data;
};