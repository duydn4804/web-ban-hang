import React from 'react';
import { ShoppingCart, Search, CreditCard, Truck, Phone, CheckCircle } from 'lucide-react';

export const ShoppingGuidePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Hướng dẫn sử dụng hệ thống</h1>
          
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Quy trình thao tác trong bài tập lớn OOP</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <Search className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">1. Tìm sản phẩm</h3>
                <p className="text-gray-600 text-sm">Sử dụng thanh tìm kiếm hoặc duyệt theo danh mục để tìm sản phẩm mong muốn</p>
              </div>

              <div className="text-center p-6 bg-green-50 rounded-lg">
                <ShoppingCart className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">2. Thêm vào giỏ</h3>
                <p className="text-gray-600 text-sm">Click "Thêm vào giỏ hàng" và chọn số lượng sản phẩm cần mua</p>
              </div>

              <div className="text-center p-6 bg-purple-50 rounded-lg">
                <CreditCard className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">3. Thanh toán</h3>
                <p className="text-gray-600 text-sm">Chọn phương thức thanh toán và điền thông tin giao hàng</p>
              </div>
            </div>

            <div className="border-t pt-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Chi tiết từng bước</h2>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Search className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Bước 1: Tìm kiếm sản phẩm</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span>
                        <span>Sử dụng thanh tìm kiếm ở đầu trang để tìm sản phẩm theo tên</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span>
                        <span>Duyệt theo danh mục: Điện thoại, Máy tính, Tablet, Phụ kiện</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span>
                        <span>Sử dụng bộ lọc để tìm sản phẩm theo giá, thương hiệu</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2"></span>
                        <span>Xem chi tiết sản phẩm bằng cách click vào hình ảnh</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <ShoppingCart className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Bước 2: Thêm vào giỏ hàng</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-green-600 rounded-full mt-2"></span>
                        <span>Chọn màu sắc, dung lượng (nếu có) trước khi thêm vào giỏ</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-green-600 rounded-full mt-2"></span>
                        <span>Điều chỉnh số lượng sản phẩm cần mua</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-green-600 rounded-full mt-2"></span>
                        <span>Click "Thêm vào giỏ hàng" để lưu sản phẩm</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-green-600 rounded-full mt-2"></span>
                        <span>Tiếp tục mua sắm hoặc xem giỏ hàng để thanh toán</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <CreditCard className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Bước 3: Thanh toán</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-purple-600 rounded-full mt-2"></span>
                        <span>Điền đầy đủ thông tin giao hàng: Họ tên, số điện thoại, địa chỉ</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-purple-600 rounded-full mt-2"></span>
                        <span>Chọn phương thức thanh toán: COD, Chuyển khoản, VNPAY</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-purple-600 rounded-full mt-2"></span>
                        <span>Chọn phương thức vận chuyển phù hợp</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-purple-600 rounded-full mt-2"></span>
                        <span>Kiểm tra lại đơn hàng và click "Đặt hàng"</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Truck className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Bước 4: Theo dõi đơn hàng</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-orange-600 rounded-full mt-2"></span>
                        <span>Nhận email xác nhận đơn hàng ngay sau khi đặt</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-orange-600 rounded-full mt-2"></span>
                        <span>Theo dõi tình trạng đơn hàng trong mục "Lịch sử đơn hàng"</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-orange-600 rounded-full mt-2"></span>
                        <span>Nhận thông báo khi đơn hàng được giao cho đơn vị vận chuyển</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-2 h-2 bg-orange-600 rounded-full mt-2"></span>
                        <span>Kiểm tra hàng kỹ trước khi thanh toán (với COD)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-8 mt-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Phương thức thanh toán</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">💵 Thanh toán khi nhận hàng (COD)</h4>
                  <p className="text-gray-600 text-sm">Thanh toán bằng tiền mặt khi nhận hàng tại nhà</p>
                </div>

                <div className="bg-green-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">🏦 Chuyển khoản ngân hàng</h4>
                  <p className="text-gray-600 text-sm">Chuyển khoản trước, giao hàng sau khi xác nhận</p>
                </div>

                <div className="bg-purple-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">💳 VNPAY</h4>
                  <p className="text-gray-600 text-sm">Thanh toán online qua thẻ ATM, Visa, MasterCard</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-8 mt-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Cần hỗ trợ?</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center space-x-4 mb-4">
                  <Phone className="h-6 w-6 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-800">Hotline hỗ trợ: 0123 456 789</p>
                    <p className="text-gray-600 text-sm">Hoạt động 24/7 - Tư vấn miễn phí</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  <div>
                    <p className="font-semibold text-gray-800">Chat trực tuyến</p>
                    <p className="text-gray-600 text-sm">Nhấn vào icon chat ở góc dưới bên phải để được hỗ trợ ngay</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};