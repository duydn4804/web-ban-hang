import React, { useState, useEffect } from 'react';
import { X, Shield, RefreshCw, AlertTriangle } from 'lucide-react';

export const BrowserOptimizer: React.FC = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationType, setNotificationType] = useState<'security' | 'cache' | 'performance' | null>(null);

  useEffect(() => {
    // Check if running on localhost
    const isLocalhost = window.location.hostname === 'localhost' || 
                       window.location.hostname === '127.0.0.1' ||
                       window.location.hostname.includes('localhost');

    // Check for common browser issues
    const checkBrowserIssues = () => {
      // Check if popup blocker might be active
      const hasPopupBlocker = !window.outerHeight || !window.outerWidth;
      
      // Check if notifications are blocked
      const notificationsBlocked = 'Notification' in window && 
                                  Notification.permission === 'denied';
      
      // Check if running in localhost security mode
      if (isLocalhost && (hasPopupBlocker || notificationsBlocked)) {
        setNotificationType('security');
        setShowNotification(true);
      }
    };

    // Check browser compatibility and performance
    const checkPerformance = () => {
      const isOldBrowser = !window.fetch || !window.Promise;
      if (isOldBrowser) {
        setNotificationType('performance');
        setShowNotification(true);
      }
    };

    // Run checks after component mounts
    setTimeout(() => {
      checkBrowserIssues();
      checkPerformance();
    }, 2000);

    // Check for cache issues
    const cacheSize = localStorage.length + sessionStorage.length;
    if (cacheSize > 50) {
      setTimeout(() => {
        setNotificationType('cache');
        setShowNotification(true);
      }, 5000);
    }
  }, []);

  const handleClearCache = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
      
      // Clear service worker cache if available
      if ('caches' in window) {
        caches.keys().then(names => {
          names.forEach(name => caches.delete(name));
        });
      }
      
      alert('✅ Cache đã được xóa! Trang sẽ được làm mới.');
      window.location.reload();
    } catch (error) {
      console.error('Error clearing cache:', error);
      alert('❌ Không thể xóa cache. Vui lòng thử làm mới trang (F5).');
    }
  };

  const handleAllowPermissions = () => {
    try {
      // Request notification permission if needed
      if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') {
            new Notification('OOP Store', {
              body: 'Thông báo đã được kích hoạt thành công!',
              icon: '/favicon.ico'
            });
          }
        });
      }
      
      // Open in new tab to bypass popup blocker
      const newWindow = window.open('', '_blank', 'width=1,height=1');
      if (newWindow) {
        newWindow.close();
        alert('✅ Trình duyệt đã được tối ưu hóa!');
      }
      
      setShowNotification(false);
    } catch (error) {
      console.error('Error handling permissions:', error);
    }
  };

  const getNotificationContent = () => {
    switch (notificationType) {
      case 'security':
        return {
          icon: <Shield className="h-6 w-6 text-yellow-500" />,
          title: 'Cải thiện trải nghiệm',
          message: 'Trình duyệt đang chặn một số tính năng. Nhấn "Cho phép" để có trải nghiệm tốt nhất.',
          action: 'Cho phép',
          handler: handleAllowPermissions
        };
      case 'cache':
        return {
          icon: <RefreshCw className="h-6 w-6 text-blue-500" />,
          title: 'Tối ưu hiệu suất',
          message: 'Cache đang chiếm nhiều bộ nhớ. Xóa cache để trang web chạy nhanh hơn.',
          action: 'Xóa Cache',
          handler: handleClearCache
        };
      case 'performance':
        return {
          icon: <AlertTriangle className="h-6 w-6 text-red-500" />,
          title: 'Cập nhật trình duyệt',
          message: 'Trình duyệt của bạn có thể đã cũ. Vui lòng cập nhật để có trải nghiệm tốt nhất.',
          action: 'Đã hiểu',
          handler: () => setShowNotification(false)
        };
      default:
        return null;
    }
  };

  if (!showNotification) return null;

  const content = getNotificationContent();
  if (!content) return null;

  return (
    <div className="fixed top-4 right-4 z-50 max-w-sm">
      <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            {content.icon}
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-gray-900 mb-1">
              {content.title}
            </h4>
            <p className="text-sm text-gray-600 mb-3">
              {content.message}
            </p>
            <div className="flex items-center space-x-2">
              <button
                onClick={content.handler}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-3 py-1 rounded text-xs font-medium hover:from-blue-700 hover:to-cyan-700 transition-colors"
              >
                {content.action}
              </button>
              <button
                onClick={() => setShowNotification(false)}
                className="text-gray-400 hover:text-gray-600 text-xs"
              >
                Bỏ qua
              </button>
            </div>
          </div>
          <button
            onClick={() => setShowNotification(false)}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};