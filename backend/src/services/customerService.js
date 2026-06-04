const Customer = require('../models/Customer');

const createCustomer = async (userId, data) => {
  const customer = await Customer.create({
    user: userId,
    ...data,
  });
  return customer;
};

const getCustomers = async (userId, query) => {
  const { search = '', page = 1, limit = 10 } = query;

  const filter = { user: userId };

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { phone: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (page - 1) * limit;
  const total = await Customer.countDocuments(filter);
  const customers = await Customer.find(filter)
    .skip(skip)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  return {
    customers,
    pagination: {
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
    },
  };
};

const getCustomerById = async (userId, customerId) => {
  const customer = await Customer.findOne({
    _id: customerId,
    user: userId,
  });
  return customer;
};

const updateCustomer = async (userId, customerId, data) => {
  const customer = await Customer.findOneAndUpdate(
    { _id: customerId, user: userId },
    data,
    { new: true, runValidators: true }
  );
  return customer;
};

const deleteCustomer = async (userId, customerId) => {
  const customer = await Customer.findOneAndDelete({
    _id: customerId,
    user: userId,
  });
  return customer;
};

module.exports = {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
};