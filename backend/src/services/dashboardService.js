const Product = require('../models/Product');
const Customer = require('../models/Customer');
const Order = require('../models/Order');
const ActivityLog = require('../models/ActivityLog');

const getDashboardStats = async (userId) => {
  // Run all queries at the same time for speed
  const [
    totalProducts,
    totalCustomers,
    totalOrders,
    orders,
    lowStockProducts,
    recentActivity,
  ] = await Promise.all([
    Product.countDocuments({ user: userId }),
    Customer.countDocuments({ user: userId }),
    Order.countDocuments({ user: userId }),
    Order.find({ user: userId }).select('totalAmount'),
    Product.find({
      user: userId,
      $expr: { $lte: ['$quantity', '$lowStockThreshold'] },
    }).select('name quantity lowStockThreshold'),
    ActivityLog.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(10),
  ]);

  // Calculate total revenue
  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.totalAmount,
    0
  );

  return {
    totalProducts,
    totalCustomers,
    totalOrders,
    totalRevenue,
    lowStockProducts,
    recentActivity,
  };
};

module.exports = { getDashboardStats };