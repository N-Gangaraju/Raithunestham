import axios from "axios";

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const locationAPI = axios.create({
    baseURL: API_BASE_URL,
});

// Get all states
export const getStates = async () => {
    const response = await locationAPI.get("/api/locations/states");
    return response.data;
};

// Get districts by state
export const getDistricts = async (stateId) => {
    const response = await locationAPI.get(
        `/api/locations/states/${stateId}/districts`
    );
    return response.data;
};

// Get mandals by district
export const getMandals = async (districtId) => {
    const response = await locationAPI.get(
        `/api/locations/districts/${districtId}/mandals`
    );
    return response.data;
};

// Get villages by mandal
export const getVillages = async (mandalId) => {
    const response = await locationAPI.get(
        `/api/locations/mandals/${mandalId}/villages`
    );
    return response.data;
};