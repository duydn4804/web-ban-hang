import React, { useState, useMemo } from 'react';
import { Grid, List } from 'lucide-react';
import { Product } from '../../types';
import { ProductCard } from '../common/ProductCard';
import { ProductFilters } from '../common/ProductFilters';

interface FilterOptions {
  brands: string[];
  priceRange: [number, number];
  sortBy: 'price-asc' | 'price-desc' | 'newest' | 'popular';
  inStock: boolean;
}

interface ProductListPageProps {
  products: Product[];
  category?: string;
  searchQuery?: string;
  onViewProduct: (product: Product) => void;
}

export const ProductListPage: React.FC<ProductListPageProps> = ({
  products,
  category,
  searchQuery,
  onViewProduct
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState<FilterOptions>({
    brands: [],
    priceRange: [0, 100000000],
    sortBy: 'popular',
    inStock: false
  });

  const availableBrands = useMemo(() => {
    return Array.from(new Set(products.map(p => (
      p.brand?.TenNCC || p.nhaCungCap?.TenNCC || (p as any).supplier || ''
    )).filter(Boolean))).sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (category && category !== 'all') {
      if (category === 'sale') {
        result = result.filter(p => p.onSale);
      } else if (category === 'new') {
        result = result.filter(p => p.isNew);
      } else {
        const catName = (p: Product) => (p.category as any)?.TenDM || (p as any).category || '';
        if (category === 'phone') {
          result = result.filter(p => catName(p).toLowerCase().includes('điện thoại'));
        } else if (category === 'computer') {
          result = result.filter(p => catName(p).toLowerCase().includes('laptop'));
        } else if (category === 'tablet') {
          result = result.filter(p => catName(p).toLowerCase().includes('tablet'));
        } else if (category === 'accessory') {
          result = result.filter(p => catName(p).toLowerCase().includes('phụ kiện'));
        }
      }
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        (p.name || (p as any).TenSP || '').toLowerCase().includes(query) ||
        (p.description || (p as any).MoTa || '').toLowerCase().includes(query) ||
        (p.brand?.TenNCC || p.nhaCungCap?.TenNCC || (p as any).supplier || '').toLowerCase().includes(query) ||
        ((p as any).sku || '').toLowerCase().includes(query)
      );
    }

    // Filter by brands
    if (filters.brands.length > 0) {
      result = result.filter(p => {
        const b = p.brand?.TenNCC || p.nhaCungCap?.TenNCC || (p as any).supplier;
        return !!b && filters.brands.includes(b);
      });
    }

    // Filter by price range
    result = result.filter(p => {
      const price = (p as any).GiaBan ?? p.price ?? 0;
      return price >= filters.priceRange[0] && price <= filters.priceRange[1];
    });

    // Filter by stock
    if (filters.inStock) {
      result = result.filter(p => (p as any).SoLuongTon ?? p.stock > 0);
    }

    // Sort
    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => (a as any).GiaBan ?? a.price - ((b as any).GiaBan ?? b.price));
        break;
      case 'price-desc':
        result.sort((a, b) => ((b as any).GiaBan ?? b.price) - ((a as any).GiaBan ?? a.price));
        break;
      case 'newest':
        result.sort((a, b) => new Date((b as any).createdAt || 0).getTime() - new Date((a as any).createdAt || 0).getTime());
        break;
      case 'popular':
        result.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
        break;
    }

    return result;
  }, [products, category, searchQuery, filters]);

  const handleClearFilters = () => {
    setFilters({
      brands: [],
      priceRange: [0, 100000000],
      sortBy: 'popular',
      inStock: false
    });
  };

  const getCategoryTitle = () => {
    if (!category || category === 'all') return 'Tất cả sản phẩm';
    if (category === 'phone') return 'Điện thoại';
    if (category === 'laptop') return 'Laptop';
    if (category === 'accessory') return 'Phụ kiện';
    if (category === 'sale') return 'Sản phẩm giảm giá';
    if (category === 'new') return 'Sản phẩm mới';
    return 'Sản phẩm';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{getCategoryTitle()}</h1>
          {searchQuery && (
            <p className="text-gray-600 mt-1">
              Kết quả tìm kiếm cho: <span className="font-medium">"{searchQuery}"</span>
            </p>
          )}
          <p className="text-sm text-gray-500 mt-1">
            Hiển thị {filteredProducts.length} sản phẩm
          </p>
        </div>

        {/* View mode toggle */}
        <div className="hidden md:flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'grid'
                ? 'bg-white shadow-sm text-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <Grid className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'list'
                ? 'bg-white shadow-sm text-blue-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Filters sidebar */}
        <div className="lg:col-span-1">
          <ProductFilters
            filters={filters}
            onFiltersChange={setFilters}
            onClearFilters={handleClearFilters}
            availableBrands={availableBrands}
          />
        </div>

        {/* Products grid */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2m-2 0h-4m-4 0H6m-2 0h2m2 0h4m4 0h2" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">Không tìm thấy sản phẩm</h3>
              <p className="text-gray-500 mb-4">
                Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
              </p>
              <button
                onClick={handleClearFilters}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Xóa bộ lọc
              </button>
            </div>
          ) : (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'sm:grid-cols-2 xl:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={onViewProduct}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};