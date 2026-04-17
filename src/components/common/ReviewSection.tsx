import React, { useState, useEffect } from 'react';
import { Star, ThumbsUp, Shield, User } from 'lucide-react';
import { Product } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../services/api';

interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userEmail: string;
  rating: number;
  content: string;
  createdAt: string;
  verified: boolean;
}

interface ReviewStats {
  totalReviews: number;
  averageRating: number;
  rating5: number;
  rating4: number;
  rating3: number;
  rating2: number;
  rating1: number;
}

interface ReviewSectionProps {
  product: Product;
}

export const ReviewSection: React.FC<ReviewSectionProps> = ({ product }) => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stats, setStats] = useState<ReviewStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [reviewContent, setReviewContent] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [hasUserReviewed, setHasUserReviewed] = useState(false);
  const [hasUserPurchased, setHasUserPurchased] = useState(false);
  const [checkingPurchase, setCheckingPurchase] = useState(true);

  const productId = product.MaSP || product.id || '';

  // Load reviews and stats from database
  useEffect(() => {
    const loadReviews = async () => {
      try {
        setLoading(true);
        const [reviewsData, statsData] = await Promise.all([
          api.getProductReviews(productId),
          api.getProductReviewStats(productId)
        ]);
        setReviews(reviewsData);
        setStats(statsData);
        
        // Check if current user has reviewed
        if (user) {
          const userReview = reviewsData.find((r: Review) => r.userId === user.id);
          setHasUserReviewed(!!userReview);
        }
      } catch (error) {
        console.error('Lỗi tải đánh giá:', error);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      loadReviews();
    }
  }, [productId, user]);

  // Check if user has purchased this product
  useEffect(() => {
    const checkPurchase = async () => {
      if (!user || !productId) {
        setCheckingPurchase(false);
        setHasUserPurchased(false);
        return;
      }

      try {
        setCheckingPurchase(true);
        const purchased = await api.hasUserPurchasedProduct(user.id, productId);
        setHasUserPurchased(purchased);
      } catch (error) {
        console.error('Lỗi kiểm tra mua hàng:', error);
        setHasUserPurchased(false);
      } finally {
        setCheckingPurchase(false);
      }
    };

    checkPurchase();
  }, [user, productId]);

  const handleSubmitReview = async () => {
    if (!user) {
      alert('Vui lòng đăng nhập để đánh giá sản phẩm!');
      return;
    }

    if (!reviewContent.trim()) {
      alert('Vui lòng nhập nội dung đánh giá!');
      return;
    }

    try {
      await api.addReview({
        productId,
        userId: user.id,
        rating,
        content: reviewContent.trim()
      });

      // Reset form
      setReviewContent('');
      setRating(5);
      setShowReviewForm(false);
      
      // Reload reviews
      const [reviewsData, statsData] = await Promise.all([
        api.getProductReviews(productId),
        api.getProductReviewStats(productId)
      ]);
      setReviews(reviewsData);
      setStats(statsData);
      setHasUserReviewed(true);
      
      alert('Cảm ơn bạn đã đánh giá sản phẩm!');
    } catch (error: any) {
      alert(error.message || 'Lỗi khi gửi đánh giá');
    }
  };

  const getRatingStats = () => {
    if (!stats) return [5, 4, 3, 2, 1].map(star => ({ star, count: 0, percentage: 0 }));
    
    const total = stats.totalReviews || 1;
    return [
      { star: 5, count: stats.rating5 || 0, percentage: ((stats.rating5 || 0) / total) * 100 },
      { star: 4, count: stats.rating4 || 0, percentage: ((stats.rating4 || 0) / total) * 100 },
      { star: 3, count: stats.rating3 || 0, percentage: ((stats.rating3 || 0) / total) * 100 },
      { star: 2, count: stats.rating2 || 0, percentage: ((stats.rating2 || 0) / total) * 100 },
      { star: 1, count: stats.rating1 || 0, percentage: ((stats.rating1 || 0) / total) * 100 }
    ];
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const averageRating = stats?.averageRating || 0;
  const reviewCount = stats?.totalReviews || 0;

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-gray-500">Đang tải đánh giá...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Rating Overview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Đánh giá sản phẩm</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Average Rating */}
          <div className="flex flex-col items-center justify-center py-4">
            <div className="text-5xl font-bold text-purple-600 mb-2">
              {averageRating > 0 ? averageRating.toFixed(1) : '0.0'}
            </div>
            <div className="flex items-center space-x-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-6 w-6 ${
                    i < Math.floor(averageRating) 
                      ? 'fill-yellow-400 text-yellow-400' 
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <p className="text-gray-600">{reviewCount} đánh giá</p>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {getRatingStats().map(({ star, count, percentage }) => (
              <div key={star} className="flex items-center space-x-2">
                <div className="flex items-center space-x-1 w-16">
                  <span className="text-sm text-gray-600">{star}</span>
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-12 text-right">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Review Button */}
        {user && user.role !== 'admin' && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            {checkingPurchase ? (
              <p className="text-center text-gray-600">
                Đang kiểm tra...
              </p>
            ) : hasUserReviewed ? (
              <p className="text-center text-gray-600">
                Bạn đã đánh giá sản phẩm này
              </p>
            ) : !hasUserPurchased ? (
              <p className="text-center text-gray-600">
                Bạn cần mua sản phẩm này để có thể đánh giá
              </p>
            ) : (
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors"
              >
                {showReviewForm ? 'Ẩn form đánh giá' : 'Viết đánh giá'}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Review Form */}
      {showReviewForm && user && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h4 className="font-semibold text-gray-800 mb-4">Viết đánh giá của bạn</h4>
          
          {/* Star Rating */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Đánh giá của bạn
            </label>
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="focus:outline-none"
                >
                  <Star
                    className={`h-8 w-8 transition-colors ${
                      star <= (hoveredRating || rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-gray-600">
                {rating === 1 && 'Rất tệ'}
                {rating === 2 && 'Tệ'}
                {rating === 3 && 'Trung bình'}
                {rating === 4 && 'Tốt'}
                {rating === 5 && 'Rất tốt'}
              </span>
            </div>
          </div>

          {/* Review Content */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nhận xét của bạn
            </label>
            <textarea
              value={reviewContent}
              onChange={(e) => setReviewContent(e.target.value)}
              rows={4}
              placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm này..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Submit Button */}
          <div className="flex space-x-3">
            <button
              onClick={handleSubmitReview}
              className="flex-1 py-2 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors"
            >
              Gửi đánh giá
            </button>
            <button
              onClick={() => {
                setShowReviewForm(false);
                setReviewContent('');
                setRating(5);
              }}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Hủy
            </button>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <p className="text-gray-500">Chưa có đánh giá nào cho sản phẩm này</p>
          </div>
        ) : (
          reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            >
              {/* Reviewer Info */}
              <div className="flex items-start space-x-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-semibold text-gray-800">
                      {review.userName || 'Người dùng'}
                    </h4>
                    {review.verified && (
                      <div className="flex items-center space-x-1 text-green-600 text-xs">
                        <Shield className="h-3 w-3" />
                        <span>Đã mua hàng</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">
                      {formatDate(review.createdAt)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Review Content */}
              {review.content && (
                <p className="text-gray-700 mb-3">{review.content}</p>
              )}

              {/* Review Actions */}
              <div className="flex items-center space-x-4 pt-3 border-t border-gray-100">
                <button className="flex items-center space-x-1 text-gray-500 hover:text-purple-600 transition-colors">
                  <ThumbsUp className="h-4 w-4" />
                  <span className="text-sm">Hữu ích</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
