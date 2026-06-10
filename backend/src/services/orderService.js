const Order = require('../models/Order');
const Product = require('../models/Product');

const createOrder = async (userId, orderData) => {
  const { customerId, items, notes } = orderData;

  let totalAmount = 0;
  const orderItems = [];

  for (const item of items) {
    // ATOMIC OPERATION — ek hi step mein check + update
    const product = await Product.findOneAndUpdate(
      {
        _id: item.productId,
        user: userId,
        quantity: { $gte: item.quantity }, // sirf tab update karo jab enough stock ho
      },
      {
        $inc: { quantity: -item.quantity }, // atomically minus karo
      },
      {
        new: true, // updated product return karo
      }
    );

    // Agar null aaya — stock nahi tha ya product nahi mila
    if (!product) {
      // Rollback — jo products already update ho gaye unhe wapas karo
      for (const rolledBack of orderItems) {
        await Product.findByIdAndUpdate(rolledBack.product, {
          $inc: { quantity: rolledBack.quantity },
        });
      }
      throw new Error(
        `Insufficient stock or product not found`
      );
    }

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