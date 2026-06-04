import { useEffect, useState } from 'react';
import api from '../../services/api';
import Spinner from '../../components/common/Spinner';

const moduleColors = {
  product: 'bg-blue-100 text-blue-600',
  customer: 'bg-green-100 text-green-600',
  order: 'bg-yellow-100 text-yellow-600',
  auth: 'bg-purple-100 text-purple-600',
};

const ActivityLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  useEffect(() => {
    const fetchLogs = async () => {
      setLoading(true);
      const response = await api.get('/activity', {
        params: { page, limit: 15 },
      });
      setLogs(response.data.logs);
      setPagination(response.data.pagination);
      setLoading(false);
    };
    fetchLogs();
  }, [page]);

  if (loading) return <Spinner />;

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <h2 className="text-xl font-bold text-gray-800">Activity Logs</h2>

      {/* Logs */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {logs.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            No activity logs yet
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {logs.map((log) => (
              <div
                key={log._id}
                className="flex items-center justify-between px-6 py-4 hover:bg-gray-50"
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${moduleColors[log.module]}`}
                  >
                    {log.module}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {log.action}
                    </p>
                    <p className="text-xs text-gray-500">{log.details}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap">
                  {new Date(log.createdAt).toLocaleDateString()} —{' '}
                  {new Date(log.createdAt).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.pages > 1 && (
        <div className="flex justify-center gap-2">
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(
            (p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`px-3 py-1 rounded text-sm ${
                  page === p
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {p}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default ActivityLogs;