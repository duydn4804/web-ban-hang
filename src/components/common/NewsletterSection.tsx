import React, { useState } from 'react';
import { Mail, CheckCircle, Send } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      alert('Vui lòng nhập email!');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Vui lòng nhập email hợp lệ!');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Save to localStorage (in real app, this would be sent to server)
      const subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
      
      // Check if email already exists
      if (subscribers.includes(email)) {
        alert('Email này đã được đăng ký rồi!');
        setIsLoading(false);
        return;
      }
      
      // Add new subscriber
      subscribers.push(email);
      localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
      
      setIsSubmitted(true);
      setEmail('');
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);

    } catch (error) {
      alert('Có lỗi xảy ra, vui lòng thử lại!');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <section className="bg-gradient-to-r from-blue-900 via-cyan-800 to-blue-800 text-white rounded-2xl p-8 md:p-12">
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex justify-center mb-4">
            <CheckCircle className="h-16 w-16 text-green-400" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Đăng ký thành công! 🎉</h2>
          <p className="text-blue-100 mb-4">
            Cảm ơn bạn đã đăng ký nhận thông tin từ OOP Store!
          </p>
          <p className="text-sm text-blue-200">
            Bạn sẽ nhận được email xác nhận và các thông tin mới nhất về sản phẩm, ưu đãi đặc biệt.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gradient-to-r from-blue-900 via-cyan-800 to-blue-800 text-white rounded-2xl p-8 md:p-12">
      <div className="text-center max-w-2xl mx-auto">
        <div className="flex justify-center mb-4">
          <Mail className="h-12 w-12 text-cyan-300" />
        </div>
        <h2 className="text-3xl font-bold mb-4">Đăng ký nhận thông tin</h2>
        <p className="text-blue-100 mb-8">
          Nhận thông báo về sản phẩm mới, ưu đãi đặc biệt và tin tức công nghệ mới nhất
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Nhập email của bạn"
            disabled={isLoading}
            className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-cyan-500 focus:outline-none disabled:opacity-50"
            required
          />
          <button 
            type="submit"
            disabled={isLoading}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:from-cyan-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Đang xử lý...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Đăng ký</span>
              </>
            )}
          </button>
        </form>
        
        <p className="text-xs text-blue-200 mt-4">
          * Chúng tôi cam kết không spam và bảo mật thông tin của bạn
        </p>
      </div>
    </section>
  );
};