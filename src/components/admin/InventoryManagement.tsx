import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Eye, X, Save, Package, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { mockInventory, mockProducts, mockSuppliers } from '../../data/mockData';
import { Inventory, Product, Supplier } from '../../types';

export const InventoryManagement: React.FC = () => {
  const [inventory, setInventory] = useState<Inventory[]>(mockInventory);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Inventory | null>(null);
  const [viewingItem, setViewingItem] = useState<Inventory | null>(null);
  const [formData, setFormData] = useState({
    productId: '',
    supplierId: '',
    quantityIn: 0,
    quantityOut: 0,
    unitCost: 0,
    notes: ''
  });

  const filteredInventory = inventory.filter(item => {
    const product = mockProducts.find(p => p.id === item.productId);
    const supplier = mockSuppliers.find(s => s.id === item.supplierId);
    return (
      product?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      supplier?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.notes?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const getProduct = (productId: string) => mockProducts.find(p => p.id === productId);
  const getSupplier = (supplierId: string) => mockSuppliers.find(s => s.id === supplierId);

  const getStockStatus = (available: number, product: Product | undefined) => {
    if (!product) return { label: 'Không xác định', color: 'bg-gray-100 text-gray-800' };
    if (available === 0) return { label: 'Hết hàng', color: 'bg-red-100 text-red-800' };
    if (available <= product.minStock) return { label: 'Sắp hết', color: 'bg-yellow-100 text-yellow-800' };
    if (available >= product.maxStock) return { label: 'Quá nhiều', color: 'bg-blue-100 text-blue-800' };
    return { label: 'Bình thường', color: 'bg-green-100 text-green-800' };
  };

  const handleAddItem = () => {
    setEditingItem(null);
    setFormData({
      productId: '',
      supplierId: '',
      quantityIn: 0,
      quantityOut: 0,
      unitCost: 0,
      notes: ''
    });
    setIsModalOpen(true);
  };

  const handleEditItem = (item: Inventory) => {
    setEditingItem(item);
    setFormData({
      productId: item.productId,
      supplierId: item.supplierId,
      quantityIn: item.quantityIn,
      quantityOut: item.quantityOut,
      unitCost: item.unitCost,
      notes: item.notes || ''
    });
    setIsModalOpen(true);
  };

  const handleViewItem = (item: Inventory) => {
    setViewingItem(item);
  };

  const handleDeleteItem = (itemId: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa bản ghi kho này?')) {
      setInventory(prev => prev.filter(i => i.id !== itemId));
    }
  };

  const handleSaveItem = () => {
    if (!formData.productId || !formData.supplierId) return;

    const quantityAvailable = formData.quantityIn - formData.quantityOut;
    const totalValue = quantityAvailable * formData.unitCost;

    if (editingItem) {
      // Update existing item
      setInventory(prev => prev.map(i => 
        i.id === editingItem.id 
          ? { 
              ...i, 
              ...formData,
              quantityAvailable,
              totalValue,
              lastUpdated: new Date().toISOString(),
              updatedAt: new Date().toISOString() 
            }
          : i
      ));
    } else {
      // Add new item
      const newItem: Inventory = {
        ...formData,
        id: Date.now().toString(),
        quantityAvailable,
        totalValue,
        lastUpdated: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setInventory(prev => [...prev, newItem]);
    }
    
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? (parseFloat(value) || 0) : value
    }));
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const lowStockItems = inventory.filter(item => {
    const product = getProduct(item.productId);
    return product && item.quantityAvailable <= product.minStock;
  });

  const totalValue = inventory.reduce((sum, item) => sum + item.totalValue, 0);

  // Total products = total products in catalog (not just in inventory)
  const totalProducts = mockProducts.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Quản lý kho hàng</h2>
          <p className="text-gray-600">Theo dõi và quản lý tồn kho sản phẩm</p>
        </div>
        <button 
          onClick={handleAddItem}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm bản ghi kho</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tổng sản phẩm</p>
              <p className="text-2xl font-bold text-gray-900">{totalProducts}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tổng giá trị</p>
              <p className="text-2xl font-bold text-green-600">{formatPrice(totalValue)}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Sắp hết hàng</p>
              <p className="text-2xl font-bold text-yellow-600">{lowStockItems.length}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-full">
              <AlertTriangle className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Hết hàng</p>
              <p className="text-2xl font-bold text-red-600">
                {inventory.filter(item => item.quantityAvailable === 0).length}
              </p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <TrendingDown className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Tìm kiếm theo sản phẩm, nhà cung cấp..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sản phẩm
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nhà cung cấp
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nhập
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Xuất
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tồn kho
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Đơn giá
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tổng giá trị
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
              {filteredInventory.map((item) => {
                const product = getProduct(item.productId);
                const supplier = getSupplier(item.supplierId);
                const stockStatus = getStockStatus(item.quantityAvailable, product);
                
                return (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          className="h-10 w-10 rounded-lg object-cover"
                          src={product?.image || ''}
                          alt={product?.name || ''}
                        />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{product?.name || 'N/A'}</div>
                          <div className="text-sm text-gray-500">SKU: {product?.sku || 'N/A'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{supplier?.name || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.quantityIn}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.quantityOut}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{item.quantityAvailable}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{formatPrice(item.unitCost)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{formatPrice(item.totalValue)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${stockStatus.color}`}>
                        {stockStatus.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <button 
                          onClick={() => handleViewItem(item)}
                          className="text-blue-600 hover:text-blue-900 p-1"
                          title="Xem chi tiết"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleEditItem(item)}
                          className="text-green-600 hover:text-green-900 p-1"
                          title="Chỉnh sửa"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteItem(item.id)}
                          className="text-red-600 hover:text-red-900 p-1"
                          title="Xóa"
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

        {filteredInventory.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Package className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy bản ghi kho</h3>
            <p className="text-gray-500">Thử thay đổi từ khóa tìm kiếm hoặc thêm bản ghi mới</p>
          </div>
        )}
      </div>

      {/* Inventory Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingItem ? 'Chỉnh sửa bản ghi kho' : 'Thêm bản ghi kho mới'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSaveItem(); }} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sản phẩm *
                  </label>
                  <select
                    name="productId"
                    value={formData.productId}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Chọn sản phẩm</option>
                    {mockProducts.map(product => (
                      <option key={product.id} value={product.id}>{product.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nhà cung cấp *
                  </label>
                  <select
                    name="supplierId"
                    value={formData.supplierId}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Chọn nhà cung cấp</option>
                    {mockSuppliers.map(supplier => (
                      <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Số lượng nhập
                  </label>
                  <input
                    type="number"
                    name="quantityIn"
                    value={formData.quantityIn}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Số lượng xuất
                  </label>
                  <input
                    type="number"
                    name="quantityOut"
                    value={formData.quantityOut}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Đơn giá *
                  </label>
                  <input
                    type="number"
                    name="unitCost"
                    value={formData.unitCost}
                    onChange={handleInputChange}
                    required
                    min="0"
                    step="1000"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tồn kho hiện tại
                  </label>
                  <input
                    type="number"
                    value={formData.quantityIn - formData.quantityOut}
                    disabled
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ghi chú
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex items-center justify-end space-x-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>Lưu</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Inventory Detail Modal */}
      {viewingItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Chi tiết bản ghi kho</h3>
              <button
                onClick={() => setViewingItem(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center space-x-4">
                <img
                  className="h-16 w-16 rounded-lg object-cover"
                  src={getProduct(viewingItem.productId)?.image || ''}
                  alt={getProduct(viewingItem.productId)?.name || ''}
                />
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">
                    {getProduct(viewingItem.productId)?.name || 'N/A'}
                  </h4>
                  <p className="text-gray-600">
                    Nhà cung cấp: {getSupplier(viewingItem.supplierId)?.name || 'N/A'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h5 className="font-medium text-gray-900">Thông tin kho</h5>
                  <div className="space-y-2">
                    <div><span className="font-medium">Số lượng nhập:</span> {viewingItem.quantityIn}</div>
                    <div><span className="font-medium">Số lượng xuất:</span> {viewingItem.quantityOut}</div>
                    <div><span className="font-medium">Tồn kho hiện tại:</span> {viewingItem.quantityAvailable}</div>
                    <div><span className="font-medium">Đơn giá:</span> {formatPrice(viewingItem.unitCost)}</div>
                    <div><span className="font-medium">Tổng giá trị:</span> {formatPrice(viewingItem.totalValue)}</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h5 className="font-medium text-gray-900">Thông tin khác</h5>
                  <div className="space-y-2">
                    <div><span className="font-medium">Cập nhật lần cuối:</span> {new Date(viewingItem.lastUpdated).toLocaleString('vi-VN')}</div>
                    <div><span className="font-medium">Trạng thái:</span> 
                      <span className={`ml-2 px-2 py-1 text-xs font-semibold rounded-full ${
                        getStockStatus(viewingItem.quantityAvailable, getProduct(viewingItem.productId)).color
                      }`}>
                        {getStockStatus(viewingItem.quantityAvailable, getProduct(viewingItem.productId)).label}
                      </span>
                    </div>
                    {viewingItem.notes && (
                      <div><span className="font-medium">Ghi chú:</span> {viewingItem.notes}</div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <span className="text-sm text-gray-500">
                  Tạo: {new Date(viewingItem.createdAt).toLocaleDateString('vi-VN')}
                </span>
                <span className="text-sm text-gray-500">
                  Cập nhật: {new Date(viewingItem.updatedAt).toLocaleDateString('vi-VN')}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
