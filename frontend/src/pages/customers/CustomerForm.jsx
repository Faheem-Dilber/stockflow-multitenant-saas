import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { createCustomer, updateCustomer } from '../../store/slices/customerSlice';
import customerService from '../../services/customerService';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const CustomerForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.customers);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: {
      street: '',
      city: '',
      country: '',
    },
  });

  useEffect(() => {
    if (isEdit) {
      customerService.getCustomer(id).then((res) => {
        const { name, email, phone, address } = res.customer;
        setFormData({ name, email, phone, address: address || { street: '', city: '', country: '' } });
      });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddressChange = (e) => {
    setFormData({
      ...formData,
      address: { ...formData.address, [e.target.name]: e.target.value },
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isEdit) {
      await dispatch(updateCustomer({ id, data: formData }));
    } else {
      await dispatch(createCustomer(formData));
    }
    navigate('/customers');
  };

  return (
    <div className="max-w-lg mx-auto bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">
        {isEdit ? 'Edit Customer' : 'Add New Customer'}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Ahmed Khan"
          required
        />
        <Input
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="ahmed@example.com"
          required
        />
        <Input
          label="Phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="03001234567"
          required
        />

        <div className="border-t pt-4">
          <p className="text-sm font-medium text-gray-700 mb-3">Address</p>
          <div className="flex flex-col gap-3">
            <Input
              label="Street"
              name="street"
              value={formData.address.street}
              onChange={handleAddressChange}
              placeholder="123 Main St"
            />
            <Input
              label="City"
              name="city"
              value={formData.address.city}
              onChange={handleAddressChange}
              placeholder="Karachi"
            />
            <Input
              label="Country"
              name="country"
              value={formData.address.country}
              onChange={handleAddressChange}
              placeholder="Pakistan"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-2">
          <Button type="submit" loading={loading} className="flex-1">
            {isEdit ? 'Update Customer' : 'Create Customer'}
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate('/customers')}
            className="flex-1"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CustomerForm;