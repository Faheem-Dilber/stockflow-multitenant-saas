import { useMemo } from 'react';
import useDashboard from '../../hooks/useDashboard';
import Spinner from '../../components/common/Spinner';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white rounded-xl shadow-sm p-6 flex items-center gap-4 border border-gray-100">
    <div className={`text-4xl p-3 rounded-full ${color}`}>{icon}</div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
    </div>
  </div>
);

const Dashboard = () => {
  // Integrated Custom Hook
  const { stats, loading } = useDashboard();

  // Memoize chart data to avoid fresh array references on every render
  const chartData = useMemo(() => [
    { name: 'Products', value: stats?.totalProducts || 0 },
    { name: 'Customers', value: stats?.totalCustomers || 0 },
    { name: 'Orders', value: stats?.totalOrders || 0 },
  ], [stats]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-1">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Products"
          value={stats?.totalProducts || 0}
          icon="📦"
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Total Customers"
          value={stats?.totalCustomers || 0}
          icon="👥"
          color="bg-green-50 text-green-600"
        />
        <StatCard
          title="Total Orders"
          value={stats?.totalOrders || 0}
          icon="🛒"
          color="bg-yellow-50 text-yellow-600"
        />
        <StatCard
          title="Total Revenue"
          // Safe evaluation fallback preventing runtime crashes
          value={`$${(stats?.totalRevenue ?? 0).toFixed(2)}`}
          icon="💰"
          color="bg-purple-50 text-purple-600"
        />
      </div>

      {/* Chart + Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Overview</h2>
          <div className="w-full h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Low Stock */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 flex flex-col">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            ⚠️ Low Stock Products
          </h2>
          {(!stats?.lowStockProducts || stats.lowStockProducts.length === 0) ? (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-gray-400 text-sm">No low stock products!</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2 max-h-[250px] overflow-y-auto pr-1">
              {stats.lowStockProducts.map((product) => (
                <div
                  key={product._id}
                  className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-100"
                >
                  <span className="text-sm font-medium text-gray-800">
                    {product.name}
                  </span>
                  <span className="text-sm text-red-600 font-bold bg-white px-2 py-0.5 rounded-full shadow-sm">
                    {product.quantity} left
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          📋 Recent Activity
        </h2>
        {(!stats?.recentActivity || stats.recentActivity.length === 0) ? (
          <p className="text-gray-400 text-sm py-4 text-center">No recent activity!</p>
        ) : (
          <div className="flex flex-col">
            {stats.recentActivity.map((log) => (
              <div
                key={log._id}
                className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50/50 px-2 rounded-lg transition-colors"
              >
                <div>
                  <p className="text-sm font-semibold text-gray-800">{log.action}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{log.details}</p>
                </div>
                <span className="text-xs font-medium text-gray-400">
                  {new Date(log.createdAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;