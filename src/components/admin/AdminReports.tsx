import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, Users, Package, Download } from 'lucide-react';
import { useOrders } from '../../contexts/OrderContext';
import { useAuth } from '../../contexts/AuthContext';

export const AdminReports: React.FC = () => {
  const { getAllOrders, refreshTrigger } = useOrders();
  const { getAllUsers } = useAuth();
  
  const [reportData, setReportData] = useState({
    revenue: {
      today: 0,
      thisWeek: 0,
      thisMonth: 0,
      lastMonth: 0,
      total: 0
    },
    orders: {
      today: 0,
      thisWeek: 0,
      thisMonth: 0,
      lastMonth: 0,
      total: 0
    },
    customers: {
      new: 0,
      returning: 0,
      total: 0,
      vipName: 'N/A',
      vipSpent: 0
    },
    products: {
      lowStock: 0,
      outOfStock: 0,
      total: 0,
      bestseller: 'N/A',
      bestsellerSold: 0
    }
  });

  // Calculate real-time reports
  useEffect(() => {
    const loadReports = async () => {
      const allOrders = await getAllOrders();
      const allUsers = getAllUsers();
      const customers = allUsers.filter(u => u.role === 'customer');
    
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
    
    // Filter orders (exclude cancelled)
    const completedOrders = allOrders.filter(o => {
      const status = (o.status || '').toLowerCase();
      const trangThai = (o.TrangThai || '').toLowerCase();
      return status !== 'cancelled' && trangThai !== 'hủy' && trangThai !== 'đã hủy';
    });
    
    const todayOrders = completedOrders.filter(o => new Date(o.createdAt) >= startOfToday);
    const weekOrders = completedOrders.filter(o => new Date(o.createdAt) >= startOfWeek);
    const monthOrders = completedOrders.filter(o => new Date(o.createdAt) >= startOfMonth);
    const lastMonthOrders = completedOrders.filter(o => {
      const date = new Date(o.createdAt);
      return date >= startOfLastMonth && date <= endOfLastMonth;
    });
    
    // Count new customers this month
    const newCustomers = customers.filter(c => new Date(c.createdAt) >= startOfMonth).length;
    
    // Count returning customers (customers with more than 1 completed order this month)
    const returningCustomers = customers.filter(c => {
      const userMonthOrders = monthOrders.filter(o => o.MaND === c.id || o.userId === c.id);
      return userMonthOrders.length > 1;
    }).length;
    
    // Calculate bestselling products from all orders
    const productSales = new Map<string, { name: string; quantity: number }>();
    
    completedOrders.forEach(order => {
      if (order.items && Array.isArray(order.items)) {
        order.items.forEach((item: any) => {
          const productId = item.id || item.productId;
          const productName = item.name || item.productName;
          const quantity = item.quantity || 0;
          
          if (productId && productName) {
            const existing = productSales.get(productId);
            if (existing) {
              existing.quantity += quantity;
            } else {
              productSales.set(productId, { name: productName, quantity });
            }
          }
        });
      }
    });
    
    // Get top 1 bestseller only
    const bestsellers = Array.from(productSales.values())
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 1);
    
    const bestsellerText = bestsellers.length > 0
      ? bestsellers[0].name
      : 'Chưa có dữ liệu';
    
    const bestsellerSold = bestsellers.length > 0 ? bestsellers[0].quantity : 0;
    
    // Calculate VIP customer (highest spender)
    const customerSpending = new Map<string, { name: string; spent: number }>();
    
    completedOrders.forEach(order => {
      const customerId = order.MaND || order.userId;
      // Get customer name from shippingAddress or find in users list
      let customerName = 'Unknown';
      if (order.shippingAddress && order.shippingAddress.name) {
        customerName = order.shippingAddress.name;
      } else {
        const customer = customers.find(c => c.id === customerId);
        if (customer) {
          customerName = customer.HoTen || customer.fullName;
        }
      }
      const orderTotal = order.total || 0;
      
      if (customerId) {
        const existing = customerSpending.get(customerId.toString());
        if (existing) {
          existing.spent += orderTotal;
        } else {
          customerSpending.set(customerId.toString(), { name: customerName, spent: orderTotal });
        }
      }
    });
    
    const topCustomers = Array.from(customerSpending.values())
      .sort((a, b) => b.spent - a.spent);
    
    const vipCustomer = topCustomers.length > 0 ? topCustomers[0] : null;
    
    setReportData({
      revenue: {
        today: todayOrders.reduce((sum, o) => sum + (o.total || o.TongTien || 0), 0),
        thisWeek: weekOrders.reduce((sum, o) => sum + (o.total || o.TongTien || 0), 0),
        thisMonth: monthOrders.reduce((sum, o) => sum + (o.total || o.TongTien || 0), 0),
        lastMonth: lastMonthOrders.reduce((sum, o) => sum + (o.total || o.TongTien || 0), 0),
        total: completedOrders.reduce((sum, o) => sum + (o.total || o.TongTien || 0), 0)
      },
      orders: {
        today: todayOrders.length,
        thisWeek: weekOrders.length,
        thisMonth: monthOrders.length,
        lastMonth: lastMonthOrders.length,
        total: completedOrders.length
      },
      customers: {
        new: newCustomers,
        returning: returningCustomers,
        total: customers.length,
        vipName: vipCustomer ? vipCustomer.name : 'Chưa có dữ liệu',
        vipSpent: vipCustomer ? vipCustomer.spent : 0
      },
      products: {
        lowStock: 0, // TODO: Lấy từ API products
        outOfStock: 0, // TODO: Lấy từ API products
        total: 0, // TODO: Lấy từ API products
        bestseller: bestsellerText,
        bestsellerSold: bestsellerSold
      }
    });
    };
    loadReports();
  }, [getAllOrders, getAllUsers, refreshTrigger]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const handleExportReport = () => {
    // Prepare CSV data - export all data as overview
    const BOM = '\uFEFF'; // UTF-8 BOM for Excel compatibility
    const currentDate = new Date().toLocaleDateString('vi-VN');
    
    // Revenue report
    let csvContent = `Báo cáo Tổng quan - ${currentDate}\n\n`;
    csvContent += '=== DOANH THU ===\n';
    csvContent += 'Chỉ tiêu,Giá trị,So với tháng trước\n';
    csvContent += `Doanh thu tháng này,${reportData.revenue.thisMonth.toLocaleString('vi-VN')} đ,${revenueGrowth.value}%\n`;
    csvContent += `Doanh thu tháng trước,${reportData.revenue.lastMonth.toLocaleString('vi-VN')} đ,\n`;
    csvContent += `Tổng doanh thu,${reportData.revenue.total.toLocaleString('vi-VN')} đ,\n`;
    csvContent += `\nSố đơn hàng tháng này,${reportData.orders.thisMonth},${orderGrowth.value}%\n`;
    csvContent += `Số đơn hàng tháng trước,${reportData.orders.lastMonth},\n`;
    csvContent += `Tổng đơn hàng,${reportData.orders.total},\n`;
    
    // Customer report
    csvContent += '\n=== KHÁCH HÀNG ===\n';
    csvContent += 'Loại khách hàng,Số lượng\n';
    csvContent += `Khách hàng mới,${reportData.customers.new}\n`;
    csvContent += `Khách hàng quay lại,${reportData.customers.returning}\n`;
    csvContent += `Tổng khách hàng,${reportData.customers.total}\n`;
    if (reportData.customers.vipName) {
      csvContent += `\nKhách hàng VIP,${reportData.customers.vipName}\n`;
      csvContent += `Tổng chi tiêu,${reportData.customers.vipSpent?.toLocaleString('vi-VN')} đ\n`;
    }
    
    // Product report
    csvContent += '\n=== SẢN PHẨM ===\n';
    csvContent += 'Chỉ tiêu,Giá trị\n';
    csvContent += `Tổng sản phẩm,${reportData.products.total}\n`;
    csvContent += `Sắp hết hàng,${reportData.products.lowStock}\n`;
    csvContent += `Hết hàng,${reportData.products.outOfStock}\n`;
    if (reportData.products.bestseller) {
      csvContent += `\nSản phẩm bán chạy nhất,${reportData.products.bestseller}\n`;
      csvContent += `Số lượng đã bán,${reportData.products.bestsellerSold}\n`;
    }
    
    // Create blob and download
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `bao-cao-tong-quan-${new Date().getTime()}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const calculateGrowth = (current: number, previous: number) => {
    // Handle edge cases
    if (previous === 0 && current === 0) {
      return { value: '0.0', isPositive: true };
    }
    if (previous === 0 && current > 0) {
      return { value: '100.0', isPositive: true }; // New data, show 100% increase
    }
    if (previous === 0 && current < 0) {
      return { value: '-100.0', isPositive: false };
    }
    
    const growth = ((current - previous) / previous * 100).toFixed(1);
    return { value: growth, isPositive: parseFloat(growth) >= 0 };
  };

  const revenueGrowth = calculateGrowth(reportData.revenue.thisMonth, reportData.revenue.lastMonth);
  const orderGrowth = calculateGrowth(reportData.orders.thisMonth, reportData.orders.lastMonth);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Báo cáo & Thống kê</h2>
          <p className="text-gray-600">Phân tích doanh thu và hiệu suất kinh doanh</p>
        </div>
        <button 
          onClick={handleExportReport}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Download className="h-4 w-4" />
          <span>Xuất báo cáo</span>
        </button>
      </div>

      {/* Revenue Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Doanh thu hôm nay</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatPrice(reportData.revenue.today)}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Doanh thu tuần này</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatPrice(reportData.revenue.thisWeek)}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <DollarSign className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Doanh thu tháng này</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatPrice(reportData.revenue.thisMonth)}
              </p>
              <p className={`text-sm mt-1 ${revenueGrowth.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {revenueGrowth.isPositive ? '+' : ''}{revenueGrowth.value}% so với tháng trước
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Đơn hàng tháng này</p>
              <p className="text-2xl font-bold text-gray-900">{reportData.orders.thisMonth}</p>
              <p className={`text-sm mt-1 ${orderGrowth.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {orderGrowth.isPositive ? '+' : ''}{orderGrowth.value}% so với tháng trước
              </p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <Package className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Customer Analytics */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Phân tích khách hàng</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-full">
                  <Users className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Khách hàng mới</p>
                  <p className="text-sm text-gray-600">Tháng này</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-green-600">{reportData.customers.new}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-full">
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Khách hàng quay lại</p>
                  <p className="text-sm text-gray-600">Mua lại trong tháng</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-blue-600">{reportData.customers.returning}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-full">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Tổng khách hàng</p>
                  <p className="text-sm text-gray-600">Tất cả thời gian</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-purple-600">{reportData.customers.total}</span>
            </div>

            <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-200">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-yellow-100 rounded-full">
                  <Users className="h-5 w-5 text-yellow-600" />
                </div>
                <div className="flex items-center space-x-2">
                  <p className="font-medium text-gray-800">Khách hàng VIP</p>
                  <span className="px-2 py-0.5 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full">⭐ VIP</span>
                </div>
              </div>
              <p className="text-lg font-bold text-yellow-700">{reportData.customers.vipName}</p>
              <p className="text-sm text-gray-600">
                Chi tiêu: {formatPrice(reportData.customers.vipSpent)}
              </p>
            </div>
          </div>
        </div>

        {/* Product Analytics */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Phân tích sản phẩm</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-yellow-100 rounded-full">
                  <Package className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Sản phẩm sắp hết</p>
                  <p className="text-sm text-gray-600">Còn dưới 10 sản phẩm</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-yellow-600">{reportData.products.lowStock}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-red-100 rounded-full">
                  <Package className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Hết hàng</p>
                  <p className="text-sm text-gray-600">Cần nhập thêm</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-red-600">{reportData.products.outOfStock}</span>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-green-100 rounded-full">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
                <p className="font-medium text-gray-800">Sản phẩm bán chạy nhất</p>
              </div>
              <p className="text-lg font-bold text-green-600">{reportData.products.bestseller}</p>
              <p className="text-sm text-gray-600">
                {reportData.products.bestsellerSold > 0 
                  ? `${reportData.products.bestsellerSold} sản phẩm đã bán trong tháng` 
                  : 'Chưa có dữ liệu bán hàng'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};