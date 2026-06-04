const productService = require('../services/productService');
const logActivity = require('../utils/activityLogger');

const createProduct = async (req, res) => {
  const product = await productService.createProduct(
    req.user._id,
    req.body
  );

  // Log activity
  await logActivity(
    req.user._id,
    'Product created',
    'product',
    `Product "${product.name}" was created`
  );

  res.status(201).json({ success: true, product });
};

const getProducts = async (req, res) => {
  const result = await productService.getProducts(
    req.user._id,
    req.query
  );
  res.status(200).json({ success: true, ...result });
};

const getProduct = async (req, res) => {
  const product = await productService.getProductById(
    req.user._id,
    req.params.id
  );
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.status(200).json({ success: true, product });
};

const updateProduct = async (req, res) => {
  const product = await productService.updateProduct(
    req.user._id,
    req.params.id,
    req.body
  );
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await logActivity(
    req.user._id,
    'Product updated',
    'product',
    `Product "${product.name}" was updated`
  );

  res.status(200).json({ success: true, product });
};

const deleteProduct = async (req, res) => {
  const product = await productService.deleteProduct(
    req.user._id,
    req.params.id
  );
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await logActivity(
    req.user._id,
    'Product deleted',
    'product',
    `Product "${product.name}" was deleted`
  );

  res.status(200).json({
    success: true,
    message: 'Product deleted successfully',
  });
};

module.exports = {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
};