import React from 'react';
import { Filter, X } from 'lucide-react';

interface FilterOptions {
  brands: string[];
  priceRange: [number, number];
  sortBy: 'price-asc' | 'price-desc' | 'newest' | 'popular';
  inStock: boolean;
}

interface ProductFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  onClearFilters: () => void;
  availableBrands: string[];
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
  availableBrands
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const priceRanges = [
    { label: 'Dưới 5 triệu', min: 0, max: 5000000 },
    { label: '5 - 15 triệu', min: 5000000, max: 15000000 },
    { label: '15 - 30 triệu', min: 15000000, max: 30000000 },
    { label: 'Trên 30 triệu', min: 30000000, max: 100000000 }
  ];

  const handleBrandChange = (brand: string) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand];
    
    onFiltersChange({ ...filters, brands: newBrands });
  };

  const handlePriceRangeChange = (min: number, max: number) => {
    onFiltersChange({ ...filters, priceRange: [min, max] });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Mobile filter toggle */}
      <div className="md:hidden p-4 border-b border-gray-200">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 text-gray-700"
        >
          <Filter className="h-5 w-5" />
          <span>Bộ lọc</span>
        </button>
      </div>

      {/* Filters content */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:block`}>
        <div className="p-4 space-y-6">
          {/* Clear filters */}
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">Bộ lọc</h3>
            <button
              onClick={onClearFilters}
              className="text-red-600 hover:text-red-700 text-sm flex items-center space-x-1"
            >
              <X className="h-4 w-4" />
              <span>Xóa bộ lọc</span>
            </button>
          </div>

          {/* Sort by */}
          <div>
            <h4 className="font-medium text-gray-700 mb-3">Sắp xếp theo</h4>
            <select
              value={filters.sortBy}
              onChange={(e) => onFiltersChange({ ...filters, sortBy: e.target.value as any })}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="popular">Phổ biến</option>
              <option value="newest">Mới nhất</option>
              <option value="price-asc">Giá tăng dần</option>
              <option value="price-desc">Giá giảm dần</option>
            </select>
          </div>

          {/* Brands */}
          <div>
            <h4 className="font-medium text-gray-700 mb-3">Thương hiệu</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {availableBrands.map(brand => (
                <label key={brand} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.brands.includes(brand)}
                    onChange={() => handleBrandChange(brand)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price range */}
          <div>
            <h4 className="font-medium text-gray-700 mb-3">Khoảng giá</h4>
            <div className="space-y-2">
              {priceRanges.map(range => (
                <label key={range.label} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="priceRange"
                    checked={filters.priceRange[0] === range.min && filters.priceRange[1] === range.max}
                    onChange={() => handlePriceRangeChange(range.min, range.max)}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{range.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Stock status */}
          <div>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.inStock}
                onChange={(e) => onFiltersChange({ ...filters, inStock: e.target.checked })}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">Chỉ hiện sản phẩm còn hàng</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};