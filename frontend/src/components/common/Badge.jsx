const variants = {
  success: 'bg-green-100 text-green-600',
  danger: 'bg-red-100 text-red-600',
  warning: 'bg-yellow-100 text-yellow-600',
  info: 'bg-blue-100 text-blue-600',
  purple: 'bg-purple-100 text-purple-600',
  gray: 'bg-gray-100 text-gray-600',
};

const Badge = ({ label, variant = 'gray' }) => (
  <span className={`px-2 py-1 rounded-full text-xs font-medium ${variants[variant]}`}>
    {label}
  </span>
);

export default Badge;