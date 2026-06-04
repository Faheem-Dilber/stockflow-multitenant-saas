const orderService = require('../services/orderService');
const logActivity = require('../utils/activityLogger');

const createOrder = async (req, res) => {
  const order = await orderService.createOrder(
    req.user._id,
    req.body
  );

  await logActivity(
    req.user._id,
    'Order placed',
    'order',
    `Order #${order._id} placed for amount ${order.totalAmount}`
  );

  res.status(201).json({ success: true, order });
};

const getOrders = async (req, res) => {
  const result = await orderService.getOrders(
    req.user._id,
    req.query
  );
  res.status(200).json({ success: true, ...result });
};

const getOrder = async (req, res) => {
  const order = await orderService.getOrderById(
    req.user._id,
    req.params.id
  );
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  res.status(200).json({ success: true, order });
};

const updateOrderStatus = async (req, res) => {
  const order = await orderService.updateOrderStatus(
    req.user._id,
    req.params.id,
    req.body.status
  );
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  await logActivity(
    req.user._id,
    'Order status updated',
    'order',
    `Order #${order._id} status changed to ${order.status}`
  );

  res.status(200).json({ success: true, order });
};

module.exports = {
  createOrder,
  getOrders,
  getOrder,
  updateOrderStatus,
};