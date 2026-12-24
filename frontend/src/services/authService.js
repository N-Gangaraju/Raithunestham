import axios from "axios";

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const authAPI = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Register Farmer or Buyer
export const registerUser = async (userData) => {
    const response = await authAPI.post(
        "/api/auth/register",
        userData
    );

    return response.data;
};

// Login
export const loginUser = async (credentials) => {
    const response = await authAPI.post(
        "/api/auth/login",
        credentials
    );

    return response.data;
};