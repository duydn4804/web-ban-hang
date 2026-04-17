import React from 'react';
import { Shield, Clock, RefreshCw, Phone } from 'lucide-react';

export const WarrantyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Chính sách bảo hành</h1>
          
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="flex items-start space-x-4">
                <Shield className="h-8 w-8 text-blue-600 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Bảo hành chính hãng</h3>
                  <p className="text-gray-600">Tất cả sản phẩm đều được bảo hành theo chính sách của nhà sản xuất</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="h-8 w-8 text-green-600 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Thời gian bảo hành</h3>
                  <p className="text-gray-600">Điện thoại: 12 tháng, Laptop: 24 tháng, Phụ kiện: 6 tháng</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <RefreshCw className="h-8 w-8 text-purple-600 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Đổi mới trong 7 ngày</h3>
                  <p className="text-gray-600">Đổi mới 100% nếu phát hiện lỗi của nhà sản xuất trong 7 ngày đầu</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="h-8 w-8 text-orange-600 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Hỗ trợ kỹ thuật</h3>
                  <p className="text-gray-600">Đội ngũ kỹ thuật viên chuyên nghiệp, hỗ trợ tận tình</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Điều kiện bảo hành</h2>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span>
                  <span>Sản phẩm còn trong thời hạn bảo hành</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span>
                  <span>Có đầy đủ tem bảo hành, hóa đơn mua hàng</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span>
                  <span>Lỗi do nhà sản xuất, không do tác động bên ngoài</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span>
                  <span>Sản phẩm chưa bị tháo dỡ, sửa chữa bởi bên thứ 3</span>
                </li>
              </ul>
            </div>

            <div className="border-t pt-8 mt-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Liên hệ bảo hành</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-600 mb-2"><strong>Hotline:</strong> 0123 456 789 (24/7)</p>
                <p className="text-gray-600 mb-2"><strong>Email:</strong> warranty@oopstore.com</p>
                <p className="text-gray-600"><strong>Địa chỉ:</strong> 96A, Đường Trần Phú, Phường Hà Đông, Hà Nội</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};