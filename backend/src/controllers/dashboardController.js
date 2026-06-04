const dashboardService = require('../services/dashboardService');

const getDashboard = async (req, res) => {
  const stats = await dashboardService.getDashboardStats(req.user._id);
  res.status(200).json({ success: true, stats });
};

module.exports = { getDashboard };