import api from "./api";

// Get all states
export const getStates = async () => {
    const response = await api.get("/api/locations/states");
    return response.data;
};

// Get districts by state
export const getDistricts = async (stateId) => {
    const response = await api.get(
        `/api/locations/states/${stateId}/districts`
    );
    return response.data;
};

// Get mandals by district
export const getMandals = async (districtId) => {
    const response = await api.get(
        `/api/locations/districts/${districtId}/mandals`
    );
    return response.data;
};

// Get villages by mandal
export const getVillages = async (mandalId) => {
    const response = await api.get(
        `/api/locations/mandals/${mandalId}/villages`
    );
    return response.data;
};