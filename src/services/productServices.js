import Axios from "../utils/axiosConfig.js";

// Get all products
export const getProducts = async () => {
    const res = await Axios.get("/products");
    return res.data.products;
};

// Get product by ID
export const getProductById = async (id) => {
    const res = await Axios.get(`/products/${id}`);
    return res.data.product;
};

export default {
    getProducts, getProductById
}