import React from 'react';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose, onCheckout }) => {
  const { items, updateQuantity, removeFromCart, getTotalPrice } = useCart();

  // Defensive: ensure we always work with an array
  const safeItems = Array.isArray(items) ? items : [];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold">Giỏ hàng ({safeItems.length})</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {safeItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full p-4">
                <div className="text-gray-400 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.68 3.32a1 1 0 00.95 1.68h9.46" />
                  </svg>
                </div>
                <p className="text-gray-500 text-center">Giỏ hàng của bạn đang trống</p>
                <button
                  onClick={onClose}
                  className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Tiếp tục mua sắm
                </button>
              </div>
            ) : (
              <div className="p-4 space-y-4">
                {safeItems.map((item) => (
                  <div key={item.product?.id ?? Math.random().toString(36)} className="flex space-x-4 bg-gray-50 rounded-lg p-3">
                    <img
                      src={item.product?.image || ''}
                      alt={item.product?.name || 'Sản phẩm'}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm text-gray-800 truncate">
                        {item.product?.name || 'Sản phẩm'}
                      </h3>
                      <p className="text-sm text-gray-500 mb-1">{item.product?.brand?.name || ''}</p>
                      
                      {/* Hiển thị thông tin variant */}
                      {(item.selectedColor || item.selectedStorage) && (
                        <div className="text-xs text-gray-600 mb-2 space-y-1">
                          {item.selectedColor && (
                            <div className="flex items-center space-x-1">
                              <span>Màu:</span>
                              <span className="font-medium">{item.selectedColor}</span>
                            </div>
                          )}
                          {item.selectedStorage && (
                            <div className="flex items-center space-x-1">
                              <span>Dung lượng:</span>
                              <span className="font-medium">{item.selectedStorage}</span>
                            </div>
                          )}
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-red-600">
                          {formatPrice(Number(item.finalPrice || item.product?.price || 0))}
                        </span>
                        
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => item.product?.id && updateQuantity(item.product.id, item.quantity - 1, item.selectedColor, item.selectedStorage)}
                            className="p-1 hover:bg-gray-200 rounded"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          
                          <button
                            onClick={() => item.product?.id && updateQuantity(item.product.id, item.quantity + 1, item.selectedColor, item.selectedStorage)}
                            className="p-1 hover:bg-gray-200 rounded"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                          
                          <button
                            onClick={() => item.product?.id && removeFromCart(item.product.id, item.selectedColor, item.selectedStorage)}
                            className="p-1 hover:bg-red-100 text-red-600 rounded ml-2"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {safeItems.length > 0 && (
            <div className="border-t border-gray-200 p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Tổng cộng:</span>
                <span className="text-lg font-bold text-red-600">
                  {formatPrice(getTotalPrice())}
                </span>
              </div>
              
              <button
                onClick={onCheckout}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Thanh toán
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};