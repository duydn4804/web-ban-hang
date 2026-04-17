import React from 'react';
import { RefreshCw, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export const ReturnPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Chính sách đổi trả</h1>
          
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="flex items-start space-x-4">
                <RefreshCw className="h-8 w-8 text-blue-600 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Đổi trả miễn phí</h3>
                  <p className="text-gray-600">Đổi trả miễn phí trong vòng 15 ngày với sản phẩm chưa sử dụng</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="h-8 w-8 text-green-600 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Thời gian đổi trả</h3>
                  <p className="text-gray-600">15 ngày cho sản phẩm thường, 7 ngày cho sản phẩm khuyến mãi</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="h-8 w-8 text-purple-600 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Hoàn tiền nhanh</h3>
                  <p className="text-gray-600">Hoàn tiền trong 3-5 ngày làm việc sau khi nhận hàng trả</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <AlertCircle className="h-8 w-8 text-orange-600 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Kiểm tra kỹ lưỡng</h3>
                  <p className="text-gray-600">Tất cả sản phẩm trả được kiểm tra chất lượng trước khi hoàn tiền</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Điều kiện đổi trả</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-green-600 mb-3">✅ Được đổi trả khi:</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2"></span>
                      <span>Sản phẩm còn nguyên seal, chưa kích hoạt</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2"></span>
                      <span>Có đầy đủ hộp, phụ kiện đi kèm</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2"></span>
                      <span>Có hóa đơn mua hàng hợp lệ</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2"></span>
                      <span>Sản phẩm lỗi do nhà sản xuất</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-green-600 rounded-full mt-2"></span>
                      <span>Giao sai sản phẩm</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-red-600 mb-3">❌ Không được đổi trả khi:</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2"></span>
                      <span>Sản phẩm đã kích hoạt bảo hành</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2"></span>
                      <span>Thiếu phụ kiện, hộp đựng</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2"></span>
                      <span>Có dấu hiệu sử dụng, trầy xước</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2"></span>
                      <span>Quá thời hạn đổi trả</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-2 h-2 bg-red-600 rounded-full mt-2"></span>
                      <span>Sản phẩm bị hư hỏng do người dùng</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="border-t pt-8 mt-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Quy trình đổi trả</h2>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-blue-600">1</span>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Liên hệ</h4>
                  <p className="text-sm text-gray-600">Gọi hotline hoặc chat với chúng tôi</p>
                </div>

                <div className="text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-green-600">2</span>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Đóng gói</h4>
                  <p className="text-sm text-gray-600">Đóng gói sản phẩm như ban đầu</p>
                </div>

                <div className="text-center">
                  <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-purple-600">3</span>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Gửi hàng</h4>
                  <p className="text-sm text-gray-600">Gửi về cửa hàng qua đường bưu điện</p>
                </div>

                <div className="text-center">
                  <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-orange-600">4</span>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Hoàn tiền</h4>
                  <p className="text-sm text-gray-600">Nhận tiền hoàn trong 3-5 ngày</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-8 mt-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Thông tin liên hệ đổi trả</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-600 mb-2"><strong>Hotline đổi trả:</strong> 0123 456 789 (24/7)</p>
                <p className="text-gray-600 mb-2"><strong>Email:</strong> return@oopstore.com</p>
                <p className="text-gray-600"><strong>Địa chỉ trả hàng:</strong> 96A, Đường Trần Phú, Phường Hà Đông, Hà Nội</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};