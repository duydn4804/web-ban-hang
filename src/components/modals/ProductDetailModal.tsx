  import React, { useState } from 'react';
import { X, ShoppingCart, Plus, Minus, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { useUI } from '../../contexts/UIContext';
import { ReviewSection } from '../common/ReviewSection';
import { WarrantyInfo } from '../common/WarrantyInfo';

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}
  
export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ isOpen, onClose, product }) => {
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { showLoginRequired } = useUI();

  if (!isOpen || !product) return null;

  // Lấy danh sách ảnh (nếu có nhiều ảnh)
  const images = product.images && product.images.length > 0 
    ? product.images 
    : [product.image || '/assets/products/placeholder.jpg'];

  // Danh sách màu sắc theo từng sản phẩm
  const getAvailableColors = (productName: string): string[] => {
    const name = productName.toLowerCase();
    
    if (name.includes('iphone 17 pro max') || name.includes('iphone17')) {
      return ['Cam Vũ Trụ', 'Xanh Đậm', 'Bạc'];
    } else if (name.includes('galaxy z fold 7') || name.includes('z fold7')) {
      return ['Jet Black', 'Blue Shadow', 'Silver Shadow', 'Mint'];
    } else if (name.includes('dell xps 15')) {
      return ['Silver', 'Dark Grey'];
    } else if (name.includes('macbook pro 16') || name.includes('m4 max')) {
      return ['Space Black', 'Silver'];
    } else if (name.includes('anker') && (name.includes('65w') || name.includes('charger'))) {
      return ['Black', 'Champagne'];
    } else {
      // Màu mặc định cho các sản phẩm khác
      return ['Đen', 'Trắng', 'Xanh'];
    }
  };

  const availableColors = getAvailableColors(product.name || product.TenSP || '');

  const formatPrice = (price?: number) => {
    if (!price) return '0';
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const handleAddToCart = () => {
    if (!user) {
      showLoginRequired('Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng!');
      return;
    }
    if (user.role === 'admin') {
      alert('Tài khoản quản trị không thể mua hàng!');
      return;
    }
    if (!selectedColor) {
      alert('Vui lòng chọn màu sản phẩm!');
      return;
    }
    // Thêm thông tin màu vào product
    const productWithColor = {
      ...product,
      selectedColor
    };
    addToCart(productWithColor, quantity);
    onClose();
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const stock = product.stock || 0;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className="absolute top-4 right-4 bottom-4 w-1/2 bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold truncate">{product.name}</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Image Carousel */}
              <div>
                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden relative group">
                  <img 
                    src={images[currentImageIndex]} 
                    alt={`${product.name} - Ảnh ${currentImageIndex + 1}`} 
                    className="w-full h-full object-cover" 
                  />
                  
                  {/* Navigation Arrows */}
                  {images.length > 1 && (
                    <>
                      <button
                        onClick={handlePrevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ChevronLeft className="h-6 w-6 text-gray-800" />
                      </button>
                      <button
                        onClick={handleNextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ChevronRight className="h-6 w-6 text-gray-800" />
                      </button>
                    </>
                  )}
                  
                  {/* Image Counter */}
                  {images.length > 1 && (
                    <div className="absolute bottom-3 right-3 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                      {currentImageIndex + 1} / {images.length}
                    </div>
                  )}
                </div>
                
                {/* Thumbnail Navigation */}
                {images.length > 1 && (
                  <div className="grid grid-cols-5 gap-2 mt-3">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                          idx === currentImageIndex 
                            ? 'border-blue-600 ring-2 ring-blue-200' 
                            : 'border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="space-y-4">
                <h1 className="text-2xl font-bold">{product.name}</h1>
                <div className="text-3xl font-bold text-red-600">{formatPrice(product.price)}</div>
                <p className="text-gray-600">{product.description}</p>
                
                {/* Color Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Chọn màu sắc <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {availableColors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all ${
                          selectedColor === color
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-gray-300 hover:border-gray-400 text-gray-700'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                  {selectedColor && (
                    <p className="mt-2 text-sm text-blue-600">Đã chọn: {selectedColor}</p>
                  )}
                </div>
                
                <div>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {stock > 0 ? 'Còn hàng' : 'Hết hàng'}
                  </span>
                </div>
                {stock > 0 && (
                  <div className="flex items-center space-x-4">
                    <span>Số lượng:</span>
                    <div className="flex items-center space-x-2">
                      <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 border rounded-lg">
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-12 text-center">{quantity}</span>
                      <button onClick={() => setQuantity(Math.min(stock, quantity + 1))} className="p-2 border rounded-lg">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
                <button onClick={handleAddToCart} disabled={stock === 0} className={`w-full py-3 rounded-lg flex items-center justify-center space-x-2 ${stock === 0 ? 'bg-gray-200 text-gray-500' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                  <ShoppingCart className="h-5 w-5" />
                  <span>Thêm vào giỏ</span>
                </button>
              </div>
            </div>
            
            {/* Warranty Information */}
            <div className="mt-6">
              <WarrantyInfo productId={String(product.id || product.MaSP)} />
            </div>
            
            {/* Reviews */}
            <div className="mt-8">
              <ReviewSection product={product} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
