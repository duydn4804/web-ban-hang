import React from 'react';
import { Shield, Award, Headphones, Truck } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Về bài tập lớn OOP</h1>
          
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Mục tiêu dự án</h2>
            <p className="text-gray-600 mb-4">
              Đây là bài tập lớn môn OOP được xây dựng theo hướng mô phỏng hệ thống quản lý bán hàng điện tử,
              tập trung vào việc thiết kế lớp, đối tượng, quan hệ giữa các thực thể và tổ chức mã nguồn theo từng
              trách nhiệm rõ ràng.
            </p>
            <p className="text-gray-600 mb-4">
              Dự án minh hoạ đầy đủ các nghiệp vụ thường gặp như quản lý sản phẩm, danh mục, nhà cung cấp,
              khách hàng, đơn hàng, thanh toán, đánh giá và bảo hành. Phần giao diện hiện tại chỉ là lớp trình bày;
              cốt lõi của bài tập là cách mô hình hoá và vận hành các đối tượng trong hệ thống.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Phân lớp rõ ràng</h3>
              <p className="text-gray-600 text-sm">Tách biệt model, service, context và UI theo đúng tư duy hướng đối tượng</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <Award className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Mô hình hóa nghiệp vụ</h3>
              <p className="text-gray-600 text-sm">Thiết kế thực thể và quan hệ để phản ánh đúng quy trình quản lý bán hàng</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <Headphones className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Nghiệp vụ đầy đủ</h3>
              <p className="text-gray-600 text-sm">Bao phủ CRUD, tìm kiếm, lọc, báo cáo và xử lý trạng thái đơn hàng</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <Truck className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Trình bày đồ án</h3>
              <p className="text-gray-600 text-sm">Có thể dùng để demo, thuyết minh và phát triển tiếp thành báo cáo OOP</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};