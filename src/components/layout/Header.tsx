import React, { useState } from 'react';
import { 
  Search, ShoppingCart, User, Menu, X, Smartphone, Laptop, LogOut, 
  Heart, Home, Package, Info, Phone, ShieldCheck, FileText, HelpCircle,
  ChevronDown, UserCircle
} from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { useFavorites } from '../../contexts/FavoritesContext';

interface HeaderProps {
  onCartClick: () => void;
  onFavoritesClick: () => void;
  onCategorySelect: (category: string) => void;
  onSearchChange: (query: string) => void;
  onLoginClick: () => void;
  onOrdersClick: () => void;
  onProfileClick: () => void;
  onHomeClick: () => void;
  onAdminClick: () => void;
  onAboutClick?: () => void;
  onContactClick?: () => void;
  onWarrantyPolicyClick?: () => void;
  onReturnPolicyClick?: () => void;
  onShoppingGuideClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onCartClick, 
  onFavoritesClick, 
  onCategorySelect, 
  onSearchChange, 
  onLoginClick, 
  onOrdersClick, 
  onProfileClick, 
  onHomeClick, 
  onAdminClick,
  onAboutClick,
  onContactClick,
  onWarrantyPolicyClick,
  onReturnPolicyClick,
  onShoppingGuideClick
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { getTotalItems } = useCart();
  const { favorites} = useFavorites();
  const { user, logout } = useAuth();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(searchQuery);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top bar - Chỉ hiển thị cho guest và customer */}
      {(!user || user.role !== 'admin') && (
        <div className="bg-gradient-to-r from-blue-600 to-blue-500">
          <div className="container-custom">
            <div className="flex items-center justify-between py-2 text-sm text-white">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>Hotline: 0888888888</span>
                </div>
                <div className="hidden md:flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Bảo hành chính hãng</span>
                </div>
              </div>
              {/* Login button removed from banner */}
            </div>
          </div>
        </div>
      )}

      {/* Main header */}
      <div className="bg-white border-b">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <div 
              onClick={onHomeClick}
              className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <div className="flex items-center gap-0.5">
                  <Smartphone className="h-5 w-5 text-white" />
                  <Laptop className="h-5 w-5 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                  OOP Store
                </h1>
                <p className="text-xs text-gray-500">Bài tập lớn môn OOP - Hệ thống quản lý bán hàng</p>
              </div>
            </div>

            {/* Search bar - Desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Tìm kiếm điện thoại, laptop, phụ kiện..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  <Search className="h-5 w-5" />
                </button>
              </div>
            </form>

            {/* Right section - Icons */}
            <div className="flex items-center gap-2">
              {/* User menu - Desktop */}
              <div className="hidden md:block relative">
                {user ? (
                  <div className="relative">
                    <button 
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center">
                        <UserCircle className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-xs text-gray-500">{user.role === 'admin' ? 'Quản trị' : 'Khách hàng'}</div>
                      </div>
                      <ChevronDown className="h-4 w-4 text-gray-500" />
                    </button>
                    
                    {/* Dropdown menu */}
                    {showUserMenu && (
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
                        <button 
                          onClick={() => { onProfileClick(); setShowUserMenu(false); }}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 transition-colors"
                        >
                          <UserCircle className="h-4 w-4 text-blue-600" />
                          <span>Tài khoản của tôi</span>
                        </button>
                        
                        {user.role === 'admin' ? (
                          <button 
                            onClick={() => { onAdminClick(); setShowUserMenu(false); }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 transition-colors"
                          >
                            <Package className="h-4 w-4 text-blue-600" />
                            <span>Bảng điều khiển</span>
                          </button>
                        ) : (
                          <button 
                            onClick={() => { onOrdersClick(); setShowUserMenu(false); }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 transition-colors"
                          >
                            <Package className="h-4 w-4 text-blue-600" />
                            <span>Đơn hàng của tôi</span>
                          </button>
                        )}
                        
                        <div className="border-t border-gray-100 my-2"></div>
                        
                        <button
                          onClick={() => { logout(); setShowUserMenu(false); }}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Đăng xuất</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <button 
                    onClick={onLoginClick} 
                    className="btn btn-primary"
                  >
                    <User className="h-5 w-5" />
                    <span>Đăng nhập</span>
                  </button>
                )}
              </div>

              {/* Favorites - chỉ hiển thị cho customer */}
              {user && user.role !== 'admin' && (
                <button
                  onClick={onFavoritesClick}
                  className="relative p-2.5 rounded-lg hover:bg-gray-100 transition-colors group"
                  title="Sản phẩm yêu thích"
                >
                  <Heart className="h-6 w-6 text-gray-700 group-hover:text-red-500 transition-colors" />
                  {favorites.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                      {favorites.length}
                    </span>
                  )}
                </button>
              )}

              {/* Cart - chỉ hiển thị cho customer */}
              {user && user.role !== 'admin' && (
                <button
                  onClick={onCartClick}
                  className="relative p-2.5 rounded-lg hover:bg-gray-100 transition-colors group"
                  title="Giỏ hàng"
                >
                  <ShoppingCart className="h-6 w-6 text-gray-700 group-hover:text-blue-600 transition-colors" />
                  {getTotalItems() > 0 && (
                    <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                      {getTotalItems()}
                    </span>
                  )}
                </button>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Search bar - Mobile */}
          <form onSubmit={handleSearch} className="md:hidden mt-4">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Tìm kiếm..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-12 py-2.5 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Navigation menu */}
      <nav className="hidden md:block bg-gray-50 border-b">
        <div className="container-custom">
          <div className="flex items-center gap-1 py-2">
            <button
              onClick={onHomeClick}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-white rounded-lg transition-colors font-medium"
            >
              <Home className="h-4 w-4" />
              <span>Trang chủ</span>
            </button>
            <button
              onClick={() => onCategorySelect('all')}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-white rounded-lg transition-colors font-medium"
            >
              <Package className="h-4 w-4" />
              <span>Sản phẩm</span>
            </button>
            {onAboutClick && (
              <button
                onClick={onAboutClick}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-white rounded-lg transition-colors font-medium"
              >
                <Info className="h-4 w-4" />
                <span>Giới thiệu</span>
              </button>
            )}
            {onContactClick && (
              <button
                onClick={onContactClick}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-white rounded-lg transition-colors font-medium"
              >
                <Phone className="h-4 w-4" />
                <span>Liên hệ</span>
              </button>
            )}
            {onWarrantyPolicyClick && (
              <button
                onClick={onWarrantyPolicyClick}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-white rounded-lg transition-colors"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Bảo hành</span>
              </button>
            )}
            {onReturnPolicyClick && (
              <button
                onClick={onReturnPolicyClick}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-white rounded-lg transition-colors"
              >
                <FileText className="h-4 w-4" />
                <span>Đổi trả</span>
              </button>
            )}
            {onShoppingGuideClick && (
              <button
                onClick={onShoppingGuideClick}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-white rounded-lg transition-colors"
              >
                <HelpCircle className="h-4 w-4" />
                <span>Hướng dẫn</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="container-custom py-4 space-y-1">
            {user ? (
              <>
                <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center">
                    <UserCircle className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{user.name}</div>
                    <div className="text-sm text-gray-500">{user.role === 'admin' ? 'Quản trị viên' : 'Khách hàng'}</div>
                  </div>
                </div>
                
                <button
                  onClick={() => { onProfileClick(); setIsMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <UserCircle className="h-5 w-5 text-blue-600" />
                  <span>Tài khoản</span>
                </button>
                
                {user.role === 'admin' ? (
                  <button
                    onClick={() => { onAdminClick(); setIsMenuOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Package className="h-5 w-5 text-blue-600" />
                    <span>Bảng điều khiển</span>
                  </button>
                ) : (
                  <button
                    onClick={() => { onOrdersClick(); setIsMenuOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Package className="h-5 w-5 text-blue-600" />
                    <span>Đơn hàng của tôi</span>
                  </button>
                )}
              </>
            ) : (
              <button
                onClick={() => { onLoginClick(); setIsMenuOpen(false); }}
                className="w-full btn btn-primary mb-3"
              >
                <User className="h-5 w-5" />
                <span>Đăng nhập / Đăng ký</span>
              </button>
            )}
            
            <div className="border-t border-gray-200 my-3"></div>
            
            <button
              onClick={() => { onHomeClick(); setIsMenuOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <Home className="h-5 w-5" />
              <span>Trang chủ</span>
            </button>
            
            <button
              onClick={() => { onCategorySelect('all'); setIsMenuOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <Package className="h-5 w-5" />
              <span>Sản phẩm</span>
            </button>
            
            {onAboutClick && (
              <button
                onClick={() => { onAboutClick(); setIsMenuOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <Info className="h-5 w-5" />
                <span>Giới thiệu</span>
              </button>
            )}
            
            {onContactClick && (
              <button
                onClick={() => { onContactClick(); setIsMenuOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>Liên hệ</span>
              </button>
            )}
            
            {user && (
              <>
                <div className="border-t border-gray-200 my-3"></div>
                <button
                  onClick={() => { logout(); setIsMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Đăng xuất</span>
                </button>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};