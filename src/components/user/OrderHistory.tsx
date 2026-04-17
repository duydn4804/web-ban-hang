import React, { useState, useEffect } from 'react';
import { Package, Clock, MapPin, CreditCard, Eye, Truck, CheckCircle, XCircle, AlertCircle, Trash2, AlertTriangle, Star } from 'lucide-react';
// Migrated: remove mockOrderDetails, use real items from API response
import { Order, OrderDetail } from '../../types';
import { useReview } from '../../contexts/ReviewContext';
import { useAuth } from '../../contexts/AuthContext';
import { useOrders } from '../../contexts/OrderContext';
import { api } from '../../services/api';

export const OrderHistory: React.FC = () => {
  const { user } = useAuth();
  const { getUserOrders, updateOrder, deleteOrder, deleteAllOrders, refreshTrigger } = useOrders();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null);
  const [deleteAllModalOpen, setDeleteAllModalOpen] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [orderToCancel, setOrderToCancel] = useState<Order | null>(null);
  
  const { /* canUserReview */ } = useReview();
  const [reviewDrafts, setReviewDrafts] = useState<Record<string, { rating: number; content: string; submitted?: boolean }>>({});
  const [selectedProductToReview, setSelectedProductToReview] = useState<string | null>(null);
  const [reviewedProductIds, setReviewedProductIds] = useState<Set<string>>(new Set());
  // Map orderId -> Set<productId> để cache reviewed products cho từng đơn
  const [reviewedByOrder, setReviewedByOrder] = useState<Map<string, Set<string>>>(new Map());

  const setDraft = (productId: string, patch: Partial<{ rating: number; content: string; submitted?: boolean }>) => {
    setReviewDrafts(prev => ({
      ...prev,
      [productId]: { rating: prev[productId]?.rating || 5, content: prev[productId]?.content || '', ...patch }
    }));
  };

  const submitReview = async (productId: string) => {
    if (!user?.id || !selectedOrder) return;
    const draft = reviewDrafts[productId] || { rating: 5, content: '' };
    try {
      await api.addReview({ productId: String(productId), userId: String(user.id), rating: draft.rating, content: draft.content, orderId: String(selectedOrder.id || selectedOrder.MaDH) });
      setDraft(productId, { submitted: true });
      setSelectedProductToReview(null); // Reset selection after submit
      
      // Cập nhật cả reviewedProductIds và reviewedByOrder
      const newReviewed = new Set([...Array.from(reviewedProductIds), String(productId)]);
      setReviewedProductIds(newReviewed);
      
      const orderId = String(selectedOrder.id || selectedOrder.MaDH);
      setReviewedByOrder(prev => {
        const newMap = new Map(prev);
        newMap.set(orderId, newReviewed);
        return newMap;
      });
      
      alert('Đánh giá của bạn đã được gửi thành công!');
    } catch (e) {
      console.error('Failed to submit review:', e);
      alert((e as Error).message || 'Không thể gửi đánh giá. Vui lòng thử lại!');
    }
  };

  // Load orders for current user
  useEffect(() => {
      const loadOrders = async () => {
        if (user && user.id) {
          console.log('🔍 OrderHistory - Loading orders for user:', user.id, 'Type:', typeof user.id);
          const userOrders = await getUserOrders(user.id);
          console.log('📦 OrderHistory - Received orders:', userOrders.length, 'orders');
          setOrders(userOrders);
          
          // Load reviewed products cho tất cả đơn hoàn tất
          const reviewedMap = new Map<string, Set<string>>();
          for (const order of userOrders) {
            const status = (order.TrangThai || order.status || '').toLowerCase();
            if (status === 'hoàn tất' || status === 'delivered') {
              try {
                const ids = await api.getOrderReviewedProducts(String(order.id || order.MaDH), String(user.id));
                reviewedMap.set(String(order.id || order.MaDH), new Set(ids.map(String)));
              } catch (err) {
                console.warn('Không lấy được reviewed products cho đơn', order.id, err);
              }
            }
          }
          setReviewedByOrder(reviewedMap);
        } else {
          console.log('❌ OrderHistory - No user or user.id');
          setOrders([]);
        }
      };
      loadOrders();
  }, [user, getUserOrders, refreshTrigger]);

  // Khi mở chi tiết đơn, tải danh sách sản phẩm đã được đánh giá từ server
  useEffect(() => {
    const fetchReviewed = async () => {
      if (selectedOrder && user?.id) {
        try {
          const ids = await api.getOrderReviewedProducts(String(selectedOrder.id || selectedOrder.MaDH), String(user.id));
          setReviewedProductIds(new Set(ids.map(String)));
        } catch (err) {
          console.warn('Không lấy được danh sách đã đánh giá:', err);
          setReviewedProductIds(new Set());
        }
      } else {
        setReviewedProductIds(new Set());
      }
    };
    fetchReviewed();
  }, [selectedOrder, user]);

  // Cancel order handler
  const handleCancelOrder = (order: Order) => {
    setOrderToCancel(order);
    setCancelModalOpen(true);
  };

    const confirmCancelOrder = async () => {
    if (orderToCancel && user && user.id) {
      const orderId = orderToCancel.id || orderToCancel.MaDH || '';
        await updateOrder(user.id, orderId, { TrangThai: 'Hủy', status: 'cancelled' });
      
      // Refresh orders list
        const updatedOrders = await getUserOrders(user.id);
      setOrders(updatedOrders);
      
      if (selectedOrder?.id === orderToCancel.id) {
        setSelectedOrder({ ...orderToCancel, TrangThai: 'Hủy', status: 'cancelled' });
      }
    }
    setCancelModalOpen(false);
    setOrderToCancel(null);
  };

  // Get order details for a specific order
  // Map order.items (from API) to a lightweight OrderDetail-like structure for UI
  const getOrderDetails = (order: any): OrderDetail[] => {
    const items = order?.items || [];
    return items.map((item: any) => ({
      id: item.id || item.productId,
      orderId: order.id,
      productId: item.productId || item.id,
      quantity: item.quantity,
      unitPrice: item.price,
      totalPrice: item.total || (item.quantity * item.price),
      DonGia: item.price,
      SoLuong: item.quantity,
      ThanhTien: item.total || (item.quantity * item.price),
      MaSP: (item.productId || item.id)?.toString(),
      MaDH: order.MaDH || order.id,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
      product: {
        MaSP: (item.productId || item.id)?.toString(),
        TenSP: item.name,
        GiaNhap: item.price,
        GiaBan: item.price,
        SoLuongTon: 0,
        TrangThai: 'Còn hàng',
        MaDM: '',
        MaNCC: '',
        HinhAnh: item.image || '',
      } as any
    }));
  };

  // Delete single order
  const handleDeleteOrder = (orderId: string) => {
    setOrderToDelete(orderId);
    setDeleteModalOpen(true);
  };

  const confirmDeleteOrder = async () => {
    if (orderToDelete && user && user.id) {
      await deleteOrder(user.id, orderToDelete);
      // Refresh orders list
      const updatedOrders = await getUserOrders(user.id);
      setOrders(updatedOrders);
      if (selectedOrder?.id === orderToDelete) {
        setSelectedOrder(null);
      }
    }
    setDeleteModalOpen(false);
    setOrderToDelete(null);
  };

  // Delete all orders
  const handleDeleteAllOrders = () => {
    setDeleteAllModalOpen(true);
  };

  const confirmDeleteAllOrders = async () => {
    if (user && user.id) {
      await deleteAllOrders(user.id);
      setOrders([]);
      setSelectedOrder(null);
    }
    setDeleteAllModalOpen(false);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    const normalized = (status || '').toLowerCase();
    if (normalized === 'delivered' || normalized === 'hoàn tất' || normalized === 'hoàn thành') return 'text-green-600 bg-green-100';
    if (normalized === 'shipping' || normalized === 'đang giao') return 'text-blue-600 bg-blue-100';
    if (normalized === 'processing' || normalized === 'đã xác nhận') return 'text-yellow-600 bg-yellow-100';
    if (normalized === 'cancelled' || normalized === 'hủy' || normalized === 'đã hủy') return 'text-red-600 bg-red-100';
    if (normalized === 'pending' || normalized === 'chờ xử lý' || normalized === 'chờ xác nhận') return 'text-gray-600 bg-gray-100';
    return 'text-gray-600 bg-gray-100';
  };

  const getStatusIcon = (status: string) => {
    const normalized = (status || '').toLowerCase();
    if (normalized === 'delivered' || normalized === 'hoàn tất' || normalized === 'hoàn thành') return <CheckCircle className="h-4 w-4" />;
    if (normalized === 'shipping' || normalized === 'đang giao') return <Truck className="h-4 w-4" />;
    if (normalized === 'processing' || normalized === 'đã xác nhận') return <Clock className="h-4 w-4" />;
    if (normalized === 'cancelled' || normalized === 'hủy' || normalized === 'đã hủy') return <XCircle className="h-4 w-4" />;
    if (normalized === 'pending' || normalized === 'chờ xử lý' || normalized === 'chờ xác nhận') return <AlertCircle className="h-4 w-4" />;
    return <Clock className="h-4 w-4" />;
  };

  const getStatusText = (status: string) => {
    const normalized = (status || '').toLowerCase();
    if (normalized === 'delivered' || normalized === 'hoàn tất' || normalized === 'hoàn thành') return 'Hoàn tất';
    if (normalized === 'shipping' || normalized === 'đang giao') return 'Đang giao';
    if (normalized === 'processing' || normalized === 'đã xác nhận') return 'Đã xác nhận';
    if (normalized === 'cancelled' || normalized === 'hủy' || normalized === 'đã hủy') return 'Hủy';
    if (normalized === 'pending' || normalized === 'chờ xử lý' || normalized === 'chờ xác nhận') return 'Chờ xử lý';
    return status;
  };

  const canCancelOrder = (order: Order): boolean => {
    const status = (order.TrangThai || order.status || '').toLowerCase();
    return status === 'pending' || status === 'chờ xử lý' || status === 'chờ xác nhận';
  };

  // Kiểm tra xem đơn hàng có thể đánh giá không (phải hoàn tất + còn SP chưa đánh giá)
  const canReviewOrder = (order: Order): boolean => {
    // Chỉ cho đánh giá khi đơn hàng đã hoàn tất
    const status = (order.TrangThai || order.status || '').toLowerCase();
    if (status !== 'hoàn tất' && status !== 'delivered') {
      return false;
    }
    
    const orderId = String(order.id || order.MaDH);
    const orderDetails = getOrderDetails(order);
    
    // Lấy set reviewed products từ cache hoặc từ selectedOrder
    let reviewed: Set<string>;
    if (selectedOrder && (selectedOrder.id === order.id || selectedOrder.MaDH === order.MaDH)) {
      // Nếu đang mở chi tiết đơn này, dùng reviewedProductIds realtime
      reviewed = reviewedProductIds;
    } else {
      // Dùng cache từ reviewedByOrder
      reviewed = reviewedByOrder.get(orderId) || new Set();
    }
    
    // Kiểm tra xem còn sản phẩm nào chưa đánh giá không
    const hasUnreviewedProducts = orderDetails.some(detail => {
      const productId = String(detail.product?.MaSP || detail.productId);
      return !reviewed.has(productId) && !reviewDrafts[productId]?.submitted;
    });
    
    return hasUnreviewedProducts;
  };

  const getPaymentMethodText = (method: string) => {
    switch (method) {
      case 'cod': return 'Thanh toán khi nhận hàng';
      case 'transfer': return 'Chuyển khoản ngân hàng';
      case 'wallet': return 'Ví điện tử';
      case 'credit_card': return 'Thẻ tín dụng';
      default: return method;
    }
  };

  if (selectedOrder) {
  const orderDetails = getOrderDetails(selectedOrder);
    
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Chi tiết đơn hàng</h1>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => handleDeleteOrder(selectedOrder.id)}
              className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors flex items-center space-x-2"
            >
              <Trash2 className="h-4 w-4" />
              <span>Xóa đơn hàng</span>
            </button>
            <button
              onClick={() => setSelectedOrder(null)}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              ← Quay lại
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông tin đơn hàng</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Package className="h-5 w-5 text-gray-500 mr-3" />
                  <span className="text-gray-600">Mã đơn hàng:</span>
                  <span className="ml-2 font-medium">{selectedOrder.orderNumber}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-gray-500 mr-3" />
                  <span className="text-gray-600">Ngày đặt:</span>
                  <span className="ml-2">{formatDate(selectedOrder.createdAt)}</span>
                </div>
                <div className="flex items-center">
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedOrder.status)}`}>
                    {getStatusIcon(selectedOrder.status)}
                    <span className="ml-2">{getStatusText(selectedOrder.status)}</span>
                  </div>
                </div>
                {selectedOrder.trackingNumber && (
                  <div className="flex items-center">
                    <Truck className="h-5 w-5 text-gray-500 mr-3" />
                    <span className="text-gray-600">Mã vận đơn:</span>
                    <span className="ml-2 font-medium text-blue-600">{selectedOrder.trackingNumber}</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông tin thanh toán</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <CreditCard className="h-5 w-5 text-gray-500 mr-3" />
                  <span className="text-gray-600">Phương thức:</span>
                  <span className="ml-2">{getPaymentMethodText(selectedOrder.paymentMethod)}</span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-600 ml-8">Tổng tiền:</span>
                  <span className="ml-2 font-bold text-lg text-red-600">{formatPrice(selectedOrder.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center mb-4">
            <MapPin className="h-5 w-5 text-gray-500 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">Địa chỉ giao hàng</h3>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-medium text-gray-900">{selectedOrder.shippingAddress.name}</p>
            <p className="text-gray-600">{selectedOrder.shippingAddress.phone}</p>
            <p className="text-gray-600">
              {selectedOrder.shippingAddress.address}, {selectedOrder.shippingAddress.ward}, {selectedOrder.shippingAddress.district}, {selectedOrder.shippingAddress.city}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sản phẩm đã đặt</h3>
          <div className="space-y-4">
            {orderDetails.map((detail) => (
              <div key={detail.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <img
                  src={detail.product?.HinhAnh ? detail.product.HinhAnh.split(';')[0] : '/placeholder.jpg'}
                  alt={detail.product?.TenSP || 'Product'}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{detail.product?.TenSP}</h4>
                  {(detail.selectedColor || detail.selectedStorage) && (
                    <p className="text-xs text-gray-600 mt-0.5">
                      {detail.selectedColor && <span>Màu: {detail.selectedColor}</span>}
                      {detail.selectedColor && detail.selectedStorage && <span> • </span>}
                      {detail.selectedStorage && <span>{detail.selectedStorage}</span>}
                    </p>
                  )}
                  <p className="text-gray-600">Số lượng: {detail.quantity}</p>
                  
                  {canReviewOrder(selectedOrder) && (
                    <div className="mt-3">
                      {reviewedProductIds.has(String(detail.product?.MaSP)) || reviewDrafts[String(detail.product?.MaSP)]?.submitted ? (
                        <div className="text-green-600 text-sm flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4" />
                          <span>Đã gửi đánh giá</span>
                        </div>
                      ) : selectedProductToReview === String(detail.product?.MaSP) ? (
                        <div className="space-y-2">
                          <div className="flex items-center space-x-1">
                            {[1,2,3,4,5].map(star => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setDraft(String(detail.product?.MaSP), { rating: star })}
                                className={`text-xl ${ (reviewDrafts[String(detail.product?.MaSP)]?.rating || 5) >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                              >★</button>
                            ))}
                          </div>
                          <textarea
                            placeholder="Nhập nội dung đánh giá..."
                            value={reviewDrafts[String(detail.product?.MaSP)]?.content || ''}
                            onChange={e => setDraft(String(detail.product?.MaSP), { content: e.target.value })}
                            className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            rows={3}
                          />
                          <div className="flex space-x-2">
                            <button
                              onClick={() => submitReview(String(detail.product?.MaSP))}
                              className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                            >Gửi đánh giá</button>
                            <button
                              onClick={() => setSelectedProductToReview(null)}
                              className="px-3 py-1.5 bg-gray-300 text-gray-700 text-sm rounded hover:bg-gray-400"
                            >Hủy</button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setSelectedProductToReview(String(detail.product?.MaSP))}
                          className="px-3 py-1.5 bg-green-600 text-white text-sm rounded hover:bg-green-700 flex items-center space-x-1"
                        >
                          <Star className="h-4 w-4" />
                          <span>Đánh giá sản phẩm này</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{formatPrice(detail.unitPrice)}</p>
                  <p className="text-sm text-gray-500">x{detail.quantity}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-red-600">{formatPrice(detail.totalPrice)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Tạm tính:</span>
                <span>{formatPrice(selectedOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Phí vận chuyển:</span>
                <span>{formatPrice(selectedOrder.shippingFee || 0)}</span>
              </div>
              {selectedOrder.discount && selectedOrder.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Giảm giá:</span>
                  <span>-{formatPrice(selectedOrder.discount || 0)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t">
                <span>Tổng cộng:</span>
                <span className="text-red-600">{formatPrice(selectedOrder.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Lịch sử mua hàng</h1>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-500">
            Tổng cộng {orders.length} đơn hàng
          </div>
          {orders.length > 0 && (
            <button
              onClick={handleDeleteAllOrders}
              className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors flex items-center space-x-2"
            >
              <Trash2 className="h-4 w-4" />
              <span>Xóa tất cả</span>
            </button>
          )}
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Chưa có đơn hàng nào</h3>
          <p className="text-gray-500">Bạn chưa có đơn hàng nào. Hãy bắt đầu mua sắm ngay!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const orderDetails = getOrderDetails(order);
            const productCount = orderDetails.reduce((sum, detail) => sum + detail.quantity, 0);
            
            return (
              <div key={order.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="flex items-center">
                        <Package className="h-5 w-5 text-gray-500 mr-2" />
                        <span className="font-medium text-gray-900">{order.orderNumber}</span>
                      </div>
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span className="ml-2">{getStatusText(order.status)}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        {formatDate(order.createdAt)}
                      </div>
                      <div className="flex items-center">
                        <Package className="h-4 w-4 mr-2" />
                        {productCount} sản phẩm
                      </div>
                      <div className="flex items-center">
                        <CreditCard className="h-4 w-4 mr-2" />
                        {getPaymentMethodText(order.paymentMethod)}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        {order.shippingAddress.city}
                      </div>
                    </div>

                    {order.trackingNumber && (
                      <div className="mt-2 text-sm">
                        <span className="text-gray-600">Mã vận đơn: </span>
                        <span className="text-blue-600 font-medium">{order.trackingNumber}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col items-end space-y-2">
                    <div className="text-right">
                      <div className="text-lg font-bold text-red-600">{formatPrice(order.total)}</div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-2">
                      {/* Cancel Button - only for pending orders */}
                      {canCancelOrder(order) && (
                        <button
                          onClick={() => handleCancelOrder(order)}
                          className="inline-flex items-center px-3 py-2 bg-yellow-100 text-yellow-700 text-sm font-medium rounded-lg hover:bg-yellow-200 transition-colors"
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          <span>Hủy đơn</span>
                        </button>
                      )}
                      
                      {/* Review Button - only for delivered orders */}
                      {canReviewOrder(order) && (
                        <button
                          onClick={() => {
                            setSelectedOrder(order);
                            // Scroll to review section after opening
                            setTimeout(() => {
                              const reviewSection = document.querySelector('#review-section');
                              reviewSection?.scrollIntoView({ behavior: 'smooth' });
                            }, 100);
                          }}
                          className="inline-flex items-center px-3 py-2 bg-green-100 text-green-700 text-sm font-medium rounded-lg hover:bg-green-200 transition-colors"
                        >
                          <Star className="h-4 w-4 mr-1" />
                          <span>Đánh giá</span>
                        </button>
                      )}
                      
                      <button
                        onClick={() => handleDeleteOrder(order.id)}
                        className="inline-flex items-center px-3 py-2 bg-red-100 text-red-700 text-sm font-medium rounded-lg hover:bg-red-200 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                </div>

                {/* Quick preview of products */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-3 overflow-x-auto pb-2">
                    {orderDetails.slice(0, 3).map((detail) => (
                      <div key={detail.id} className="flex items-center space-x-2 bg-gray-50 rounded-lg p-2 min-w-max">
                        <img
                          src={detail.product?.HinhAnh ? detail.product.HinhAnh.split(';')[0] : '/placeholder.jpg'}
                          alt={detail.product?.TenSP || 'Product'}
                          className="w-10 h-10 object-cover rounded"
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-900 truncate max-w-32">
                            {detail.product?.TenSP}
                          </p>
                          {(detail.selectedColor || detail.selectedStorage) && (
                            <p className="text-xs text-gray-600">
                              {detail.selectedColor && <span>{detail.selectedColor}</span>}
                              {detail.selectedColor && detail.selectedStorage && <span> • </span>}
                              {detail.selectedStorage && <span>{detail.selectedStorage}</span>}
                            </p>
                          )}
                          <p className="text-xs text-gray-500">x{detail.quantity}</p>
                        </div>
                      </div>
                    ))}
                    {orderDetails.length > 3 && (
                      <div className="text-sm text-gray-500 px-2">
                        +{orderDetails.length - 3} sản phẩm khác
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Single Order Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center mb-4">
              <AlertTriangle className="h-6 w-6 text-red-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Xác nhận xóa đơn hàng</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Bạn có chắc chắn muốn xóa đơn hàng này? Hành động này không thể hoàn tác.
            </p>
            <div className="flex items-center justify-end space-x-3">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={confirmDeleteOrder}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Xóa đơn hàng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete All Orders Modal */}
      {deleteAllModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center mb-4">
              <AlertTriangle className="h-6 w-6 text-red-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Xóa tất cả lịch sử</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Bạn có chắc chắn muốn xóa tất cả lịch sử mua hàng? Hành động này không thể hoàn tác.
            </p>
            <div className="flex items-center justify-end space-x-3">
              <button
                onClick={() => setDeleteAllModalOpen(false)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={confirmDeleteAllOrders}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Xóa tất cả
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Order Modal */}
      {cancelModalOpen && orderToCancel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center mb-4">
              <AlertTriangle className="h-6 w-6 text-yellow-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Xác nhận hủy đơn hàng</h3>
            </div>
            <p className="text-gray-600 mb-2">
              Bạn có chắc chắn muốn hủy đơn hàng <span className="font-medium">{orderToCancel.orderNumber}</span>?
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Đơn hàng sẽ chuyển sang trạng thái "Hủy" và không thể khôi phục.
            </p>
            <div className="flex items-center justify-end space-x-3">
              <button
                onClick={() => {
                  setCancelModalOpen(false);
                  setOrderToCancel(null);
                }}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Không
              </button>
              <button
                onClick={confirmCancelOrder}
                className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                Hủy đơn hàng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
