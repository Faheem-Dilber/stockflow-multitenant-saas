import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { createProduct, updateProduct } from '../../store/slices/productSlice';
import productService from '../../services/productService';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import categories from '../../utils/categories';

const ProductForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.products);

  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    price: '',
    quantity: '',
    category: '',
    image: '',
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      productService.getProduct(id).then((res) => {
        const { name, sku, price, quantity, category, image } = res.product;
        setFormData({ name, sku, price, quantity, category, image: image || '' });
        if (image) setImagePreview(`http://localhost:5000${image}`);
      });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let imageUrl = formData.image;

    // Upload image first if new image selected
    if (imageFile) {
      setUploading(true);
      const uploadRes = await productService.uploadImage(imageFile);
      imageUrl = uploadRes.imageUrl;
      setUploading(false);
    }

    const finalData = { ...formData, image: imageUrl };

    if (isEdit) {
      await dispatch(updateProduct({ id, data: finalData }));
    } else {
      await dispatch(createProduct(finalData));
    }

    navigate('/products');
  };

  return (
    <div className="max-w-lg mx-auto bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">
        {isEdit ? 'Edit Product' : 'Add New Product'}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Image Upload */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">
            Product Image
          </label>

          {/* Image Preview */}
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full h-48 object-cover rounded-lg border"
            />
          )}

          {/* Upload Button */}
          <label className="cursor-pointer border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
            <p className="text-sm text-gray-500">
              {imagePreview ? '🔄 Change Image' : '📷 Click to upload image'}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              PNG, JPG, WEBP up to 5MB
            </p>
          </label>
        </div>

        <Input
          label="Product Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter Product Name"
          required
        />
        <Input
          label="SKU"
          name="sku"
          value={formData.sku}
          onChange={handleChange}
          placeholder="Enter SKU"
          required
        />
        <Input
          label="Price"
          name="price"
          type="number"
          value={formData.price}
          onChange={handleChange}
          placeholder="99.99"
          required
        />
        <Input
          label="Quantity"
          name="quantity"
          type="number"
          value={formData.quantity}
          onChange={handleChange}
          placeholder="100"
          required
        />

        {/* Category dropdown */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-3 mt-2">
          <Button
            type="submit"
            loading={loading || uploading}
            className="flex-1"
          >
            {isEdit ? 'Update Product' : 'Create Product'}
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate('/products')}
            className="flex-1"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;