import api from "./api";

// Get logged-in farmer profile
export const getFarmerProfile = async () => {
    const response = await api.get("/api/farmers/profile");
    return response.data;
};

// Update farmer profile
export const updateFarmerProfile = async (profileData) => {
    const response = await api.put(
        "/api/farmers/profile",
        profileData
    );

    return response.data;
};