import React, { useState, useMemo } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import { PaymentProvider } from './contexts/PaymentContext';
import { ShippingProvider } from './contexts/ShippingContext';
import { ReviewProvider } from './contexts/ReviewContext';
import { AddressProvider } from './contexts/AddressContext';
import { ChatProvider } from './contexts/ChatContext';
import { UIProvider, useUI } from './contexts/UIContext';
import { OrderProvider } from './contexts/OrderContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './components/customer/HomePage';
import { ProductListPage } from './components/customer/ProductListPage';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { OrderHistory } from './components/user/OrderHistory';
import { UserProfile } from './components/user/UserProfile';
import { CartModal } from './components/modals/CartModal';
import { ProductDetailModal } from './components/modals/ProductDetailModal';
import { LoginModal } from './components/modals/LoginModal';
import { FavoritesModal } from './components/modals/FavoritesModal';
import { CheckoutModal } from './components/modals/CheckoutModal';
import { AboutPage } from './components/pages/AboutPage';
import { WarrantyPolicyPage } from './components/pages/WarrantyPolicyPage';
import { ReturnPolicyPage } from './components/pages/ReturnPolicyPage';
import { ShoppingGuidePage } from './components/pages/ShoppingGuidePage';
import { BrowserOptimizer } from './components/common/BrowserOptimizer';
import { ChatWidget } from './components/common/ChatWidget';
import { api } from './services/api';
import { Product } from './types';

type View = 'home' | 'products' | 'admin' | 'orders' | 'profile' | 'about' | 'warranty' | 'return' | 'guide';

function AppContent() {
  const { user } = useAuth();
  const { isLoginModalOpen, openLoginModal, closeLoginModal } = useUI();
  // currentView được đồng bộ với URL hash để giữ trạng thái khi F5
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState<boolean>(false);
  const [productsError, setProductsError] = useState<string | null>(null);

  // Fetch products from API (SQL Server)
  React.useEffect(() => {
    let mounted = true;
    const fetchProducts = async () => {
      try {
        setLoadingProducts(true);
        setProductsError(null);
        const data = await api.getProducts();

        // Map API fields to Product compatibility shape
        const mapped: Product[] = (data || []).map((p: any, index: number) => {
          // Tách chuỗi hình ảnh thành mảng (nếu có nhiều ảnh phân cách bằng ;)
          const imageString = p.image || p.HinhAnh || '';
          const imagesArray = imageString ? imageString.split(';').filter(Boolean) : [];
          const mainImage = imagesArray[0] || '/assets/products/placeholder.jpg';
          
          return {
            // Legacy aliases
            id: p.id?.toString?.() ?? p.MaSP?.toString?.(),
            name: p.name ?? p.TenSP,
            description: p.description ?? p.MoTa ?? '',
            price: Number(p.price ?? p.GiaBan ?? 0),
            stock: Number(p.stock ?? p.SoLuongTon ?? 0),
            image: mainImage,
            images: imagesArray.length > 0 ? imagesArray : [mainImage],
            rating: p.DanhGiaTrungBinh ?? 0,
            reviewCount: p.SoLuotDanhGia ?? 0,
            // Extra for filters/sort (best-effort)
            sku: p.SKU || `SKU-${p.id ?? index + 1}`,
            createdAt: new Date().toISOString(),
            // Relations
            category: typeof p.category === 'string' ? { MaDM: '', TenDM: p.category } as any : p.category,
            nhaCungCap: typeof p.supplier === 'string' ? { MaNCC: '', TenNCC: p.supplier } as any : p.nhaCungCap,
          };
        });

        if (mounted) setProducts(mapped);
      } catch (e: any) {
        if (mounted) setProductsError(e?.message || 'Không tải được sản phẩm');
      } finally {
        if (mounted) setLoadingProducts(false);
      }
    };
    fetchProducts();
    return () => { mounted = false; };
  }, []);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Đồng bộ hash ↔ currentView (đơn giản thay cho react-router)
  React.useEffect(() => {
    const hashToView = (hash: string): View => {
      const clean = hash.replace('#','');
      const valid: View[] = ['home','products','admin','orders','profile','about','warranty','return','guide'];
      if (clean === '') return 'home';
      if (clean === 'admin' && user?.role !== 'admin') return 'home';
      return (valid.includes(clean as View) ? clean : 'home') as View;
    };

    const applyFromHash = () => {
      const view = hashToView(window.location.hash);
      setCurrentView(view);
    };

    applyFromHash();
    window.addEventListener('hashchange', applyFromHash);
    return () => window.removeEventListener('hashchange', applyFromHash);
  }, [user]);

  // Mỗi khi currentView đổi -> cập nhật hash (trừ home để gọn URL)
  React.useEffect(() => {
    const desired = currentView === 'home' ? '' : `#${currentView}`;
    if (window.location.hash !== desired) {
      window.location.hash = desired;
    }
  }, [currentView]);

  // Mỗi khi currentView đổi -> cập nhật hash (trừ home để gọn URL)
  React.useEffect(() => {
    const desired = currentView === 'home' ? '' : `#${currentView}`;
    if (window.location.hash !== desired) {
      window.location.hash = desired;
    }
  }, [currentView]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (selectedCategory === 'all') return true;
      if (selectedCategory === 'new') return !!product.isNew;
      // Map UI categories to Vietnamese names from DB
      const catName = (product.category as any)?.TenDM || (product as any).category;
      if (selectedCategory === 'phone') return catName?.toLowerCase?.().includes('điện thoại');
      if (selectedCategory === 'computer') return catName?.toLowerCase?.().includes('laptop');
      if (selectedCategory === 'tablet') return catName?.toLowerCase?.().includes('tablet');
      if (selectedCategory === 'accessory') return catName?.toLowerCase?.().includes('phụ kiện');
      return false;
    });
  }, [selectedCategory, products]);

  // Simple derivation for homepage sections
  const featuredProducts = products.slice(0, 8); // show first items as featured
  const newProducts = products.slice(0, 4); // show first few as new

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setSearchQuery('');
    setCurrentView('products');
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setSelectedCategory('all');
    setCurrentView('products');
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCheckout = () => {
    if (!user) {
      setIsCartOpen(false);
      openLoginModal();
    } else {
      setIsCartOpen(false);
      setIsCheckoutOpen(true);
    }
  };

  const handleHomeClick = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setCurrentView('home');
  };

  const handleViewChange = (view: string) => {
    setCurrentView(view as View);
  };

  // Admin view
  if (currentView === 'admin' && user?.role === 'admin') {
    return <AdminDashboard onBackToHome={handleHomeClick} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onCartClick={() => setIsCartOpen(true)}
        onFavoritesClick={() => setIsFavoritesOpen(true)}
        onCategorySelect={handleCategorySelect}
        onSearchChange={handleSearchChange}
        onLoginClick={() => openLoginModal()}
        onOrdersClick={() => setCurrentView('orders')}
        onProfileClick={() => setCurrentView('profile')}
        onHomeClick={handleHomeClick}
        onAdminClick={() => setCurrentView('admin')}
      />

      <main className="container mx-auto px-4 py-8">
        {currentView === 'home' && (
          <HomePage
            featuredProducts={featuredProducts}
            newProducts={newProducts}
            saleProducts={[]}
            onViewProduct={handleViewProduct}
            onCategorySelect={handleCategorySelect}
          />
        )}

        {currentView === 'products' && (
          <ProductListPage
            products={filteredProducts}
            category={selectedCategory}
            searchQuery={searchQuery}
            onViewProduct={handleViewProduct}
          />
        )}

        {currentView === 'orders' && <OrderHistory />}

        {currentView === 'profile' && <UserProfile />}

        {currentView === 'about' && <AboutPage />}

        {currentView === 'warranty' && <WarrantyPolicyPage />}

        {currentView === 'return' && <ReturnPolicyPage />}

        {currentView === 'guide' && <ShoppingGuidePage />}
      </main>

      <Footer onCategorySelect={handleCategorySelect} onViewChange={handleViewChange} />

      {/* Modals */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />

      <ProductDetailModal
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => closeLoginModal()}
      />

      <FavoritesModal
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        onViewProduct={handleViewProduct}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      {/* Browser Optimizer */}
      <BrowserOptimizer />

      {/* Chat Widget - only visible when logged in */}
      <ChatWidget />

      {/* Removed floating login button - users can login via header */}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <UIProvider>
        <OrderProvider>
          <ReviewProvider>
            <AddressProvider>
              <CartProvider>
                <FavoritesProvider>
                  <PaymentProvider>
                    <ShippingProvider>
                      <ChatProvider>
                        <AppContent />
                      </ChatProvider>
                    </ShippingProvider>
                  </PaymentProvider>
                </FavoritesProvider>
              </CartProvider>
            </AddressProvider>
          </ReviewProvider>
        </OrderProvider>
      </UIProvider>
    </AuthProvider>
  );
}

export default App;