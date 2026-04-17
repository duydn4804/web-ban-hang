import React, { useState, useEffect } from 'react';
import { Shield, Clock, CheckCircle } from 'lucide-react';
import { api } from '../../services/api';

interface WarrantyInfoProps {
  productId: string;
}

interface WarrantyData {
  hasWarranty: boolean;
  warranty?: {
    id: number;
    productId: number;
    duration: number;
    description: string;
    productName: string;
  };
}

export const WarrantyInfo: React.FC<WarrantyInfoProps> = ({ productId }) => {
  const [warrantyData, setWarrantyData] = useState<WarrantyData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWarranty = async () => {
      try {
        setLoading(true);
        const data = await api.getProductWarranty(productId);
        setWarrantyData(data);
      } catch (error) {
        console.error('Lỗi tải thông tin bảo hành:', error);
        setWarrantyData({ hasWarranty: false });
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      loadWarranty();
    }
  }, [productId]);

  if (loading) {
    return (
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="animate-pulse flex items-center space-x-3">
          <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!warrantyData?.hasWarranty) {
    return (
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Shield className="h-5 w-5 text-gray-400 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-700">Không có thông tin bảo hành</p>
            <p className="text-xs text-gray-500 mt-1">Sản phẩm này chưa có chính sách bảo hành</p>
          </div>
        </div>
      </div>
    );
  }

  const { warranty } = warrantyData;
  const durationText = warranty!.duration >= 12 
    ? `${warranty!.duration / 12} năm` 
    : `${warranty!.duration} tháng`;

  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-100">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <Shield className="h-5 w-5 text-white" />
          </div>
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h4 className="text-sm font-semibold text-gray-900">Chính sách bảo hành</h4>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </div>
          
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">
              Bảo hành {durationText}
            </span>
          </div>
          
          {warranty!.description && (
            <p className="text-xs text-gray-600 leading-relaxed">
              {warranty!.description}
            </p>
          )}
          
          <div className="mt-3 pt-3 border-t border-blue-200">
            <ul className="text-xs text-gray-600 space-y-1">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Bảo hành đổi mới trong vòng 30 ngày đầu nếu có lỗi từ nhà sản xuất</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Hỗ trợ kỹ thuật miễn phí suốt thời gian bảo hành</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Bảo hành không áp dụng cho các trường hợp hư hỏng do người dùng</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
