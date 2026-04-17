import React, { useState } from 'react';
import { MapPin, Plus, Edit2, Trash2, Home, Building2, Star } from 'lucide-react';
import { useAddress } from '../../contexts/AddressContext';
import { useAuth } from '../../contexts/AuthContext';
import { DiaChi } from '../../types';

export const AddressManagement: React.FC = () => {
  const { user } = useAuth();
  const { getAddresses, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useAddress();
  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<DiaChi | null>(null);
  const [formData, setFormData] = useState({
    DiaChi: '',
    LoaiDiaChi: 'Nhà riêng' as 'Nhà riêng' | 'Văn phòng' | 'Khác',
    MacDinh: false
  });

  if (!user) return null;

  const addresses = getAddresses(user.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.DiaChi.trim()) {
      alert('Vui lòng nhập địa chỉ!');
      return;
    }

    if (editingAddress) {
      updateAddress(editingAddress.MaDiaChi, formData);
    } else {
      addAddress({
        MaND: user.id,
        ...formData
      });
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      DiaChi: '',
      LoaiDiaChi: 'Nhà riêng',
      MacDinh: false
    });
    setEditingAddress(null);
    setShowForm(false);
  };

  const handleEdit = (address: DiaChi) => {
    setEditingAddress(address);
    setFormData({
      DiaChi: address.DiaChi,
      LoaiDiaChi: address.LoaiDiaChi as any,
      MacDinh: address.MacDinh || false
    });
    setShowForm(true);
  };

  const handleDelete = (addressId: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa địa chỉ này?')) {
      deleteAddress(addressId);
    }
  };

  const handleSetDefault = (addressId: string) => {
    setDefaultAddress(addressId, user.id);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'Nhà riêng':
        return <Home className="h-5 w-5" />;
      case 'Văn phòng':
        return <Building2 className="h-5 w-5" />;
      default:
        return <MapPin className="h-5 w-5" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Địa chỉ của tôi</h2>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Thêm địa chỉ mới</span>
          </button>
        </div>

        {/* Address Form */}
        {showForm && (
          <div className="mb-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              {editingAddress ? 'Chỉnh sửa địa chỉ' : 'Thêm địa chỉ mới'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Địa chỉ */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Địa chỉ <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.DiaChi}
                  onChange={(e) => setFormData({ ...formData, DiaChi: e.target.value })}
                  rows={3}
                  placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>

              {/* Loại địa chỉ */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loại địa chỉ
                </label>
                <div className="flex space-x-4">
                  {(['Nhà riêng', 'Văn phòng', 'Khác'] as const).map((type) => (
                    <label key={type} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="addressType"
                        value={type}
                        checked={formData.LoaiDiaChi === type}
                        onChange={(e) => setFormData({ ...formData, LoaiDiaChi: e.target.value as any })}
                        className="text-purple-600 focus:ring-purple-500"
                      />
                      <span className="text-gray-700">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Địa chỉ mặc định */}
              <div>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.MacDinh}
                    onChange={(e) => setFormData({ ...formData, MacDinh: e.target.checked })}
                    className="rounded text-purple-600 focus:ring-purple-500"
                  />
                  <span className="text-gray-700">Đặt làm địa chỉ mặc định</span>
                </label>
              </div>

              {/* Buttons */}
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-2 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors"
                >
                  {editingAddress ? 'Cập nhật' : 'Thêm địa chỉ'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Address List */}
        {addresses.length === 0 ? (
          <div className="text-center py-12">
            <MapPin className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">Bạn chưa có địa chỉ nào</p>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors"
            >
              Thêm địa chỉ đầu tiên
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {addresses.map((address) => (
              <div
                key={address.MaDiaChi}
                className={`p-4 rounded-lg border-2 transition-all ${
                  address.MacDinh
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className={`mt-1 ${address.MacDinh ? 'text-purple-600' : 'text-gray-400'}`}>
                      {getIcon(address.LoaiDiaChi)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`font-medium ${address.MacDinh ? 'text-purple-700' : 'text-gray-800'}`}>
                          {address.LoaiDiaChi}
                        </span>
                        {address.MacDinh && (
                          <span className="flex items-center space-x-1 px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                            <Star className="h-3 w-3 fill-current" />
                            <span>Mặc định</span>
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm">{address.DiaChi}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 ml-4">
                    {!address.MacDinh && (
                      <button
                        onClick={() => handleSetDefault(address.MaDiaChi)}
                        className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                        title="Đặt làm mặc định"
                      >
                        <Star className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      onClick={() => handleEdit(address)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Chỉnh sửa"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    {!address.MacDinh && (
                      <button
                        onClick={() => handleDelete(address.MaDiaChi)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Xóa"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
