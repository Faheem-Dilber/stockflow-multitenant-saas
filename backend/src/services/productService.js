const Product = require('../models/Product');

// Create a new product
const createProduct = async (userId, productData) => {
  const product = await Product.create({
    user: userId,
    ...productData,
  });
  return product;
};

// Get all products for a user
const getProducts = async (userId, query) => {
  const {
    search = '',
    category = '',
    page = 1,
    limit = 10,
  } = query;

  // Build filter
  const filter = { user: userId };

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { sku: { $regex: search, $options: 'i' } },
    ];
  }

  if (category) {
    filter.category = { $regex: category, $options: 'i' };
  }

  // Pagination
  const skip = (page - 1) * limit;
  const total = await Product.countDocuments(filter);
  const products = await Product.find(filter)
    .skip(skip)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  return {
    products,
    pagination: {
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
    },
  };
};

// Get single product
const getProductById = async (userId, productId) => {
  const product = await Product.findOne({
    _id: productId,
    user: userId,
  });
  return product;
};

// Update product
const updateProduct = async (userId, productId, updateData) => {
  const product = await Product.findOneAndUpdate(
    { _id: productId, user: userId },
    updateData,
    { new: true, runValidators: true }
  );
  return product;
};

// Delete product
const deleteProduct = async (userId, productId) => {
  const product = await Product.findOneAndDelete({
    _id: productId,
    user: userId,
  });
  return product;
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};