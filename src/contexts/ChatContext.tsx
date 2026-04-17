import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

interface ChatContextType {
  messages: ChatMessage[];
  isLoading: boolean;
  sendMessage: (content: string) => Promise<void>;
  clearHistory: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY || '';

// Helper function to get storage key for specific user
const getStorageKey = (userId: string) => `oopstore_chat_history_${userId}`;
const getLegacyStorageKey = (userId: string) => `techstore_chat_history_${userId}`;

export const ChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const authContext = useAuth();
  const user = authContext?.user || null;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load chat history from localStorage when user changes
  useEffect(() => {
    if (!user || !user.id) {
      // Clear messages when logged out or user doesn't have id
      setMessages([]);
      return;
    }

    try {
      const storageKey = getStorageKey(user.id);
      const legacyStorageKey = getLegacyStorageKey(user.id);
      const saved = localStorage.getItem(storageKey) ?? localStorage.getItem(legacyStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Convert timestamp strings back to Date objects
        const messagesWithDates = parsed.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }));
        setMessages(messagesWithDates);
        if (!localStorage.getItem(storageKey)) {
          localStorage.setItem(storageKey, saved);
          localStorage.removeItem(legacyStorageKey);
        }
      } else {
        // No saved messages for this user
        setMessages([]);
      }
    } catch (error) {
      console.error('Failed to load chat history:', error);
      setMessages([]);
    }
  }, [user]);

  // Save chat history to localStorage whenever messages change
  useEffect(() => {
    if (!user || !user.id) return;

    try {
      const storageKey = getStorageKey(user.id);
      const legacyStorageKey = getLegacyStorageKey(user.id);
      if (messages.length > 0) {
        localStorage.setItem(storageKey, JSON.stringify(messages));
      } else {
        // Remove empty chat history
        localStorage.removeItem(storageKey);
      }
      localStorage.removeItem(legacyStorageKey);
    } catch (error) {
      console.error('Failed to save chat history:', error);
    }
  }, [messages, user]);

  const callOpenAI = async (userMessage: string): Promise<string> => {
    // Fallback responses when API key is not available or API fails
    const fallbackResponses = [
      'Chào bạn! Tôi là trợ lý ảo của OOP Store. Tôi có thể giúp bạn hiểu các chức năng của hệ thống và các nghiệp vụ đang được mô phỏng.',
      'Dự án này tập trung vào quản lý điện thoại, laptop, tablet và phụ kiện theo tư duy hướng đối tượng. Bạn muốn xem phần nào trước?',
      'Chúng tôi có chính sách bảo hành 12 tháng, đổi trả trong 7 ngày, và giao hàng miễn phí toàn quốc. Bạn muốn biết thêm về sản phẩm nào?',
      'Dự án có các module quản lý sản phẩm, khách hàng, đơn hàng, thanh toán và báo cáo. Bạn muốn xem luồng nào?',
      'Xin chào! Tôi có thể giúp bạn tư vấn về cấu trúc lớp, luồng dữ liệu hoặc cách vận hành hệ thống. Bạn đang tìm phần nào?'
    ];

    if (!OPENAI_API_KEY) {
      // No API key - use fallback responses
      return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    }

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: `Bạn là trợ lý ảo của OOP Store - hệ thống quản lý bán hàng điện tử phục vụ bài tập lớn môn OOP. 
Nhiệm vụ của bạn:
- Giải thích mục tiêu bài tập lớn và các lớp, đối tượng trong hệ thống
- Giải đáp thắc mắc về quản lý sản phẩm, khách hàng, đơn hàng, thanh toán
- Hướng dẫn cách vận hành và trình bày dự án
- Mô tả các nghiệp vụ thay vì quảng cáo bán hàng
- Luôn thân thiện, lịch sự và nhiệt tình

Thông tin cửa hàng:
- Địa chỉ: 96A Đường Trần Phú, Phường Hà Đông, Hà Nội
- Hotline: 0888888888
- Email: support@oopstore.com
- Miễn phí giao hàng đơn từ 500K
- Bảo hành chính hãng 12-24 tháng
- Hỗ trợ 24/7`
            },
            ...messages.slice(-10).map(msg => ({
              role: msg.role,
              content: msg.content
            })),
            {
              role: 'user',
              content: userMessage
            }
          ],
          max_tokens: 500,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'OpenAI API request failed');
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || 'Xin lỗi, tôi không thể trả lời lúc này.';
    } catch (error) {
      console.error('OpenAI API error:', error);
      // Use fallback responses when API fails
      return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    }
  };

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const aiResponse = await callOpenAI(content.trim());
      
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Failed to send message:', error);
      
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại sau hoặc liên hệ hotline 0888888888.',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = () => {
    setMessages([]);
    if (user && user.id) {
      const storageKey = getStorageKey(user.id);
      localStorage.removeItem(storageKey);
    }
  };

  return (
    <ChatContext.Provider value={{ messages, isLoading, sendMessage, clearHistory }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};
