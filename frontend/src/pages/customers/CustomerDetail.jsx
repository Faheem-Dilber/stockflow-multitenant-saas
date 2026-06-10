import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import customerService from '../../services/customerService';
import Spinner from '../../components/common/Spinner';
import Badge from '../../components/common/Badge';

const statusVariants = {
  pending: 'warning',
  processing: 'info',
  completed: 'success',
  cancelled: 'danger',
};

const CustomerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [orders, setOrders] = useState([]);
  const [totalSpent, setTotalSpent] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [customerRes, ordersRes] = await Promise.all([
        customerService.getCustomer(id),
        customerService.getCustomerOrders(id),
      ]);
      setCustomer(customerRes.customer);
      setOrders(ordersRes.orders);
      setTotalSpent(ordersRes.totalSpent);
      setTotalOrders(ordersRes.totalOrders);
      setLoading(false);
    };
    fetchData();
  }, [id]);

  if (loading) return <Spinner />;
  if (!customer) return <p>Customer not found</p>;

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Customer Detail</h2>
        <div className="flex gap-2">
          <button
            onClick={() => navigate(`/customers/${id}`)}
            className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-medium hover:bg-blue-100"
          >
            ✏️ Edit
          </button>
          <button
            onClick={() => navigate('/customers')}
            className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-200"
          >
            ← Back
          </button>
        </div>
      </div>

      {/* Customer Info */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-800 mb-4">
          👤 Customer Information
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-400">Full Name</p>
            <p className="text-sm font-medium text-gray-800">
              {customer.name}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Email</p>
            <p className="text-sm font-medium text-gray-800">
              {customer.email}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Phone</p>
            <p className="text-sm font-medium text-gray-800">
              {customer.phone}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400">City</p>
            <p className="text-sm font-medium text-gray-800">
              {customer.address?.city || '-'}
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-blue-600">{totalOrders}</p>
          <p className="text-sm text-gray-500 mt-1">Total Orders</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-green-600">
            ${totalSpent.toFixed(2)}
          </p>
          <p className="text-sm text-gray-500 mt-1">Total Spent</p>
        </div>
      </div>

      {/* Order History */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h3 className="font-semibold text-gray-800">📦 Order History</h3>
        </div>
        {orders.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            No orders yet
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-3 text-left">Order ID</th>
                <th className="px-6 py-3 text-left">Items</th>
                <th className="px-6 py-3 text-left">Total</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => navigate(`/orders/${order._id}`)}
                >
                  <td className="px-6 py-4 font-mono text-xs text-gray-500">
                    #{order._id.slice(-6).toUpperCase()}
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {order.items.length} item(s)
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-800">
                    ${order.totalAmount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      label={order.status}
                      variant={statusVariants[order.status]}
                    />
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default CustomerDetail;