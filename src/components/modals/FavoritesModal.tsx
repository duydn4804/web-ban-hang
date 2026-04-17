import React from 'react';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useFavorites } from '../../contexts/FavoritesContext';
import { Product } from '../../types';

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewProduct: (product: Product) => void;
}

export const FavoritesModal: React.FC<FavoritesModalProps> = ({
  isOpen,
  onClose,
  onViewProduct
}) => {
  const { favorites, removeFromFavorites, clearFavorites } = useFavorites();

  if (!isOpen) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const handleAddToCart = (product: Product) => {
    // Mở modal chi tiết sản phẩm để chọn màu
    handleViewProduct(product);
  };

  const handleRemoveFromFavorites = (productId: string) => {
    removeFromFavorites(productId);
  };

  const handleViewProduct = (product: Product) => {
    onClose(); // Đóng modal yêu thích trước
    // Đợi một chút để modal đóng hoàn toàn
    setTimeout(() => {
      onViewProduct(product); // Sau đó mở modal chi tiết sản phẩm
    }, 100);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="absolute top-4 right-4 bottom-4 w-1/2 bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <Heart className="h-6 w-6 text-red-500 fill-current" />
              <h2 className="text-xl font-bold">Sản phẩm yêu thích ({favorites.length})</h2>
            </div>
            <div className="flex items-center space-x-2">
              {favorites.length > 0 && (
                <button
                  onClick={clearFavorites}
                  className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  Xóa tất cả
                </button>
              )}
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {favorites.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-500">
                <Heart className="h-16 w-16 mb-4 text-gray-300" />
                <h3 className="text-lg font-medium mb-2">Chưa có sản phẩm yêu thích</h3>
                <p className="text-center max-w-md">
                  Hãy thêm những sản phẩm bạn quan tâm vào danh sách yêu thích để dễ dàng theo dõi và mua sắm sau này.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {favorites.map((product) => (
                  <div key={product.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <div className="relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover cursor-pointer"
                        onClick={() => handleViewProduct(product)}
                      />
                      <button
                        onClick={() => handleRemoveFromFavorites(product.id || product.MaSP || '')}
                        className="absolute top-2 right-2 p-2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full shadow-sm transition-all"
                        title="Xóa khỏi yêu thích"
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </button>
                      {product.onSale && (
                        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                          -{product.discount}%
                        </div>
                      )}
                    </div>
                    
                    <div className="p-4">
                      <h3 
                        className="font-medium text-gray-800 mb-2 cursor-pointer hover:text-blue-600 transition-colors"
                        onClick={() => handleViewProduct(product)}
                      >
                        {product.name}
                      </h3>
                      
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="text-lg font-bold text-red-600">
                            {formatPrice(product.price || product.GiaBan || 0)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-500 line-through ml-2">
                              {formatPrice(product.originalPrice)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleAddToCart(product)}
                          disabled={product.stock === 0}
                          className={`flex-1 py-2 px-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-1 text-sm ${
                            product.stock === 0
                              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                              : 'bg-blue-600 text-white hover:bg-blue-700'
                          }`}
                        >
                          <ShoppingCart className="h-4 w-4" />
                          <span>Thêm vào giỏ</span>
                        </button>
                        
                        <button
                          onClick={() => handleViewProduct(product)}
                          className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                        >
                          Chi tiết
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};