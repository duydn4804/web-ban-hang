import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, Eye, Package, X, Filter } from 'lucide-react';
import { mockCategories, mockBrands } from '../../data/mockData';
import { Product } from '../../types';
import { ProductFormModal } from '../modals/ProductFormModal';
import { api } from '../../services/api';

export const ProductManagement: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 100000000 });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);

  // Load products, categories, and suppliers from API
  useEffect(() => {
    loadProducts();
    loadCategories();
    loadSuppliers();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await api.getCategories();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadSuppliers = async () => {
    try {
      const data = await api.getSuppliers();
      setSuppliers(data);
    } catch (error) {
      console.error('Error loading suppliers:', error);
    }
  };

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await api.getProducts();
      // Map API response to Product type - properly mapping all fields
      const mappedProducts: Product[] = data.map((p: any) => {
        // Tách chuỗi hình ảnh thành mảng (nếu có nhiều ảnh phân cách bằng ;)
        const imageString = p.image || p.HinhAnh || '';
        const imagesArray = imageString ? imageString.split(';').filter(Boolean) : ['/placeholder-product.jpg'];
        
        return {
          // SQL Server fields (required)
          MaSP: p.id.toString(),
          TenSP: p.name || 'Sản phẩm',
          MoTa: p.description || '',
          GiaNhap: p.costPrice || p.price * 0.7,
          GiaBan: p.price || 0,
          SoLuongTon: p.stock || 0,
          TrangThai: (p.status === 'Còn hàng' ? 'Còn hàng' : 'Hết hàng') as 'Còn hàng' | 'Hết hàng' | 'Ngừng kinh doanh',
          MaDM: p.categoryId?.toString() || '1',
          MaNCC: p.supplierId?.toString() || '1',
          HinhAnh: imagesArray[0],
          
          // Legacy compatibility fields (optional)
          id: p.id.toString(),
          name: p.name || 'Sản phẩm',
          description: p.description || '',
          price: p.price || 0,
          stock: p.stock || 0,
          image: imagesArray[0],
          images: imagesArray, // Mảng tất cả ảnh
          sku: `SKU-${p.id}`,
          model: p.name,
          shortDescription: p.description || '',
          costPrice: p.costPrice || p.price * 0.7,
          minStock: 5,
          maxStock: 100,
          isActive: p.status === 'Còn hàng',
          
          // Relations
          category: {
            MaDM: p.categoryId?.toString() || '1',
            TenDM: p.category || 'Chưa phân loại',
            MoTaDM: '',
            Icon: ''
          },
          brand: {
            MaNCC: p.supplierId?.toString() || '1',
            TenNCC: p.supplier || 'Chưa có',
            DiaChi: '',
            DienThoai: '',
            Email: ''
          },
          danhMuc: {
            MaDM: p.categoryId?.toString() || '1',
            TenDM: p.category || 'Chưa phân loại',
            MoTaDM: ''
          },
          nhaCungCap: {
            MaNCC: p.supplierId?.toString() || '1',
            TenNCC: p.supplier || 'Chưa có'
          },
          categoryId: p.categoryId?.toString() || '1',
          brandId: p.supplierId?.toString() || '1'
        };
      });
      setProducts(mappedProducts);
    } catch (error) {
      console.error('Error loading products:', error);
      alert('Không thể tải sản phẩm từ server');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const filteredProducts = products.filter(product => {
    const p = product as any; // Type assertion for legacy fields
    const matchesSearch = (p.name || p.TenSP || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (p.brand?.TenNCC || p.nhaCungCap?.TenNCC || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (p.sku || `SKU-${p.MaSP}`).toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (p.model || p.name || p.TenSP || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.categoryId === selectedCategory || p.MaDM === selectedCategory;
    const matchesBrand = selectedBrand === 'all' || p.brandId === selectedBrand || p.MaNCC === selectedBrand;
    const productPrice = p.price || p.GiaBan || 0;
    const matchesPrice = productPrice >= priceRange.min && productPrice <= priceRange.max;
    return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
  });

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { label: 'Hết hàng', color: 'bg-red-100 text-red-800' };
    if (stock <= 5) return { label: 'Sắp hết', color: 'bg-yellow-100 text-yellow-800' };
    return { label: 'Còn hàng', color: 'bg-green-100 text-green-800' };
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleViewProduct = (product: Product) => {
    setViewingProduct(product);
  };

  const handleDeleteProduct = async (productId: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      try {
        await api.deleteProduct(productId);
        await loadProducts(); // Reload products from server
        alert('Xóa sản phẩm thành công!');
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Không thể xóa sản phẩm');
      }
    }
  };

  const handleSaveProduct = async (productData: any) => {
    try {
      if (editingProduct) {
        // Update existing product
        const updateData = {
          name: productData.name || productData.TenSP || '',
          description: productData.description || productData.MoTa || '',
          price: productData.price || productData.GiaBan || 0,
          costPrice: productData.costPrice || productData.GiaNhap || 0,
          stock: productData.stock || productData.SoLuongTon || 0,
          categoryId: productData.categoryId ? parseInt(productData.categoryId) : 1,
          supplierId: productData.supplierId ? parseInt(productData.supplierId) : 1,
          status: (productData.isActive || productData.TrangThai === 'Còn hàng') ? 'Còn hàng' : 'Hết hàng',
          images: productData.images || [] // Gửi mảng ảnh base64
        };
        const productId = (editingProduct as any).id || editingProduct.MaSP;
        if (!productId) {
          throw new Error('Product ID is missing');
        }
        await api.updateProduct(productId, updateData);
        await loadProducts(); // Reload products from server
        setIsModalOpen(false);
        setEditingProduct(null);
        alert('Cập nhật sản phẩm thành công!');
      } else {
        // Add new product
        const createData = {
          name: productData.name || productData.TenSP || '',
          description: productData.description || productData.MoTa || '',
          price: productData.price || productData.GiaBan || 0,
          costPrice: productData.costPrice || productData.GiaNhap || 0,
          stock: productData.stock || productData.SoLuongTon || 0,
          categoryId: productData.categoryId ? parseInt(productData.categoryId) : 1,
          supplierId: productData.supplierId ? parseInt(productData.supplierId) : 1,
          status: (productData.isActive || productData.TrangThai === 'Còn hàng') ? 'Còn hàng' : 'Hết hàng',
          images: productData.images || [] // Gửi mảng ảnh base64
        };
        await api.createProduct(createData);
        await loadProducts(); // Reload products from server
        setIsModalOpen(false);
        setEditingProduct(null);
        alert('Thêm sản phẩm thành công!');
      }
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Không thể lưu sản phẩm');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Quản lý sản phẩm</h2>
          <p className="text-gray-600">Quản lý inventory (điện thoại, laptop, tablet, phụ kiện)</p>
        </div>
        <button 
          onClick={handleAddProduct}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all duration-200 flex items-center space-x-2 shadow-lg"
        >
          <Plus className="h-4 w-4" />
          <span>➕ Thêm sản phẩm</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">🔍 Tìm kiếm & Bộ lọc</h3>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedBrand('all');
                setPriceRange({ min: 0, max: 100000000 });
              }}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors"
              title="Làm mới bộ lọc"
            >
              <X className="h-4 w-4" />
              <span>Làm mới</span>
            </button>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 text-purple-600 hover:text-pink-600"
            >
              <Filter className="h-4 w-4" />
              <span>{showFilters ? 'Ẩn bộ lọc' : 'Hiện bộ lọc'}</span>
            </button>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Tìm kiếm: tên SP, model, mã code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
            {/* Category filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Theo danh mục</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              >
                <option value="all">Tất cả danh mục</option>
                {mockCategories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Brand filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Theo hãng</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              >
                <option value="all">Tất cả hãng</option>
                {mockBrands.map(brand => (
                  <option key={brand.id} value={brand.id}>
                    {brand.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Price range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Khoảng giá</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  placeholder="Từ"
                  value={priceRange.min || ''}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) || 0 }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="number"
                  placeholder="Đến"
                  value={priceRange.max || ''}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) || 100000000 }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Đang tải sản phẩm từ SQL Server...</span>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <Package className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Không có sản phẩm</h3>
            <p className="mt-1 text-sm text-gray-500">Bắt đầu bằng cách thêm sản phẩm mới.</p>
            <div className="mt-6">
              <button
                onClick={handleAddProduct}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="h-5 w-5 mr-2" />
                Thêm sản phẩm
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mã sản phẩm (SKU)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tên + Model
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hãng sản xuất
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Danh mục
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Giá nhập / Bán
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tồn kho
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) => {
                const p = product as any; // Type assertion for legacy fields
                return (
                  <tr key={p.id || p.MaSP} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 font-mono">{p.sku || `SKU-${p.MaSP}`}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          className="h-12 w-12 rounded-lg object-cover"
                          src={p.image || p.HinhAnh || '/placeholder-product.jpg'}
                          alt={p.name || p.TenSP}
                        />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 max-w-xs truncate">
                            {p.name || p.TenSP}
                          </div>
                          <div className="text-sm text-gray-500">{p.model || p.description || p.MoTa}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{p.brand?.TenNCC || p.nhaCungCap?.TenNCC || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                        {p.category?.TenDM || p.danhMuc?.TenDM || 'N/A'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">
                        <div className="font-medium text-gray-900">
                          {formatPrice(p.price || p.GiaBan || 0)}
                        </div>
                        {(p.costPrice || p.GiaNhap) && (
                          <div className="text-xs text-gray-500">
                            Nhập: {formatPrice(p.costPrice || p.GiaNhap || 0)}
                          </div>
                        )}
                        {p.profitMargin && (
                          <div className="text-xs text-green-600">
                            Lãi: {p.profitMargin}%
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">
                        <div className={`font-medium ${(p.stock || p.SoLuongTon || 0) <= (p.minStock || 5) ? 'text-red-600' : 'text-gray-900'}`}>
                          {p.stock || p.SoLuongTon || 0}
                        </div>
                        <div className="text-xs text-gray-500">
                          Tối thiểu: {p.minStock || 5}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        p.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {p.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <button 
                          onClick={() => handleViewProduct(product)}
                          className="text-purple-600 hover:text-purple-900 p-1"
                          title="👁️ View"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleEditProduct(product)}
                          className="text-pink-600 hover:text-pink-900 p-1"
                          title="✏️ Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteProduct(p.id || p.MaSP || '')}
                          className="text-red-600 hover:text-red-900 p-1"
                          title="❌ Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-700">
          Hiển thị <span className="font-medium">1</span> đến <span className="font-medium">{filteredProducts.length}</span> 
          trong tổng số <span className="font-medium">{filteredProducts.length}</span> sản phẩm
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50" disabled>
            Trước
          </button>
          <button className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">
            1
          </button>
          <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50" disabled>
            Sau
          </button>
        </div>
      </div>

      {/* Product Form Modal */}
      <ProductFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
        onSave={handleSaveProduct}
        product={editingProduct}
        title={editingProduct ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
        categories={categories}
        suppliers={suppliers}
      />

      {/* Product Detail Modal */}
      {viewingProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Chi tiết sản phẩm</h3>
              <button
                onClick={() => setViewingProduct(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {(() => {
                const p = viewingProduct as any;
                return (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <img
                          src={p.image || p.HinhAnh || '/placeholder-product.jpg'}
                          alt={p.name || p.TenSP}
                          className="w-full h-64 object-cover rounded-lg"
                        />
                      </div>
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-xl font-semibold text-gray-900">{p.name || p.TenSP}</h4>
                          <p className="text-gray-600">{p.description || p.MoTa}</p>
                        </div>
                        <div className="space-y-2">
                          <div><span className="font-medium">SKU:</span> {p.sku || `SKU-${p.MaSP}`}</div>
                          <div><span className="font-medium">Thương hiệu:</span> {p.brand?.TenNCC || p.nhaCungCap?.TenNCC}</div>
                          <div><span className="font-medium">Danh mục:</span> {p.category?.TenDM || p.danhMuc?.TenDM}</div>
                          <div><span className="font-medium">Giá:</span> {formatPrice(p.price || p.GiaBan || 0)}</div>
                          <div><span className="font-medium">Tồn kho:</span> {p.stock || p.SoLuongTon || 0}</div>
                          <div><span className="font-medium">Trạng thái:</span> 
                            <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${getStockStatus(p.stock || p.SoLuongTon || 0).color}`}>
                              {getStockStatus(p.stock || p.SoLuongTon || 0).label}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })()}
              <div>
                <h5 className="font-medium text-gray-900 mb-2">Mô tả chi tiết</h5>
                <p className="text-gray-600">{viewingProduct.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};