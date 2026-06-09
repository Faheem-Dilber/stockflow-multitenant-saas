import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-blue-600">404</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mt-4">
          Page Not Found
        </h2>
        <p className="text-gray-500 mt-2 mb-6">
          The page you are looking for does not exist.
        </p>
        <div className="flex gap-3 justify-center">
          <Button onClick={() => navigate('/dashboard')}>
            🏠 Go to Dashboard
          </Button>
          <Button variant="secondary" onClick={() => navigate(-1)}>
            ← Go Back
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;