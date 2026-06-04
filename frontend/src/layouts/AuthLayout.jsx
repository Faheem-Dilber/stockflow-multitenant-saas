const AuthLayout = ({ children }) => (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center">
    <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-blue-600">🏪 InventoryPro</h1>
        <p className="text-gray-500 text-sm mt-1">Multi-Tenant Inventory System</p>
      </div>
      {children}
    </div>
  </div>
);

export default AuthLayout;