const ActivityLog = require('../models/ActivityLog');

const logActivity = async (userId, action, module, details = '') => {
  try {
    await ActivityLog.create({ user: userId, action, module, details });
  } catch (error) {
    console.error('Activity log error:', error.message);
  }
};

module.exports = logActivity;