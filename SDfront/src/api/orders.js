import apiClient from './index';

export const getOrders = async (page = 1, limit = 10, filter = null) => {
    try {
        const params = { page, limit };
        if (filter && filter !== 'all') {
            params.status = filter;
        }
        const response = await apiClient.get('/orders', { params });
        return response.data;
    } catch (error) {
        console.error("Error fetching orders:", error);
        throw error;
    }
};

export const getOrderById = async (id) => {
    try {
        const response = await apiClient.get(`/orders/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching order ${id}:`, error);
        throw error;
    }
};

export const createOrder = async (orderData) => {
    try {
        const response = await apiClient.post('/orders', orderData);
        return response.data;
    } catch (error) {
        console.error("Error creating order:", error);
        throw error;
    }
};

export const updateOrderStatus = async (id, status) => {
    try {
        const response = await apiClient.put(`/orders/${id}/status`, { status });
        return response.data;
    } catch (error) {
        console.error(`Error updating order status ${id}:`, error);
        throw error;
    }
};

export const deleteOrder = async (id) => {
    try {
        const response = await apiClient.delete(`/orders/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting order ${id}:`, error);
        throw error;
    }
};
