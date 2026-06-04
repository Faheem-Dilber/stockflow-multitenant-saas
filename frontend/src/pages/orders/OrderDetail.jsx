import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { updateOrderStatus } from '../../store/slices/orderSlice';
import orderService from '../../services/orderService';
import Spinner from '../../components/common/Spinner';
import Button from '../../components/common/Button';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-600',
  processing: 'bg-blue-100 text-blue-600',
  completed: 'bg-green-100 text-green-600',
  cancelled: 'bg-red-100 text-red-600',
};

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');

  useEffect(() => {
    orderService.getOrder(id).then((res) => {
      setOrder(res.order);
      setStatus(res.order.status);
      setLoading(false);
    });
  }, [id]);

  const handleStatusUpdate = async () => {
    await dispatch(updateOrderStatus({ id, status }));
    setOrder({ ...order, status });
  };

  if (loading) return <Spinner />;
  if (!order) return <p>Order not found</p>;

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">
          Order #{order._id.slice(-6).toUpperCase()}
        </h2>
        <button
          onClick={() => navigate('/orders')}
          className="text-blue-600 hover:underline text-sm"
        >
          ← Back to Orders
        </button>
      </div>

      {/* Customer Info */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-800 mb-3">
          Customer Information
        </h3>
        <p className="text-sm text-gray-600">
          Name: <span className="font-medium">{order.customer?.name}</span>
        </p>
        <p className="text-sm text-gray-600">
          Email: <span className="font-medium">{order.customer?.email}</span>
        </p>
        <p className="text-sm text-gray-600">
          Phone: <span className="font-medium">{order.customer?.phone}</span>
        </p>
      </div>

      {/* Order Items */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-800 mb-3">Order Items</h3>
        <table className="w-full text-sm">
          <thead className="text-gray-500 uppercase text-xs border-b">
            <tr>
              <th className="py-2 text-left">Product</th>
              <th className="py-2 text-left">Price</th>
              <th className="py-2 text-left">Qty</th>
              <th className="py-2 text-left">Subtotal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {order.items.map((item, index) => (
              <tr key={index}>
                <td className="py-3 font-medium text-gray-800">
                  {item.name}
                </td>
                <td className="py-3 text-gray-500">${item.price}</td>
                <td className="py-3 text-gray-500">{item.quantity}</td>
                <td className="py-3 font-medium text-gray-800">
                  ${(item.price * item.quantity).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="border-t mt-3 pt-3 flex justify-between">
          <span className="font-semibold text-gray-800">Total</span>
          <span className="font-bold text-blue-600 text-lg">
            ${order.totalAmount?.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Status Update */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-800 mb-3">Update Status</h3>
        <div className="flex gap-3 items-center">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
            Current: {order.status}
          </span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <Button onClick={handleStatusUpdate}>Update</Button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;