const customerService = require('../services/customerService');

const createCustomer = async (req, res) => {
  const customer = await customerService.createCustomer(
    req.user._id,
    req.body
  );
  res.status(201).json({ success: true, customer });
};

const getCustomers = async (req, res) => {
  const result = await customerService.getCustomers(
    req.user._id,
    req.query
  );
  res.status(200).json({ success: true, ...result });
};

const getCustomer = async (req, res) => {
  const customer = await customerService.getCustomerById(
    req.user._id,
    req.params.id
  );
  if (!customer) {
    res.status(404);
    throw new Error('Customer not found');
  }
  res.status(200).json({ success: true, customer });
};

const updateCustomer = async (req, res) => {
  const customer = await customerService.updateCustomer(
    req.user._id,
    req.params.id,
    req.body
  );
  if (!customer) {
    res.status(404);
    throw new Error('Customer not found');
  }
  res.status(200).json({ success: true, customer });
};

const deleteCustomer = async (req, res) => {
  const customer = await customerService.deleteCustomer(
    req.user._id,
    req.params.id
  );
  if (!customer) {
    res.status(404);
    throw new Error('Customer not found');
  }
  res.status(200).json({ success: true, message: 'Customer deleted successfully' });
};

module.exports = {
  createCustomer,
  getCustomers,
  getCustomer,
  updateCustomer,
  deleteCustomer,
};