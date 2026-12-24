import axios from "axios";

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const productAPI = axios.create({
    baseURL: API_BASE_URL,
});

// Get all products
export const getAllProducts = async () => {
    const response = await productAPI.get("/api/products");
    return response.data;
};

// Search products by crop name
export const searchProducts = async (cropName) => {
    const response = await productAPI.get(
        `/api/products/search?cropName=${encodeURIComponent(cropName)}`
    );
    return response.data;
};

// Filter products by price
export const filterProductsByPrice = async (minPrice, maxPrice) => {
    const response = await productAPI.get(
        `/api/products/filter/price`,
        { params: { minPrice, maxPrice } }
    );
    return response.data;
};

// Filter products by state
export const filterProductsByState = async (stateId) => {
    const response = await productAPI.get(
        `/api/products/filter/state`,
        { params: { stateId } }
    );
    return response.data;
};

// Filter products by district
export const filterProductsByDistrict = async (districtId) => {
    const response = await productAPI.get(
        `/api/products/filter/district`,
        { params: { districtId } }
    );
    return response.data;
};

// Filter products by mandal
export const filterProductsByMandal = async (mandalId) => {
    const response = await productAPI.get(
        `/api/products/filter/mandal`,
        { params: { mandalId } }
    );
    return response.data;
};

// Filter products by village
export const filterProductsByVillage = async (villageId) => {
    const response = await productAPI.get(
        `/api/products/filter/village`,
        { params: { villageId } }
    );
    return response.data;
};

// Get product by ID
export const getProductById = async (productId) => {
    const response = await productAPI.get(`/api/products/${productId}`);
    return response.data;
};