import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, ShieldCheck, Package, HelpCircle, FileText } from 'lucide-react';

interface FooterProps {
  onCategorySelect: (category: string) => void;
  onViewChange: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onCategorySelect, onViewChange }) => {
  // Newsletter removed per request – leftover state & handler deleted.

  return (
    <footer className="bg-white border-t">

      {/* Main Footer */}
      <div className="bg-gray-50">
        <div className="container-custom py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company info */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">OOP Store</h3>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                Hệ thống mô phỏng quản lý bán hàng điện tử phục vụ bài tập lớn môn OOP, tập trung vào mô hình hóa đối tượng và quy trình nghiệp vụ.
              </p>
              <div className="flex gap-3">
                <a 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center text-white transition-colors"
                  title="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 flex items-center justify-center text-white transition-colors"
                  title="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-red-600 hover:bg-red-700 flex items-center justify-center text-white transition-colors"
                  title="Youtube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-blue-500 hover:bg-blue-600 flex items-center justify-center text-white transition-colors"
                  title="Zalo"
                >
                  <Phone className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Chính sách */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                Chính sách
              </h4>
              <ul className="space-y-3">
                <li>
                  <button 
                    onClick={() => onViewChange('warranty')} 
                    className="text-gray-600 hover:text-blue-600 transition-colors text-left flex items-center gap-2 group"
                  >
                    <ShieldCheck className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    <span>Chính sách bảo hành</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onViewChange('return')} 
                    className="text-gray-600 hover:text-blue-600 transition-colors text-left flex items-center gap-2 group"
                  >
                    <Package className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    <span>Chính sách đổi trả</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onViewChange('guide')} 
                    className="text-gray-600 hover:text-blue-600 transition-colors text-left flex items-center gap-2 group"
                  >
                    <HelpCircle className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    <span>Hướng dẫn mua hàng</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onViewChange('about')} 
                    className="text-gray-600 hover:text-blue-600 transition-colors text-left flex items-center gap-2 group"
                  >
                    <span>📖</span>
                    <span>Giới thiệu</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Sản phẩm */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Danh mục sản phẩm</h4>
              <ul className="space-y-3">
                <li>
                  <button 
                    onClick={() => onCategorySelect('phone')} 
                    className="text-gray-600 hover:text-blue-600 transition-colors text-left flex items-center gap-2"
                  >
                    <span>📱</span>
                    <span>Điện thoại</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onCategorySelect('computer')} 
                    className="text-gray-600 hover:text-blue-600 transition-colors text-left flex items-center gap-2"
                  >
                    <span>💻</span>
                    <span>Laptop</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onCategorySelect('tablet')} 
                    className="text-gray-600 hover:text-blue-600 transition-colors text-left flex items-center gap-2"
                  >
                    <span>📲</span>
                    <span>Tablet</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onCategorySelect('accessory')} 
                    className="text-gray-600 hover:text-blue-600 transition-colors text-left flex items-center gap-2"
                  >
                    <span>🎧</span>
                    <span>Phụ kiện</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Thông tin liên hệ</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-gray-600">
                  <MapPin className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">96A, Đường Trần Phú, Phường Hà Đông, Hà Nội</span>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <Phone className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <a href="tel:0888888888" className="hover:text-blue-600">0888888888</a>
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <Mail className="h-5 w-5 text-red-600 flex-shrink-0" />
                  <a href="mailto:support@oopstore.com" className="hover:text-blue-600">support@oopstore.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-gray-900 text-gray-400 py-4">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-sm">
            <p>© 2025 OOP Store - All rights reserved.</p>
            <p>Thiết kế bởi <span className="text-blue-400 font-medium">OOP Team</span></p>
          </div>
        </div>
      </div>
    </footer>
  );
};
