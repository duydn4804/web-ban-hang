import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Edit2, Save, X, Camera, Shield, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useOrders } from '../../contexts/OrderContext';
import { api } from '../../services/api';

export const UserProfile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { getUserOrders, refreshTrigger } = useOrders();
  const [orderStats, setOrderStats] = useState({
    total: 0,
    delivered: 0,
    processing: 0,
    cancelled: 0
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordError, setPasswordError] = useState('');
  const [addressType, setAddressType] = useState('Địa chỉ nhà'); // Lưu loại địa chỉ
  const [editedProfile, setEditedProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    dateOfBirth: user?.dateOfBirth || '',
    avatar: user?.avatar || ''
  });

  // Fetch address from DB if not in user object
  useEffect(() => {
    const loadAddress = async () => {
      if (user && user.id && (!user.address || user.address.trim() === '')) {
        try {
          const addressData = await api.getUserAddress(user.id);
          if (addressData.exists && addressData.address) {
            setEditedProfile(prev => ({ ...prev, address: addressData.address }));
            setAddressType(addressData.addressType || 'Địa chỉ nhà'); // Lưu loại địa chỉ
            // Also update user object in auth context
            if (updateProfile) {
              updateProfile({ address: addressData.address });
            }
          }
        } catch (error) {
          console.error('Failed to load address from DB:', error);
        }
      } else if (user && user.id) {
        // Nếu đã có địa chỉ, vẫn cần lấy loại địa chỉ từ DB
        try {
          const addressData = await api.getUserAddress(user.id);
          if (addressData.exists) {
            setAddressType(addressData.addressType || 'Địa chỉ nhà');
          }
        } catch (error) {
          console.error('Failed to load address type from DB:', error);
        }
      }
    };
    loadAddress();
  }, [user, updateProfile]);

  // Calculate order statistics
  useEffect(() => {
    const calcStats = async () => {
      if (user && user.id) {
        const userOrders = await getUserOrders(user.id);
        const stats = {
          total: userOrders.length,
          delivered: userOrders.filter(o => (o.TrangThai === 'Hoàn tất') || (o.status === 'delivered')).length,
          processing: userOrders.filter(o => {
            const st = (o.TrangThai || o.status || '').toLowerCase();
            return ['chờ xử lý','đã xác nhận','đang giao','processing','pending'].some(x => st.includes(x.split(' ')[0]));
          }).length,
          cancelled: userOrders.filter(o => (o.TrangThai === 'Hủy') || (o.status === 'cancelled')).length
        };
        setOrderStats(stats);
      } else {
        setOrderStats({ total: 0, delivered: 0, processing: 0, cancelled: 0 });
      }
    };
    calcStats();
  }, [user, getUserOrders, refreshTrigger]);

  const handleSave = () => {
    if (updateProfile) {
      updateProfile(editedProfile, addressType); // Truyền addressType để giữ nguyên loại địa chỉ
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || '',
      dateOfBirth: user?.dateOfBirth || '',
      avatar: user?.avatar || ''
    });
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setEditedProfile(prev => ({ ...prev, [field]: value }));
  };

  const handlePasswordChange = (field: string, value: string) => {
    setPasswordForm(prev => ({ ...prev, [field]: value }));
    setPasswordError('');
  };

  const handleChangePassword = () => {
    setIsChangePasswordOpen(true);
  };

  const handleSavePassword = () => {
    // Validate password form
    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      setPasswordError('Vui lòng điền đầy đủ thông tin');
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setPasswordError('Mật khẩu mới phải có ít nhất 6 ký tự');
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('Xác nhận mật khẩu không khớp');
      return;
    }

    // Mock password validation (in real app, this would call your API)
    if (passwordForm.currentPassword !== 'test123' && passwordForm.currentPassword !== 'admin123') {
      setPasswordError('Mật khẩu hiện tại không đúng');
      return;
    }

    // Success
    alert('Đổi mật khẩu thành công!');
    setIsChangePasswordOpen(false);
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  const handleCancelPassword = () => {
    setIsChangePasswordOpen(false);
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setPasswordError('');
  };

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <User className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Chưa đăng nhập</h3>
          <p className="text-gray-500">Vui lòng đăng nhập để xem thông tin tài khoản.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                  {editedProfile.avatar ? (
                    <img
                      src={editedProfile.avatar}
                      alt="Avatar"
                      className="w-18 h-18 rounded-full object-cover"
                    />
                  ) : (
                    <User className="h-10 w-10 text-gray-400" />
                  )}
                </div>
                {isEditing && (
                  <button className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors">
                    <Camera className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="text-white">
                <h1 className="text-2xl font-bold">{user.name}</h1>
                <p className="opacity-90">{user.email}</p>
                <div className="flex items-center mt-2">
                  <Shield className="h-4 w-4 mr-2" />
                  <span className="text-sm">
                    {user.role === 'admin' ? 'Quản trị viên' : 'Khách hàng'}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={isEditing ? handleSave : () => setIsEditing(true)}
              className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center space-x-2"
            >
              {isEditing ? (
                <>
                  <Save className="h-4 w-4" />
                  <span>Lưu</span>
                </>
              ) : (
                <>
                  <Edit2 className="h-4 w-4" />
                  <span>Chỉnh sửa</span>
                </>
              )}
            </button>
          </div>
          {isEditing && (
            <button
              onClick={handleCancel}
              className="mt-3 bg-red-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center space-x-2"
            >
              <X className="h-4 w-4" />
              <span>Hủy</span>
            </button>
          )}
        </div>

        {/* Profile Information */}
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Thông tin cá nhân</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Họ và tên */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="h-4 w-4 inline mr-2" />
                Họ và tên
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Nhập họ và tên"
                />
              ) : (
                <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">{user.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Mail className="h-4 w-4 inline mr-2" />
                Email
              </label>
              {isEditing ? (
                <input
                  type="email"
                  value={editedProfile.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Nhập email"
                />
              ) : (
                <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">{user.email}</p>
              )}
            </div>

            {/* Số điện thoại */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="h-4 w-4 inline mr-2" />
                Số điện thoại
              </label>
              {isEditing ? (
                <input
                  type="tel"
                  value={editedProfile.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Nhập số điện thoại"
                />
              ) : (
                <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">
                  {user.phone || 'Chưa cập nhật'}
                </p>
              )}
            </div>

            {/* Ngày sinh */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-2" />
                Ngày sinh
              </label>
              {isEditing ? (
                <input
                  type="date"
                  value={editedProfile.dateOfBirth}
                  onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">
                  {user.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString('vi-VN') : 'Chưa cập nhật'}
                </p>
              )}
            </div>
          </div>

          {/* Địa chỉ */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="h-4 w-4 inline mr-2" />
              Địa chỉ
            </label>
            {isEditing ? (
              <textarea
                value={editedProfile.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nhập địa chỉ"
              />
            ) : (
              <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">
                {editedProfile.address || user.address || 'Chưa cập nhật'}
              </p>
            )}
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-gray-50 px-6 py-4 border-t">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Thống kê tài khoản</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{orderStats.total}</div>
              <div className="text-sm text-gray-600">Đơn hàng</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{orderStats.delivered}</div>
              <div className="text-sm text-gray-600">Đã giao</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{orderStats.processing}</div>
              <div className="text-sm text-gray-600">Đang xử lý</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{orderStats.cancelled}</div>
              <div className="text-sm text-gray-600">Đã hủy</div>
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div className="px-6 py-4 border-t">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Bảo mật</h3>
          <div className="space-y-3">
            <button 
              onClick={handleChangePassword}
              className="w-full md:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Lock className="h-4 w-4" />
              <span>Đổi mật khẩu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Change Password Modal */}
      {isChangePasswordOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <Lock className="h-6 w-6 text-blue-600 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900">Đổi mật khẩu</h3>
              </div>
              <button
                onClick={handleCancelPassword}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Current Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mật khẩu hiện tại *
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    value={passwordForm.currentPassword}
                    onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Nhập mật khẩu hiện tại"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    {showCurrentPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mật khẩu mới *
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={passwordForm.newPassword}
                    onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Nhập mật khẩu mới (ít nhất 6 ký tự)"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    {showNewPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Xác nhận mật khẩu mới *
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={passwordForm.confirmPassword}
                    onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Nhập lại mật khẩu mới"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {passwordError && (
                <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                  {passwordError}
                </div>
              )}

              {/* Security Tips */}
              <div className="bg-blue-50 p-3 rounded-lg">
                <h4 className="text-sm font-medium text-blue-900 mb-2">Gợi ý bảo mật:</h4>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>• Sử dụng ít nhất 8 ký tự</li>
                  <li>• Kết hợp chữ hoa, chữ thường, số và ký tự đặc biệt</li>
                  <li>• Không sử dụng thông tin cá nhân dễ đoán</li>
                </ul>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end space-x-3 mt-6">
              <button
                onClick={handleCancelPassword}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={handleSavePassword}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Save className="h-4 w-4" />
                <span>Lưu mật khẩu</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
