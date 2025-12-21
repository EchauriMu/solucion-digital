import apiClient from './index';

export const getProducts = async (page = 1, limit = 10) => {
  try {
    const response = await apiClient.get(`/products?page=${page}&limit=${limit}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export const getAllProductsSimple = async () => {
  try {
    const response = await apiClient.get('/products/simple');
    return response.data;
  } catch (error) {
    console.error("Error fetching simple products list:", error);
    throw error;
  }
};

export const getProductById = async (id) => {
  try {
    const response = await apiClient.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching product with id ${id}:`, error);
    throw error;
  }
};
