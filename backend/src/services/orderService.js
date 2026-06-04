const Order = require('../models/Order');
const Product = require('../models/Product');

const createOrder = async (userId, orderData) => {
  const { customerId, items, notes } = orderData;

  let totalAmount = 0;
  const orderItems = [];

  for (const item of items) {
    const product = await Product.findOne({
      _id: item.productId,
      user: userId,
    });

    if (!product) {
      throw new Error(`Product not found`);
    }

    if (product.quantity < item.quantity) {
      throw new Error(
        `Insufficient stock for ${product.name}. Available: ${product.quantity}`
      );
    }

    product.quantity -= item.quantity;
    await product.save();

    totalAmount += product.price * item.quantity;

    orderItems.push({
      product: product._id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
    });
  }

  const order = await Order.create({
    user: userId,
    customer: customerId,
    items: orderItems,
    totalAmount,
    notes,
  });

  return order;
};

const getOrders = async (userId, query) => {
  const { page = 1, limit = 10, status = '' } = query;

  const filter = { user: userId };
  if (status) filter.status = status;

  const skip = (page - 1) * limit;
  const total = await Order.countDocuments(filter);
  const orders = await Order.find(filter)
    .populate('customer', 'name email phone')
    .populate('items.product', 'name sku')
    .skip(skip)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  return {
    orders,
    pagination: {
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
    },
  };
};

const getOrderById = async (userId, orderId) => {
  const order = await Order.findOne({ _id: orderId, user: userId })
    .populate('customer', 'name email phone address')
    .populate('items.product', 'name sku price');
  return order;
};

const updateOrderStatus = async (userId, orderId, status) => {
  const order = await Order.findOneAndUpdate(
    { _id: orderId, user: userId },
    { status },
    { new: true }
  );
  return order;
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
};