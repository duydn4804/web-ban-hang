import React, { useState, useEffect } from 'react';
import { X, Save, Upload } from 'lucide-react';
import { Product } from '../../types';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  product?: Product | null;
  title: string;
  categories?: any[];
  suppliers?: any[];
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  product,
  title,
  categories = [],
  suppliers = []
}) => {
  const [formData, setFormData] = useState({
  // Note: images are stored inside formData.images; no separate state needed
    name: '',
    brandId: '',
    supplierId: '',
    categoryId: '',
    sku: '',
    price: 0,
    originalPrice: 0,
    discount: 0,
    image: '',
    images: [] as string[],
    description: '',
    shortDescription: '',
    stock: 0,
    minStock: 0,
    maxStock: 0,
    featured: false,
    isNew: false,
    onSale: false,
    isActive: true,
    weight: 0,
    dimensions: {
      length: 0,
      width: 0,
      height: 0
    },
    warranty: '',
    costPrice: 0
  });

  useEffect(() => {
    if (product) {
      const p = product as any; // Cast để access fields
      setFormData({
        name: p.name || p.TenSP || '',
        brandId: p.brandId || p.MaNCC || '',
        supplierId: p.supplierId || p.MaNCC || '',
        categoryId: p.categoryId || p.MaDM || '',
        sku: p.sku || `SKU-${p.id || p.MaSP}` || '',
        price: p.price || p.GiaBan || 0,
        costPrice: p.costPrice || p.GiaNhap || 0,
        originalPrice: p.originalPrice || p.GiaBan || 0,
        discount: p.discount || 0,
        image: p.image || p.HinhAnh || '',
        images: (p as any).images || (p.image || p.HinhAnh ? [p.image || p.HinhAnh] : []),
        description: p.description || p.MoTa || '',
        shortDescription: p.shortDescription || p.MoTa || '',
        stock: p.stock || p.SoLuongTon || 0,
        minStock: (p as any).minStock || 5,
        maxStock: (p as any).maxStock || 100,
        featured: (p as any).featured || false,
        isNew: (p as any).isNew || false,
        onSale: (p as any).onSale || false,
        isActive: p.isActive !== undefined ? p.isActive : (p.TrangThai === 'Còn hàng'),
        weight: (p as any).weight || 0,
        dimensions: (p as any).dimensions || { length: 0, width: 0, height: 0 },
        warranty: (p as any).warranty || ''
      });
    } else {
      setFormData({
        name: '',
        brandId: '',
        supplierId: '',
        categoryId: '',
        sku: '',
        price: 0,
        costPrice: 0,
        originalPrice: 0,
        discount: 0,
        image: '',
        images: [],
        description: '',
        shortDescription: '',
        stock: 0,
        minStock: 0,
        maxStock: 0,
        featured: false,
        isNew: false,
        onSale: false,
        isActive: true,
        weight: 0,
        dimensions: { length: 0, width: 0, height: 0 },
        warranty: ''
      });
    }
  }, [product, isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (name.startsWith('dimensions.')) {
      const dimensionField = name.split('.')[1] as keyof typeof formData.dimensions;
      setFormData(prev => ({
        ...prev,
        dimensions: {
          ...prev.dimensions,
          [dimensionField]: parseFloat(value) || 0
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'number' ? (parseFloat(value) || 0) : value
      }));
    }
  };

  const handleRemoveImage = (index: number) => {
    setFormData(prev => {
      const filtered = prev.images.filter((_, i) => i !== index);
      return { ...prev, images: filtered, image: filtered[0] || '' };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  // (Legacy single file handler removed in unified implementation)

  // Unified image upload handler (replaces old main/additional distinction)
  const handleImagesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const maxImages = 10;
    const current = [...formData.images];
    const toProcess = Array.from(files).slice(0, maxImages - current.length);
    const readers: Promise<string>[] = toProcess.map(file => new Promise(resolve => {
      if (!file.type.startsWith('image/')) return resolve('');
      if (file.size > 3 * 1024 * 1024) return resolve('');
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    }));
    Promise.all(readers).then(results => {
      const valid = results.filter(Boolean) as string[];
      if (!valid.length) return;
      setFormData(prev => {
        const merged = [...prev.images, ...valid];
        return { ...prev, images: merged, image: merged[0] || '' };
      });
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h4 className="text-md font-medium text-gray-900">Thông tin cơ bản</h4>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tên sản phẩm *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  SKU *
                </label>
                <input
                  type="text"
                  name="sku"
                  value={formData.sku}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nhà cung cấp *
                  </label>
                  <select
                    name="supplierId"
                    value={formData.brandId}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, brandId: e.target.value, supplierId: e.target.value }));
                    }}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">Chọn nhà cung cấp</option>
                    {suppliers.map((supplier: any) => (
                      <option key={supplier.MaNCC || supplier.id} value={supplier.MaNCC || supplier.id}>
                        {supplier.TenNCC || supplier.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Danh mục *
                  </label>
                  <select
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">Chọn danh mục</option>
                    {categories.map((category: any) => (
                      <option key={category.MaDM || category.id} value={category.MaDM || category.id}>
                        {category.TenDM || category.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mô tả ngắn
                </label>
                <input
                  type="text"
                  name="shortDescription"
                  value={formData.shortDescription}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mô tả chi tiết
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Pricing & Inventory */}
            <div className="space-y-4">
              <h4 className="text-md font-medium text-gray-900">Giá cả & Kho hàng</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Giá bán *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Giá nhập *
                  </label>
                  <input
                    type="number"
                    name="costPrice"
                    value={formData.costPrice}
                    onChange={handleInputChange}
                    required
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Số lượng *
                  </label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    required
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tồn tối thiểu
                  </label>
                  <input
                    type="number"
                    name="minStock"
                    value={formData.minStock}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tồn tối đa
                  </label>
                  <input
                    type="number"
                    name="maxStock"
                    value={formData.maxStock}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hình ảnh sản phẩm</label>
                <div className="flex items-center space-x-3 mb-3">
                  <label className="w-10 h-10 flex items-center justify-center border border-dashed border-gray-400 rounded-lg text-gray-500 cursor-pointer hover:bg-gray-50" title="Thêm hình ảnh">
                    <Upload className="h-5 w-5" />
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImagesUpload}
                      className="hidden"
                    />
                  </label>
                  <span className="text-xs text-gray-400">Tối đa 10 ảnh, PNG/JPG ≤ 3MB</span>
                </div>
                {formData.images.length > 0 && (
                  <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                    {formData.images.map((image, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={image}
                          alt={`img-${index}`}
                          className={`w-full h-24 object-cover rounded-lg border ${index === 0 ? 'ring-2 ring-blue-500' : ''}`}
                          title={index === 0 ? 'Ảnh đại diện' : 'Ảnh'}
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                          title="Xóa"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Status & Features */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-900">Trạng thái & Tính năng</h4>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleInputChange}
                  className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-sm text-gray-700">Nổi bật</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="isNew"
                  checked={formData.isNew}
                  onChange={handleInputChange}
                  className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-sm text-gray-700">Mới</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="onSale"
                  checked={formData.onSale}
                  onChange={handleInputChange}
                  className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-sm text-gray-700">Giảm giá</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleInputChange}
                  className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-sm text-gray-700">Hoạt động</span>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors flex items-center space-x-2"
            >
              <Save className="h-4 w-4" />
              <span>Lưu</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
