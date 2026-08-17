import api from "./api";


// GET PRODUCTS
export const getProducts = async () => {

    const response = await api.get("/products");

    const result = response.data;

    let products = [];

    if (Array.isArray(result?.data)) {

        products = result.data;

    } else if (Array.isArray(result?.products)) {

        products = result.products;

    } else if (Array.isArray(result?.items)) {

        products = result.items;

    } else if (Array.isArray(result?.data?.products)) {

        products = result.data.products;

    }

    return {
        ...result,
        data: products
    };
};


// GET PRODUCT BY ID
export const getProductById = async (id) => {

    const response =
        await api.get(`/products/${id}`);

    return response.data;
};


// CREATE PRODUCT
export const createProduct = async (data) => {

    const response =
        await api.post("/products", data);

    return response.data;
};


// UPDATE PRODUCT
export const updateProduct = async (id, data) => {

    const response =
        await api.put(`/products/${id}`, data);

    return response.data;
};


// DELETE PRODUCT
export const deleteProduct = async (id) => {

    const response =
        await api.delete(`/products/${id}`);

    return response.data;
};