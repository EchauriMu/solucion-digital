import { Order } from '../models/orderModel.js';
import Product from '../models/productModel.js';
import Client from '../models/clientModel.js';

export const createOrderService = async (orderData) => {
  const { orderItems, shippingAddress, client: clientId } = orderData;

  if (!orderItems || orderItems.length === 0) {
    throw new Error('No order items');
  }
  
  if (!shippingAddress) {
    throw new Error('No shipping address');
  }

  if (!clientId) {
    throw new Error('No client');
  }

  const client = await Client.findById(clientId);
  if (!client) {
    throw new Error('Client not found');
  }

  // 1. Get product details from the database and calculate itemsPrice
  let itemsPrice = 0;
  const populatedOrderItems = await Promise.all(
    orderItems.map(async (item) => {
      const product = await Product.findById(item.product);
      if (!product) {
        throw new Error(`Product with ID ${item.product} not found`);
      }
      if (product.stock < item.quantity) {
        throw new Error(`Not enough stock for ${product.title}`);
      }
      
      const price = product.price * item.quantity;
      itemsPrice += price;
      
      return {
        ...item,
        sku: product.sku,
        title: product.title,
        image_url: product.image_url,
        price: product.price,
      };
    })
  );

  // 2. Calculate prices
  const taxPrice = itemsPrice * 0.15; // Example: 15% tax
  const shippingPrice = itemsPrice > 100 ? 0 : 10; // Example: Free shipping for orders > 100
  const totalPrice = itemsPrice + taxPrice + shippingPrice;

  // 3. Create a new order
  const order = new Order({
    orderItems: populatedOrderItems,
    client: clientId,
    shippingAddress,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  });

  const createdOrder = await order.save();

  // 4. Decrement product stock
  await Promise.all(
    orderItems.map(async (item) => {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    })
  );

  return createdOrder;
};

export const getOrdersService = async (options) => {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = options;
  
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;
  
    const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };
  
    const orders = await Order.find({})
      .populate('client', 'name email')
      .sort(sort)
      .skip(skip)
      .limit(limitNum)
      .lean({ virtuals: true });
  
    const total = await Order.countDocuments({});
  
    return {
      orders,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      total,
    };
};

export const getOrderByIdService = async (id) => {
    const order = await Order.findById(id).populate('client', 'name email');
    if (!order) {
      throw new Error('Order not found');
    }
    return order;
};

export const updateOrderStatusService = async (id, status) => {
    const order = await Order.findById(id);

    if (!order) {
        throw new Error('Order not found');
    }

    order.status = status;

    if (status === 'Delivered') {
        order.isDelivered = true;
        order.deliveredAt = Date.now();
    }
    
    if (status === 'Paid') {
        order.isPaid = true;
        order.paidAt = Date.now();
    }

    const updatedOrder = await order.save();
    return updatedOrder;
};

export const deleteOrderService = async (id) => {
    const order = await Order.findById(id);
  
    if (!order) {
      throw new Error('Order not found');
    }

    // Optional: Add logic to return stock to products if an order is cancelled/deleted
    if (order.status !== 'Delivered') {
        await Promise.all(
            order.orderItems.map(async (item) => {
              await Product.findByIdAndUpdate(item.product, {
                $inc: { stock: +item.quantity },
              });
            })
          );
    }
  
    await Order.findByIdAndDelete(id);
  
    return { message: 'Order deleted successfully' };
};
