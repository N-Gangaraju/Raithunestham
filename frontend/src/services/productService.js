import api from "./api";

// Get all products
export const getAllProducts = async () => {
    const response = await api.get("/api/products");
    return response.data;
};

// Search products by crop name
export const searchProducts = async (cropName) => {
    const response = await api.get(
        `/api/products/search?cropName=${encodeURIComponent(cropName)}`
    );
    return response.data;
};

// Filter products by price
export const filterProductsByPrice = async (minPrice, maxPrice) => {
    const response = await api.get(
        `/api/products/filter/price`,
        { params: { minPrice, maxPrice } }
    );
    return response.data;
};

// Filter products by state
export const filterProductsByState = async (stateId) => {
    const response = await api.get(
        `/api/products/filter/state`,
        { params: { stateId } }
    );
    return response.data;
};

// Filter products by district
export const filterProductsByDistrict = async (districtId) => {
    const response = await api.get(
        `/api/products/filter/district`,
        { params: { districtId } }
    );
    return response.data;
};

// Filter products by mandal
export const filterProductsByMandal = async (mandalId) => {
    const response = await api.get(
        `/api/products/filter/mandal`,
        { params: { mandalId } }
    );
    return response.data;
};

// Filter products by village
export const filterProductsByVillage = async (villageId) => {
    const response = await api.get(
        `/api/products/filter/village`,
        { params: { villageId } }
    );
    return response.data;
};

// Get product by ID
export const getProductById = async (productId) => {
    const response = await api.get(`/api/products/${productId}`);
    return response.data;
};

// Get products added by the logged-in farmer
export const getMyProducts = async () => {
    const response = await api.get("/api/products/my-products");
    return response.data;
};

// Upload product image to Cloudinary
export const uploadProductImage = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post("/api/products/images", formData, {
        headers: {
            "Content-Type": undefined
        }
    });

    return response.data;
};

// Create a new product
export const createProduct = async (productData) => {
    const response = await api.post("/api/products", productData);
    return response.data;
};

// Update existing product
export const updateProduct = async (productId, productData) => {
    const response = await api.put(
        `/api/products/${productId}`,
        productData
    );

    return response.data;
};

// Delete existing product
export const deleteProduct = async (productId) => {
    const response = await api.delete(`/api/products/${productId}`);

    return response.data;
};