import api from "./api";

// Get logged-in farmer profile
export const getFarmerProfile = async () => {
    const response = await api.get("/api/farmers/profile");
    return response.data;
};

// Create new farmer profile
export const createFarmerProfile = async (profileData) => {
    const response = await api.post(
        "/api/farmers/profile",
        profileData
    );

    return response.data;
};

// Update existing farmer profile
export const updateFarmerProfile = async (profileData) => {
    const response = await api.put(
        "/api/farmers/profile",
        profileData
    );

    return response.data;
};