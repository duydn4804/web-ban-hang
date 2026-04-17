import React, { createContext, useContext, useState, useEffect } from 'react';
import { DanhGia, Product } from '../types';
import { useAuth } from './AuthContext';

interface ReviewContextType {
  reviews: DanhGia[];
  getProductReviews: (productId: string) => DanhGia[];
  getAllReviews: () => DanhGia[];
  addReview: (review: Omit<DanhGia, 'MaDG' | 'NgayDanhGia' | 'DaXacThuc'>) => void;
  deleteReview: (reviewId: string) => void;
  hasUserReviewed: (productId: string, userId: string) => boolean;
  canUserReview: (productId: string, userId: string) => boolean;
  getAverageRating: (productId: string) => number;
  getReviewCount: (productId: string) => number;
  updateProductRating: (productId: string) => void;
}

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export const ReviewProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<DanhGia[]>([]);

  // Load reviews từ localStorage khi khởi tạo
  useEffect(() => {
    const savedReviews = localStorage.getItem('reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    } else {
      // Dữ liệu mẫu ban đầu
      const initialReviews: DanhGia[] = [
        {
          MaDG: 'DG000001',
          MaSP: '1',
          MaND: 'ND000002',
          SoSao: 5,
          NoiDung: 'Sản phẩm tuyệt vời! Màn hình đẹp, hiệu năng mạnh mẽ. Rất hài lòng với sản phẩm này.',
          NgayDanhGia: '2024-10-20',
          DaXacThuc: true,
          nguoiDung: {
            MaND: 'ND000002',
            HoTen: 'Trần Thị Hương',
            Email: 'huong.tran@gmail.com',
            MatKhau: '',
            NgayDangKy: '2024-01-15',
            MaVaiTro: 'KH'
          }
        },
        {
          MaDG: 'DG000002',
          MaSP: '1',
          MaND: 'ND000003',
          SoSao: 4,
          NoiDung: 'Sản phẩm tốt, pin hơi yếu so với mong đợi nhưng nhìn chung vẫn ổn.',
          NgayDanhGia: '2024-10-22',
          DaXacThuc: true,
          nguoiDung: {
            MaND: 'ND000003',
            HoTen: 'Lê Văn Minh',
            Email: 'minh.le@gmail.com',
            MatKhau: '',
            NgayDangKy: '2024-02-10',
            MaVaiTro: 'KH'
          }
        },
        {
          MaDG: 'DG000003',
          MaSP: '2',
          MaND: 'ND000002',
          SoSao: 5,
          NoiDung: 'MacBook Pro M3 quá đỉnh! Làm việc cực mượt, thiết kế đẹp.',
          NgayDanhGia: '2024-10-25',
          DaXacThuc: true,
          nguoiDung: {
            MaND: 'ND000002',
            HoTen: 'Trần Thị Hương',
            Email: 'huong.tran@gmail.com',
            MatKhau: '',
            NgayDangKy: '2024-01-15',
            MaVaiTro: 'KH'
          }
        }
      ];
      setReviews(initialReviews);
      localStorage.setItem('reviews', JSON.stringify(initialReviews));
    }
  }, []);

  // Lưu reviews vào localStorage mỗi khi thay đổi
  useEffect(() => {
    if (reviews.length > 0) {
      localStorage.setItem('reviews', JSON.stringify(reviews));
    }
  }, [reviews]);

  // Lấy đánh giá của một sản phẩm
  const getProductReviews = (productId: string): DanhGia[] => {
    return reviews
      .filter(review => review.MaSP === productId || (review as any).productId === productId)
      .sort((a, b) => new Date(b.NgayDanhGia).getTime() - new Date(a.NgayDanhGia).getTime());
  };

  // Thêm đánh giá mới
  const addReview = (review: Omit<DanhGia, 'MaDG' | 'NgayDanhGia' | 'DaXacThuc'>) => {
    // Kiểm tra user đã đánh giá chưa
    const hasReviewed = reviews.some(
      r => (r.MaSP === review.MaSP || (r as any).productId === review.MaSP) && 
           r.MaND === review.MaND
    );

    if (hasReviewed) {
      alert('Bạn đã đánh giá sản phẩm này rồi!');
      return;
    }

    // Tạo mã đánh giá mới
    const maxId = reviews.reduce((max, r) => {
      const id = parseInt(r.MaDG.replace('DG', ''));
      return id > max ? id : max;
    }, 0);
    const newMaDG = `DG${String(maxId + 1).padStart(6, '0')}`;

    // Kiểm tra user đã mua sản phẩm chưa (giả lập)
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const hasPurchased = orders.some((order: any) => 
      order.userId === review.MaND && 
      order.status === 'delivered' &&
      order.items?.some((item: any) => item.product.id === review.MaSP || item.product.MaSP === review.MaSP)
    );

    const newReview: DanhGia = {
      MaDG: newMaDG,
      ...review,
      NgayDanhGia: new Date().toISOString(),
      DaXacThuc: hasPurchased,
      nguoiDung: user ? {
        MaND: user.id,
        HoTen: user.name,
        Email: user.email,
        MatKhau: '',
        NgayDangKy: user.createdAt || new Date().toISOString(),
        MaVaiTro: user.role === 'admin' ? 'ADMIN' : 'KH'
      } : undefined
    };

    setReviews(prev => [...prev, newReview]);
    
    // Cập nhật rating của sản phẩm
    updateProductRating(review.MaSP);
  };

  // Kiểm tra user đã đánh giá sản phẩm chưa
  const hasUserReviewed = (productId: string, userId: string): boolean => {
    return reviews.some(
      r => (r.MaSP === productId || (r as any).productId === productId) && 
           r.MaND === userId
    );
  };

  // Kiểm tra user có thể đánh giá không (đã mua hàng)
  const canUserReview = (productId: string, userId: string): boolean => {
    if (hasUserReviewed(productId, userId)) {
      return false;
    }

    // Kiểm tra đã mua hàng chưa
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    return orders.some((order: any) => 
      order.userId === userId && 
      order.status === 'delivered' &&
      order.items?.some((item: any) => item.product.id === productId || item.product.MaSP === productId)
    );
  };

  // Tính rating trung bình
  const getAverageRating = (productId: string): number => {
    const productReviews = getProductReviews(productId);
    if (productReviews.length === 0) return 0;
    
    const total = productReviews.reduce((sum, review) => sum + review.SoSao, 0);
    return Math.round((total / productReviews.length) * 10) / 10; // Làm tròn 1 chữ số
  };

  // Đếm số lượt đánh giá
  const getReviewCount = (productId: string): number => {
    return getProductReviews(productId).length;
  };

  // Cập nhật rating của sản phẩm trong mockData
  const updateProductRating = (productId: string) => {
    const avgRating = getAverageRating(productId);
    const count = getReviewCount(productId);
    
    // Cập nhật trong localStorage (nếu có)
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const updatedProducts = products.map((p: Product) => {
      if (p.id === productId || p.MaSP === productId) {
        return {
          ...p,
          DanhGiaTrungBinh: avgRating,
          SoLuotDanhGia: count,
          rating: avgRating,
          reviewCount: count
        };
      }
      return p;
    });
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  // Get all reviews for admin
  const getAllReviews = (): DanhGia[] => {
    return reviews;
  };

  // Delete review (admin only)
  const deleteReview = (reviewId: string) => {
    const updatedReviews = reviews.filter(r => r.MaDG !== reviewId);
    setReviews(updatedReviews);
    localStorage.setItem('reviews', JSON.stringify(updatedReviews));
  };

  return (
    <ReviewContext.Provider
      value={{
        reviews,
        getProductReviews,
        getAllReviews,
        addReview,
        deleteReview,
        hasUserReviewed,
        canUserReview,
        getAverageRating,
        getReviewCount,
        updateProductRating
      }}
    >
      {children}
    </ReviewContext.Provider>
  );
};

export const useReview = () => {
  const context = useContext(ReviewContext);
  if (context === undefined) {
    throw new Error('useReview must be used within a ReviewProvider');
  }
  return context;
};
