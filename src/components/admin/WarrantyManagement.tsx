import React, { useState, useEffect } from 'react';
import { Shield, Plus, Edit2, Trash2, Search, AlertTriangle, X } from 'lucide-react';
import { BaoHanh, Product } from '../../types';

export const WarrantyManagement: React.FC = () => {
  const [warranties, setWarranties] = useState<BaoHanh[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editingWarranty, setEditingWarranty] = useState<BaoHanh | null>(null);
  const [warrantyToDelete, setWarrantyToDelete] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    MaSP: '',
    ThoiGianBaoHanh: 12,
    MoTaBH: ''
  });

  // Load data
  useEffect(() => {
    const savedWarranties = localStorage.getItem('warranties');
    if (savedWarranties) {
      setWarranties(JSON.parse(savedWarranties));
    } else {
      // Initial warranty data
      const initialWarranties: BaoHanh[] = [
        {
          MaBH: 'BH000001',
          MaSP: '1',
          ThoiGianBaoHanh: 12,
          MoTaBH: 'Bảo hành chính hãng Apple 12 tháng toàn cầu. Bảo hành 1 đổi 1 trong 30 ngày đầu nếu có lỗi từ nhà sản xuất.'
        },
        {
          MaBH: 'BH000002',
          MaSP: '2',
          ThoiGianBaoHanh: 24,
          MoTaBH: 'Bảo hành chính hãng Samsung tại Việt Nam. Bảo hành phần cứng 24 tháng, phần mềm 12 tháng.'
        }
      ];
      setWarranties(initialWarranties);
      localStorage.setItem('warranties', JSON.stringify(initialWarranties));
    }

    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }
  }, []);

  // Save to localStorage when warranties change
  useEffect(() => {
    if (warranties.length > 0) {
      localStorage.setItem('warranties', JSON.stringify(warranties));
    }
  }, [warranties]);

  const filteredWarranties = warranties.filter(warranty => {
    if (!searchTerm) return true;
    const product = products.find(p => (p.MaSP || p.id) === warranty.MaSP);
    const productName = product?.TenSP || product?.name || '';
    return (
      productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      warranty.MoTaBH?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const handleOpenForm = (warranty?: BaoHanh) => {
    if (warranty) {
      setEditingWarranty(warranty);
      setFormData({
        MaSP: warranty.MaSP,
        ThoiGianBaoHanh: warranty.ThoiGianBaoHanh,
        MoTaBH: warranty.MoTaBH || ''
      });
    } else {
      setEditingWarranty(null);
      setFormData({
        MaSP: '',
        ThoiGianBaoHanh: 12,
        MoTaBH: ''
      });
    }
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingWarranty(null);
    setFormData({
      MaSP: '',
      ThoiGianBaoHanh: 12,
      MoTaBH: ''
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingWarranty) {
      // Update existing warranty
      setWarranties(prev => prev.map(w => 
        w.MaBH === editingWarranty.MaBH
          ? { ...editingWarranty, ...formData }
          : w
      ));
    } else {
      // Create new warranty
      const newWarranty: BaoHanh = {
        MaBH: `BH${Date.now().toString().slice(-6)}`,
        ...formData
      };
      setWarranties(prev => [...prev, newWarranty]);
    }

    handleCloseForm();
  };

  const handleDelete = (warrantyId: string) => {
    setWarrantyToDelete(warrantyId);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (warrantyToDelete) {
      setWarranties(prev => prev.filter(w => w.MaBH !== warrantyToDelete));
    }
    setDeleteModalOpen(false);
    setWarrantyToDelete(null);
  };

  const getProductName = (productId: string): string => {
    const product = products.find(p => (p.MaSP || p.id) === productId);
    return product?.TenSP || product?.name || 'Không xác định';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Quản lý bảo hành</h2>
          <p className="text-gray-500 mt-1">Quản lý thông tin bảo hành sản phẩm</p>
        </div>
        <button
          onClick={() => handleOpenForm()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Thêm bảo hành</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm theo sản phẩm, điều kiện hoặc mô tả..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Warranties Table */}
      {filteredWarranties.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <Shield className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Không có thông tin bảo hành</h3>
          <p className="text-gray-500 mb-4">
            {searchTerm ? 'Không tìm thấy bảo hành phù hợp' : 'Bắt đầu thêm thông tin bảo hành cho sản phẩm'}
          </p>
          {!searchTerm && (
            <button
              onClick={() => handleOpenForm()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Thêm bảo hành đầu tiên</span>
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mã bảo hành
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sản phẩm
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Thời gian
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mô tả bảo hành
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredWarranties.map((warranty) => (
                  <tr key={warranty.MaBH} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{warranty.MaBH}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{getProductName(warranty.MaSP)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {warranty.ThoiGianBaoHanh} tháng
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {warranty.MoTaBH || '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleOpenForm(warranty)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Chỉnh sửa"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(warranty.MaBH)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Xóa"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Form Modal */}
      {formOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingWarranty ? 'Chỉnh sửa bảo hành' : 'Thêm bảo hành mới'}
              </h3>
              <button
                onClick={handleCloseForm}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sản phẩm *
                </label>
                <select
                  value={formData.MaSP}
                  onChange={(e) => setFormData({ ...formData, MaSP: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">-- Chọn sản phẩm --</option>
                  {products.map(product => (
                    <option key={product.MaSP || product.id} value={product.MaSP || product.id}>
                      {product.TenSP || product.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Thời gian bảo hành (tháng) *
                </label>
                <input
                  type="number"
                  min="1"
                  max="120"
                  value={formData.ThoiGianBaoHanh}
                  onChange={(e) => setFormData({ ...formData, ThoiGianBaoHanh: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mô tả bảo hành *
                </label>
                <textarea
                  value={formData.MoTaBH}
                  onChange={(e) => setFormData({ ...formData, MoTaBH: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows={5}
                  placeholder="Nhập mô tả chi tiết về bảo hành (điều kiện, chính sách, lưu ý...)..."
                  required
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingWarranty ? 'Cập nhật' : 'Thêm mới'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center mb-4">
              <AlertTriangle className="h-6 w-6 text-red-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Xác nhận xóa bảo hành</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Bạn có chắc chắn muốn xóa thông tin bảo hành này? Hành động này không thể hoàn tác.
            </p>
            <div className="flex items-center justify-end space-x-3">
              <button
                onClick={() => {
                  setDeleteModalOpen(false);
                  setWarrantyToDelete(null);
                }}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
