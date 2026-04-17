import React, { useState, useEffect } from 'react';
import { X, CreditCard, Truck, MapPin, Phone, User, Mail, ArrowRight, Loader2, Plus, Check } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { usePayment } from '../../contexts/PaymentContext';
import { useShipping } from '../../contexts/ShippingContext';
import { useAuth } from '../../contexts/AuthContext';
import { useOrders } from '../../contexts/OrderContext';
import { ShippingRate, Order } from '../../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { items, getTotalPrice, clearCart } = useCart();
  const { getActivePaymentMethods, initiatePayment, isProcessing } = usePayment();
  const { } = useShipping(); // Không sử dụng shipping API
  const { user } = useAuth();
  const { addOrder } = useOrders();

  // Form states
  const [step, setStep] = useState<'payment' | 'shipping' | 'review'>('payment');
  const [useExistingAddress, setUseExistingAddress] = useState(true);
  
  const [shippingAddress, setShippingAddress] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    district: '',
    ward: '',
    loaiDiaChi: 'Nhà riêng' as 'Nhà riêng' | 'Văn phòng' | 'Khác'
  });

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('cod');
  const [selectedShippingService, setSelectedShippingService] = useState('');
  const [shippingRates, setShippingRates] = useState<ShippingRate[]>([]);
  const [loadingRates, setLoadingRates] = useState(false);
  const [notes, setNotes] = useState('');

  // Không cần location data cho form tự nhập

  const paymentMethods = getActivePaymentMethods();

  // Update form when user changes
  useEffect(() => {
    if (user && isOpen) {
      setShippingAddress(prev => ({
        ...prev,
        name: user.name || '',
        phone: user.phone || '',
        email: user.email || ''
      }));
    }
  }, [user, isOpen]);

  // Load default address from user object (DB) if available
  useEffect(() => {
    if (user && isOpen) {
      if (user.address && user.address.trim()) {
        setShippingAddress(prev => ({
          ...prev,
          address: user.address || prev.address,
          // city/district/ward không có trong DB hiện tại
          city: prev.city,
          district: prev.district,
          ward: prev.ward,
          name: user.name || prev.name,
          phone: user.phone || prev.phone,
          email: user.email || prev.email
        }));
        setUseExistingAddress(true);
      } else {
        setUseExistingAddress(false);
      }
    }
  }, [user, isOpen]);

  // Calculate shipping rates when address is complete
  useEffect(() => {
    if (shippingAddress.address && shippingAddress.city && items.length > 0) {
      setLoadingRates(true);
      
      // Mock shipping rates - không cần API thật
      const mockRates: ShippingRate[] = [
        { serviceId: 'ghn-standard', serviceName: 'Giao hàng nhanh - Tiêu chuẩn', fee: 25000, deliveryTime: '2-3 ngày', provider: 'GHN' },
        { serviceId: 'ghtk-standard', serviceName: 'Giao hàng tiết kiệm - Tiêu chuẩn', fee: 22000, deliveryTime: '3-4 ngày', provider: 'GHTK' },
        { serviceId: 'viettel-standard', serviceName: 'Viettel Post - Tiêu chuẩn', fee: 20000, deliveryTime: '3-5 ngày', provider: 'Viettel Post' }
      ];
      
      setTimeout(() => {
        setShippingRates(mockRates);
        if (mockRates.length > 0 && !selectedShippingService) {
          setSelectedShippingService(mockRates[0].serviceId);
        }
        setLoadingRates(false);
      }, 500);
    }
  }, [shippingAddress.address, shippingAddress.city, items, selectedShippingService]);

  if (!isOpen) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const subtotal = getTotalPrice();
  const selectedShippingRate = shippingRates.find(rate => rate.serviceId === selectedShippingService);
  // Phí vận chuyển: nếu có rate được chọn thì dùng, không thì dùng phí mặc định 25,000đ
  const shippingFee = selectedShippingRate?.fee || 25000;
  const total = subtotal + shippingFee;

  const handleAddressChange = (field: string, value: string) => {
    setShippingAddress(prev => ({ ...prev, [field]: value }));
  };

  const canProceedToPayment = () => {
    // Nếu dùng địa chỉ hiện tại và user có address
    if (useExistingAddress && user && user.address && user.name && user.phone) {
      return true;
    }
    // Nếu nhập địa chỉ mới, cần đầy đủ thông tin trong form
    if (!useExistingAddress) {
      return !!(
        shippingAddress.name &&
        shippingAddress.phone &&
        shippingAddress.address
      );
    }
    return false;
  };

  const handleCheckout = async () => {
    if (!canProceedToPayment()) return;
    if (!user || !user.id) {
      alert('Bạn cần đăng nhập để đặt hàng');
      return;
    }

    try {
      const orderId = `ORD_${Date.now()}`;
      const now = new Date().toISOString();

      // Map payment method IDs to internal Order.paymentMethod union
      const mapPaymentMethod = (method: string): Order['paymentMethod'] => {
        switch (method) {
          case 'cod': return 'cod';
          case 'momo': return 'wallet';
          case 'paypal': return 'credit_card';
          case 'bank_transfer': return 'transfer';
          case 'vnpay': return 'transfer';
          default: return 'transfer';
        }
      };

      // Legacy DonHang PhuongThucThanhToan mapping for compatibility
      const legacyPaymentText = (method: string): 'COD' | 'Chuyển khoản' | 'Ví điện tử' => {
        if (method === 'cod') return 'COD';
        if (method === 'bank_transfer' || method === 'vnpay') return 'Chuyển khoản';
        return 'Ví điện tử'; // momo, paypal
      };

      const paymentRequest = {
        orderId,
        amount: total,
        method: selectedPaymentMethod as any,
        returnUrl: `${window.location.origin}/payment/success`,
        cancelUrl: `${window.location.origin}/payment/cancel`,
        description: `Thanh toán đơn hàng ${orderId}`,
        customerInfo: {
          name: shippingAddress.name,
          email: shippingAddress.email || user.email || '',
          phone: shippingAddress.phone
        }
      };

      const response = await initiatePayment(paymentRequest);

      if (response.success) {
        // Build Order object conforming to Order type
        const paymentMethodMapped = mapPaymentMethod(selectedPaymentMethod);
        const paymentStatus: Order['paymentStatus'] = (selectedPaymentMethod === 'cod' || selectedPaymentMethod === 'bank_transfer') ? 'pending' : 'paid';

        // Map cart items to orderDetails (basic info)
        const orderDetails = items.map((item, index) => {
          const product: any = item.product; // product shape may vary
          const productId = product.MaSP || product.id || `PROD_${index}`;
          // Use finalPrice from cart if available (accounts for storage options)
          const unitPrice = item.finalPrice || product.GiaBan || product.price || 0;
          return {
            id: `${orderId}_${productId}`,
            orderId,
            MaDH: orderId,
            MaSP: product.MaSP || productId,
            productId,
            quantity: item.quantity,
            SoLuong: item.quantity,
            DonGia: unitPrice,
            unitPrice,
            price: unitPrice, // Add for OrderContext mapping
            totalPrice: unitPrice * item.quantity,
            ThanhTien: unitPrice * item.quantity,
            selectedColor: item.selectedColor,
            selectedStorage: item.selectedStorage,
            createdAt: now,
            updatedAt: now,
            sanPham: product
          };
        });

        const order: Order = {
          id: orderId,
            orderNumber: orderId,
            MaDH: orderId,
            MaND: user.id,
            userId: user.id,
            NgayDat: now,
            TongTien: total,
            TrangThai: 'Chờ xử lý',
            PhuongThucThanhToan: legacyPaymentText(selectedPaymentMethod),
            DiaChiGiaoHang: `${shippingAddress.address}, ${shippingAddress.ward}, ${shippingAddress.district}, ${shippingAddress.city}`,
            GhiChu: notes || undefined,
            total,
            subtotal,
            shippingFee,
            discount: 0,
            tax: 0,
            status: 'pending',
            paymentStatus,
            paymentMethod: paymentMethodMapped,
            shippingAddress: {
              name: shippingAddress.name,
              phone: shippingAddress.phone,
              address: shippingAddress.address,
              city: shippingAddress.city,
              district: shippingAddress.district,
              ward: shippingAddress.ward
            },
            notes: notes || undefined,
            createdAt: now,
            updatedAt: now,
            orderDetails
        } as Order;

        // Persist using OrderContext (central source of truth)
        console.log('CheckoutModal - Calling addOrder with:', {
          userId: user.id,
          orderItemsCount: order.orderDetails?.length,
          orderDetails: order.orderDetails,
          firstItem: order.orderDetails?.[0],
          paymentMethod: order.paymentMethod,
          PhuongThucThanhToan: order.PhuongThucThanhToan
        });
        
        try {
          await addOrder(user.id, order);
          console.log('✅ Order created successfully in database');
        } catch (orderError) {
          console.error('❌ Failed to create order in database:', orderError);
          // Continue anyway - order is saved in localStorage
        }

        // Also keep lightweight legacy localStorage entry for backward compatibility / debugging
        const legacyOrderInfo = {
          orderId,
          items,
          shippingAddress,
          paymentMethod: selectedPaymentMethod,
          shippingService: selectedShippingService,
          subtotal,
          shippingFee,
          total,
          notes,
          createdAt: now
        };
        localStorage.setItem(`order_${orderId}`, JSON.stringify(legacyOrderInfo));

        // Clear cart after order creation (do before potential redirect)
        clearCart();

        // Handle different payment methods
        if (response.paymentUrl) {
          window.location.href = response.paymentUrl; // redirect to gateway
        } else if (response.qrCode) {
          alert(response.message);
          onClose();
        } else {
          alert(response.message);
          onClose();
        }
      } else {
        alert(response.message || 'Có lỗi xảy ra khi xử lý thanh toán');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Có lỗi xảy ra khi xử lý đơn hàng');
    }
  };

  return (
    <div className="fixed inset-0 z-[70] overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="absolute inset-4 md:inset-8 bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-4">
              <h2 className="text-2xl font-bold">Thanh toán</h2>
              
              {/* Step indicator */}
              <div className="flex items-center space-x-2 text-sm">
                <span className={`px-3 py-1 rounded-full ${
                  step === 'payment' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'
                }`}>
                  1. Thanh toán
                </span>
                <ArrowRight className="h-4 w-4 text-gray-400" />
                <span className={`px-3 py-1 rounded-full ${
                  step === 'shipping' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'
                }`}>
                  2. Giao hàng
                </span>
                <ArrowRight className="h-4 w-4 text-gray-400" />
                <span className={`px-3 py-1 rounded-full ${
                  step === 'review' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'
                }`}>
                  3. Xác nhận
                </span>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="grid lg:grid-cols-3 gap-6 p-6">
              {/* Main form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Shipping Information */}
                {step === 'shipping' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-5 w-5 text-blue-600" />
                        <h3 className="text-lg font-semibold">Thông tin giao hàng</h3>
                      </div>
                    </div>

                    {/* Address Selection Options */}
                    {user && user.address && (
                      <div className="space-y-3">
                        <div className="text-sm font-medium text-gray-700 mb-2">Chọn địa chỉ giao hàng</div>
                        
                        {/* Option 1: Địa chỉ hiện tại */}
                        <button
                          onClick={() => {
                            setUseExistingAddress(true);
                            setShippingAddress(prev => ({
                              ...prev,
                              name: user.name || '',
                              phone: user.phone || '',
                              email: user.email || '',
                              address: user.address || '',
                            }));
                          }}
                          className={`w-full text-left p-4 border-2 rounded-lg transition-colors ${
                            useExistingAddress
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="font-medium">📍 Địa chỉ hiện tại</span>
                                <span className="text-sm px-2 py-0.5 bg-green-100 text-green-800 rounded">Mặc định</span>
                              </div>
                              <div className="text-sm text-gray-600 mt-1">
                                <div>{user.name} | {user.phone}</div>
                                <div>{user.address}</div>
                              </div>
                            </div>
                            {useExistingAddress && (
                              <Check className="h-5 w-5 text-blue-600 flex-shrink-0" />
                            )}
                          </div>
                        </button>
                        
                        {/* Option 2: Địa chỉ mới */}
                        <button
                          onClick={() => {
                            setUseExistingAddress(false);
                            setShippingAddress(prev => ({
                              ...prev,
                              name: user.name || '',
                              phone: user.phone || '',
                              email: user.email || '',
                              address: '',
                              city: '',
                              district: '',
                              ward: ''
                            }));
                          }}
                          className={`w-full text-left p-4 border-2 rounded-lg transition-colors ${
                            !useExistingAddress
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <Plus className="h-5 w-5" />
                                <span className="font-medium">Nhập địa chỉ mới</span>
                              </div>
                              <div className="text-sm text-gray-500 mt-1">
                                Giao hàng đến địa chỉ khác
                              </div>
                            </div>
                            {!useExistingAddress && (
                              <Check className="h-5 w-5 text-blue-600 flex-shrink-0" />
                            )}
                          </div>
                        </button>
                      </div>
                    )}

                    {/* Manual address form - show when "Địa chỉ mới" selected or no existing address */}
                    {(!user || !user.address || !useExistingAddress) && (
                    <>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <User className="inline h-4 w-4 mr-1" />
                          Họ và tên *
                        </label>
                        <input
                          type="text"
                          value={shippingAddress.name}
                          onChange={(e) => handleAddressChange('name', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          placeholder="Nhập họ và tên"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Phone className="inline h-4 w-4 mr-1" />
                          Số điện thoại *
                        </label>
                        <input
                          type="tel"
                          value={shippingAddress.phone}
                          onChange={(e) => handleAddressChange('phone', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          placeholder="Nhập số điện thoại"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Mail className="inline h-4 w-4 mr-1" />
                          Email
                        </label>
                        <input
                          type="email"
                          value={shippingAddress.email}
                          onChange={(e) => handleAddressChange('email', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          placeholder="Nhập email"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tỉnh/Thành phố *
                        </label>
                        <input
                          type="text"
                          value={shippingAddress.city}
                          onChange={(e) => handleAddressChange('city', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          placeholder="Nhập tỉnh/thành phố (vd: Hà Nội, TP.HCM...)"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Quận/Huyện *
                        </label>
                        <input
                          type="text"
                          value={shippingAddress.district}
                          onChange={(e) => handleAddressChange('district', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          placeholder="Nhập quận/huyện (vd: Quận 1, Huyện Gia Lâm...)"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phường/Xã
                        </label>
                        <input
                          type="text"
                          value={shippingAddress.ward}
                          onChange={(e) => handleAddressChange('ward', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                          placeholder="Nhập phường/xã (tùy chọn)"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Địa chỉ cụ thể *
                      </label>
                      <textarea
                        value={shippingAddress.address}
                        onChange={(e) => handleAddressChange('address', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        rows={3}
                        placeholder="Nhập địa chỉ cụ thể (số nhà, tên đường...)"
                      />
                    </div>
                    </>
                    )}

                    {/* Shipping options - shown for both existing and new addresses */}
                    {shippingRates.length > 0 ? (
                      <div>
                        <div className="flex items-center space-x-2 mb-4">
                          <Truck className="h-5 w-5 text-blue-600" />
                          <h3 className="text-lg font-semibold">Phương thức vận chuyển</h3>
                        </div>

                        {loadingRates ? (
                          <div className="flex items-center justify-center py-8">
                            <Loader2 className="h-6 w-6 animate-spin mr-2" />
                            <span>Đang tính phí vận chuyển...</span>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            {shippingRates.map(rate => (
                              <label key={rate.serviceId} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                                <input
                                  type="radio"
                                  name="shipping"
                                  value={rate.serviceId}
                                  checked={selectedShippingService === rate.serviceId}
                                  onChange={(e) => setSelectedShippingService(e.target.value)}
                                  className="text-blue-600"
                                />
                                <div className="flex-1">
                                  <div className="font-medium">{rate.serviceName}</div>
                                  <div className="text-sm text-gray-500">Giao hàng trong {rate.deliveryTime}</div>
                                </div>
                                <div className="font-bold text-blue-600">
                                  {formatPrice(rate.fee)}
                                </div>
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : useExistingAddress && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2 text-blue-700">
                          <Truck className="h-5 w-5" />
                          <div>
                            <div className="font-medium">Giao hàng tiêu chuẩn</div>
                            <div className="text-sm">Phí vận chuyển: {formatPrice(25000)}</div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <button
                        onClick={() => setStep('payment')}
                        className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                      >
                        Quay lại
                      </button>
                      <button
                        onClick={() => {
                          console.log('Trying to proceed:', {
                            canProceed: canProceedToPayment(),
                            useExistingAddress,
                            hasUserAddress: user?.address,
                            shippingAddress
                          });
                          setStep('review');
                        }}
                        disabled={!canProceedToPayment()}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                      >
                        Xem lại đơn hàng
                      </button>
                    </div>
                  </div>
                )}

                {/* Payment Method */}
                {step === 'payment' && (
                  <div className="space-y-6">
                    <div className="flex items-center space-x-2">
                      <CreditCard className="h-5 w-5 text-blue-600" />
                      <h3 className="text-lg font-semibold">Phương thức thanh toán</h3>
                    </div>

                    <div className="space-y-3">
                      {paymentMethods.map(method => (
                        <label key={method.id} className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="radio"
                            name="payment"
                            value={method.id}
                            checked={selectedPaymentMethod === method.id}
                            onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                            className="text-blue-600"
                          />
                          <span className="text-2xl">{method.icon}</span>
                          <div className="flex-1">
                            <div className="font-medium">{method.name}</div>
                            <div className="text-sm text-gray-500">{method.description}</div>
                            {method.processingFee > 0 && (
                              <div className="text-sm text-orange-600">
                                Phí xử lý: {method.processingFee}%
                              </div>
                            )}
                          </div>
                        </label>
                      ))}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ghi chú đơn hàng
                      </label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        rows={3}
                        placeholder="Ghi chú thêm cho đơn hàng (tùy chọn)"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={() => setStep('shipping')}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        Tiếp tục
                      </button>
                    </div>
                  </div>
                )}

                {/* Review Order */}
                {step === 'review' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold">Xác nhận đơn hàng</h3>

                    {/* Shipping info summary */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Thông tin giao hàng</h4>
                      <div className="text-sm text-gray-600">
                        <p><strong>{shippingAddress.name}</strong> | {shippingAddress.phone}</p>
                        <p>{shippingAddress.address}</p>
                        <p>{shippingAddress.ward}, {shippingAddress.district}, {shippingAddress.city}</p>
                      </div>
                    </div>

                    {/* Payment method summary */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Phương thức thanh toán</h4>
                      <div className="text-sm text-gray-600">
                        {paymentMethods.find(m => m.id === selectedPaymentMethod)?.name}
                      </div>
                    </div>

                    {/* Shipping method summary */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Phương thức vận chuyển</h4>
                      <div className="text-sm text-gray-600">
                        {selectedShippingRate?.serviceName} - {formatPrice(shippingFee)}
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <button
                        onClick={() => setStep('shipping')}
                        className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                      >
                        Quay lại
                      </button>
                      <button
                        onClick={handleCheckout}
                        disabled={isProcessing}
                        className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 flex items-center space-x-2"
                      >
                        {isProcessing && <Loader2 className="h-4 w-4 animate-spin" />}
                        <span>{isProcessing ? 'Đang xử lý...' : 'Đặt hàng'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Order summary */}
              <div className="bg-gray-50 p-6 rounded-lg h-fit">
                <h3 className="text-lg font-semibold mb-4">Tóm tắt đơn hàng</h3>
                
                <div className="space-y-3 mb-4">
                  {items.map(item => {
                    const product = item.product as any; // Type compatibility
                    return (
                    <div key={product.MaSP || product.id} className="flex items-center space-x-3">
                      <img
                        src={product.HinhAnh || product.image}
                        alt={product.TenSP || product.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-sm">{product.TenSP || product.name}</div>
                        {(item.selectedColor || item.selectedStorage) && (
                          <div className="text-xs text-gray-600 mt-0.5">
                            {item.selectedColor && <span>Màu: {item.selectedColor}</span>}
                            {item.selectedColor && item.selectedStorage && <span> • </span>}
                            {item.selectedStorage && <span>{item.selectedStorage}</span>}
                          </div>
                        )}
                        <div className="text-sm text-gray-500">Số lượng: {item.quantity}</div>
                      </div>
                      <div className="font-medium">
                        {formatPrice((product.GiaBan || product.price || 0) * item.quantity)}
                      </div>
                    </div>
                    );
                  })}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Tạm tính:</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Phí vận chuyển:</span>
                    <span>{formatPrice(shippingFee)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t pt-2">
                    <span>Tổng cộng:</span>
                    <span className="text-red-600">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


