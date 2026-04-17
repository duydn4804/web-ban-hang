import React, { useState } from 'react';
import { 
  Menu,
  X,
  ArrowLeft
} from 'lucide-react';
import { ProductManagement } from './ProductManagement';
import { OrderManagement } from './OrderManagement';
import { CustomerManagement } from './CustomerManagement';
import { AdminReports } from './AdminReports';
import { BrandManagement } from './BrandManagement';
import { SupplierManagement } from './SupplierManagement';
import { PaymentManagement } from './PaymentManagement';

type AdminView = 'products' | 'brands' | 'suppliers' | 'orders' | 'customers' | 'payments' | 'reports' | 'settings';

interface AdminDashboardProps {
  onBackToHome?: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBackToHome }) => {
  const [currentView, setCurrentView] = useState<AdminView>('products');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'products', label: 'Sản phẩm', emoji: '📱', color: 'pink' },
    { id: 'suppliers', label: 'Nhà cung cấp', emoji: '🏢', color: 'green' },
    { id: 'customers', label: 'Khách hàng', emoji: '👥', color: 'purple' },
    { id: 'orders', label: 'Đơn hàng', emoji: '🛒', color: 'orange' },
    { id: 'reports', label: 'Báo cáo', emoji: '📈', color: 'indigo' },
  ];

  const renderContent = () => {
    switch (currentView) {
      case 'products':
        return <ProductManagement />;
      case 'brands':
        return <BrandManagement />;
      case 'suppliers':
        return <SupplierManagement />;
      case 'orders':
        return <OrderManagement />;
      case 'customers':
        return <CustomerManagement />;
      case 'payments':
        return <PaymentManagement />;
      case 'reports':
        return <AdminReports />;
      case 'settings':
        return <div className="p-6"><h2 className="text-2xl font-bold">Cài đặt</h2></div>;
      default:
        return <ProductManagement />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 lg:translate-x-0 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between p-4 border-b border-purple-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-2xl">🏪</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-800">OOP Store</h1>
              <p className="text-xs text-gray-500">Quản trị hệ thống</p>
            </div>
          </div>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-lg lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-8">
          {menuItems.map(item => {
            const colorClasses = {
              purple: currentView === item.id ? 'bg-purple-50 text-purple-600 border-r-2 border-purple-600' : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600',
              pink: currentView === item.id ? 'bg-pink-50 text-pink-600 border-r-2 border-pink-600' : 'text-gray-600 hover:bg-pink-50 hover:text-pink-600',
              blue: currentView === item.id ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600',
              green: currentView === item.id ? 'bg-green-50 text-green-600 border-r-2 border-green-600' : 'text-gray-600 hover:bg-green-50 hover:text-green-600',
              orange: currentView === item.id ? 'bg-orange-50 text-orange-600 border-r-2 border-orange-600' : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600',
              indigo: currentView === item.id ? 'bg-indigo-50 text-indigo-600 border-r-2 border-indigo-600' : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600',
            };
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id as AdminView);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-6 py-3 text-left transition-colors ${colorClasses[item.color as keyof typeof colorClasses]}`}
              >
                <span className="text-xl">{item.emoji}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Top bar */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between px-4 py-4">
            <div className="flex items-center space-x-4">
              {/* Nút quay lại trang chủ */}
              {onBackToHome && (
                <button
                  onClick={onBackToHome}
                  className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Quay lại trang chủ"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span className="hidden sm:inline font-medium">Quay lại</span>
                </button>
              )}
              
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 hover:bg-gray-100 rounded-lg lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <h2 className="text-xl font-semibold text-gray-800 capitalize">
                {menuItems.find(item => item.id === currentView)?.label}
              </h2>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm font-medium text-gray-800">Admin User</div>
                <div className="text-xs text-gray-500">Quản trị viên</div>
              </div>
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">A</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};