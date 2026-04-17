import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, ShoppingBag, UserCheck, Package } from 'lucide-react';
import { useOrders } from '../../contexts/OrderContext';
import { useAuth } from '../../contexts/AuthContext';
import { mockProducts } from '../../data/mockData';

export const AdminOverview: React.FC = () => {
  const { getAllOrders, refreshTrigger } = useOrders();
  const { getAllUsers } = useAuth();
  const [realTimeStats, setRealTimeStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    pendingOrders: 0,
    monthlyRevenue: 0,
    monthlyOrders: 0
  });

  // Calculate real-time stats
  useEffect(() => {
    const allOrders = getAllOrders();
    const allUsers = getAllUsers();
    const customers = allUsers.filter(u => u.role === 'customer');
    
    // Filter out cancelled orders
    const activeOrders = allOrders.filter(o => 
      o.status !== 'cancelled' && o.TrangThai !== 'hủy'
    );
    
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthlyOrders = activeOrders.filter(o => new Date(o.createdAt) >= startOfMonth);
    
    setRealTimeStats({
      totalOrders: activeOrders.length,
      totalRevenue: activeOrders.reduce((sum, o) => sum + (o.total || o.TongTien || 0), 0),
      totalCustomers: customers.length,
      pendingOrders: activeOrders.filter(o => o.status === 'pending' || o.TrangThai === 'Chờ xử lý').length,
      monthlyRevenue: monthlyOrders.reduce((sum, o) => sum + (o.total || o.TongTien || 0), 0),
      monthlyOrders: monthlyOrders.length
    });
  }, [getAllOrders, getAllUsers, refreshTrigger]);
  
  const stats = [
    {
      title: 'Tổng sản phẩm',
      value: `${mockProducts.length}`,
      subtitle: `Tổng cộng: ${mockProducts.length} sản phẩm`,
      icon: Package,
      color: 'blue'
    },
    {
      title: 'Khách hàng đã đăng ký',
      value: `${realTimeStats.totalCustomers}`,
      subtitle: `Tổng cộng: ${realTimeStats.totalCustomers} khách hàng`,
      icon: UserCheck,
      color: 'purple'
    },
    {
      title: 'Tổng đơn hàng',
      value: `${realTimeStats.totalOrders}`,
      subtitle: `Chờ xử lý: ${realTimeStats.pendingOrders}`,
      icon: ShoppingBag,
      color: 'orange'
    },
    {
      title: 'Tổng doanh thu',
      value: `${(realTimeStats.totalRevenue / 1000000).toFixed(1)}M VNĐ`,
      subtitle: `Tháng này: ${(realTimeStats.monthlyRevenue / 1000000).toFixed(1)}M VNĐ`,
      icon: DollarSign,
      color: 'green'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {stat.subtitle}
                  </p>
                </div>
                <div className={`p-3 rounded-full ${
                  stat.color === 'green' ? 'bg-green-100' :
                  stat.color === 'blue' ? 'bg-blue-100' :
                  stat.color === 'purple' ? 'bg-purple-100' :
                  'bg-orange-100'
                }`}>
                  <IconComponent className={`h-6 w-6 ${
                    stat.color === 'green' ? 'text-green-600' :
                    stat.color === 'blue' ? 'text-blue-600' :
                    stat.color === 'purple' ? 'text-purple-600' :
                    'text-orange-600'
                  }`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Message */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
        <TrendingUp className="h-12 w-12 text-blue-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Dashboard Overview</h3>
        <p className="text-gray-600">
          Tất cả số liệu hiển thị là dữ liệu thực từ hệ thống. 
          Truy cập các mục quản lý để xem chi tiết đơn hàng, khách hàng và sản phẩm.
        </p>
      </div>
    </div>
  );
};