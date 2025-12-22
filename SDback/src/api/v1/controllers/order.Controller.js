import {
    createOrderService,
    getOrdersService,
    getOrderByIdService,
    updateOrderStatusService,
    deleteOrderService,
} from '../services/order.Service.js';

export const createOrder = async (req, res) => {
    try {
        const order = await createOrderService(req.body);
        res.status(201).json(order);
    } catch (error) {
        console.error("❌ Error in createOrder controller:", error.message);
        res.status(500).json({ message: "Error creating order", error: error.message });
    }
};

export const getOrders = async (req, res) => {
    try {
        const { page = 1, limit = 10, sortBy, sortOrder } = req.query;
        const result = await getOrdersService({ page, limit, sortBy, sortOrder });
        res.json(result);
    } catch (error) {
        console.error("❌ Error in getOrders controller:", error.message);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

export const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;
        const order = await getOrderByIdService(id);
        res.json(order);
    } catch (error) {
        console.error("❌ Error in getOrderById controller:", error.message);
        res.status(404).json({ message: "Order not found", error: error.message });
    }
};

export const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const updatedOrder = await updateOrderStatusService(id, status);
        res.json(updatedOrder);
    } catch (error) {
        console.error("❌ Error in updateOrderStatus controller:", error.message);
        res.status(500).json({ message: "Error updating order status", error: error.message });
    }
};

export const deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await deleteOrderService(id);
        res.json(result);
    } catch (error) {
        console.error("❌ Error in deleteOrder controller:", error.message);
        res.status(500).json({ message: "Error deleting order", error: error.message });
    }
};
