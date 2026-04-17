import React, { createContext, useContext, useState, useEffect } from 'react';
import { Payment, PaymentMethod, PaymentRequest, PaymentResponse } from '../types';

interface PaymentContextType {
  payments: Payment[];
  paymentMethods: PaymentMethod[];
  currentPayment: Payment | null;
  isProcessing: boolean;
  
  // Payment methods
  initiatePayment: (request: PaymentRequest) => Promise<PaymentResponse>;
  checkPaymentStatus: (paymentId: string) => Promise<Payment>;
  refundPayment: (paymentId: string, amount?: number) => Promise<boolean>;
  cancelPayment: (paymentId: string) => Promise<boolean>;
  
  // Payment method management
  getActivePaymentMethods: () => PaymentMethod[];
  calculateProcessingFee: (amount: number, method: string) => number;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

// Mock payment methods
const mockPaymentMethods: PaymentMethod[] = [
  {
    id: 'cod',
    name: 'Thanh toán khi nhận hàng (COD)',
    icon: '💵',
    description: 'Thanh toán bằng tiền mặt khi nhận hàng',
    isActive: true,
    processingFee: 0,
    supportRefund: false
  },
  {
    id: 'vnpay',
    name: 'VNPay',
    icon: '🏧',
    description: 'Thanh toán qua VNPay (ATM, Visa, Master)',
    isActive: true,
    processingFee: 2.5,
    supportRefund: true
  },
  {
    id: 'momo',
    name: 'Ví MoMo',
    icon: '📱',
    description: 'Thanh toán qua ví điện tử MoMo',
    isActive: true,
    processingFee: 2.0,
    supportRefund: true
  },
  {
    id: 'paypal',
    name: 'PayPal',
    icon: '🌐',
    description: 'Thanh toán quốc tế qua PayPal',
    isActive: true,
    processingFee: 3.9,
    supportRefund: true
  },
  {
    id: 'bank_transfer',
    name: 'Chuyển khoản ngân hàng',
    icon: '🏦',
    description: 'Chuyển khoản trực tiếp vào tài khoản',
    isActive: true,
    processingFee: 0,
    supportRefund: false
  }
];

export const PaymentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [paymentMethods] = useState<PaymentMethod[]>(mockPaymentMethods);
  const [currentPayment, setCurrentPayment] = useState<Payment | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Load payments from localStorage
  useEffect(() => {
    const savedPayments = localStorage.getItem('payments');
    if (savedPayments) {
      try {
        setPayments(JSON.parse(savedPayments));
      } catch (error) {
        console.error('Error loading payments:', error);
      }
    }
  }, []);

  // Save payments to localStorage
  useEffect(() => {
    localStorage.setItem('payments', JSON.stringify(payments));
  }, [payments]);

  const initiatePayment = async (request: PaymentRequest): Promise<PaymentResponse> => {
    setIsProcessing(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const paymentId = `PAY_${Date.now()}`;
      
      // Create payment record
      const payment: Payment = {
        id: paymentId,
        orderId: request.orderId,
        amount: request.amount,
        method: request.method,
        status: 'pending',
        transactionId: `TXN_${Date.now()}`,
        paymentGateway: request.method === 'cod' || request.method === 'bank_transfer' ? undefined : request.method,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      setPayments(prev => [payment, ...prev]);
      setCurrentPayment(payment);

      // Mock different payment gateway responses
      switch (request.method) {
        case 'cod':
          return {
            success: true,
            paymentId,
            message: 'Đơn hàng đã được tạo. Vui lòng thanh toán khi nhận hàng.'
          };
          
        case 'vnpay':
          // Mock VNPay redirect URL
          return {
            success: true,
            paymentId,
            paymentUrl: `https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?vnp_TxnRef=${paymentId}`,
            message: 'Đang chuyển hướng đến VNPay...'
          };
          
        case 'momo':
          // Mock MoMo QR code
          return {
            success: true,
            paymentId,
            qrCode: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==`,
            message: 'Vui lòng quét mã QR để thanh toán qua MoMo'
          };
          
        case 'paypal':
          return {
            success: true,
            paymentId,
            paymentUrl: `https://www.sandbox.paypal.com/cgi-bin/webscr?cmd=_express-checkout&token=${paymentId}`,
            message: 'Đang chuyển hướng đến PayPal...'
          };
          
        case 'bank_transfer':
          return {
            success: true,
            paymentId,
            message: 'Vui lòng chuyển khoản theo thông tin được cung cấp'
          };
          
        default:
          throw new Error('Phương thức thanh toán không được hỗ trợ');
      }
    } catch (error) {
      return {
        success: false,
        message: 'Có lỗi xảy ra khi xử lý thanh toán',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    } finally {
      setIsProcessing(false);
    }
  };

  const checkPaymentStatus = async (paymentId: string): Promise<Payment> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const payment = payments.find(p => p.id === paymentId);
    if (!payment) {
      throw new Error('Không tìm thấy thông tin thanh toán');
    }

    // Mock status update
    const updatedPayment = {
      ...payment,
      status: Math.random() > 0.3 ? 'completed' : 'failed' as Payment['status'],
      paidAt: payment.status === 'completed' ? new Date().toISOString() : undefined,
      updatedAt: new Date().toISOString()
    };

    // Update payment in state
    setPayments(prev => prev.map(p => p.id === paymentId ? updatedPayment : p));
    
    return updatedPayment;
  };

  const refundPayment = async (paymentId: string, amount?: number): Promise<boolean> => {
    setIsProcessing(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const payment = payments.find(p => p.id === paymentId);
      if (!payment) {
        throw new Error('Không tìm thấy thông tin thanh toán');
      }

      if (payment.status !== 'completed') {
        throw new Error('Chỉ có thể hoàn tiền cho các giao dịch đã hoàn thành');
      }

      const refundAmount = amount || payment.amount;
      
      const updatedPayment = {
        ...payment,
        status: 'refunded' as Payment['status'],
        refundAmount,
        refundedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      setPayments(prev => prev.map(p => p.id === paymentId ? updatedPayment : p));
      
      return true;
    } catch (error) {
      console.error('Refund error:', error);
      return false;
    } finally {
      setIsProcessing(false);
    }
  };

  const cancelPayment = async (paymentId: string): Promise<boolean> => {
    try {
      const payment = payments.find(p => p.id === paymentId);
      if (!payment) return false;

      if (payment.status === 'completed') {
        throw new Error('Không thể hủy giao dịch đã hoàn thành');
      }

      const updatedPayment = {
        ...payment,
        status: 'cancelled' as Payment['status'],
        updatedAt: new Date().toISOString()
      };

      setPayments(prev => prev.map(p => p.id === paymentId ? updatedPayment : p));
      
      return true;
    } catch (error) {
      console.error('Cancel payment error:', error);
      return false;
    }
  };

  const getActivePaymentMethods = (): PaymentMethod[] => {
    return paymentMethods.filter(method => method.isActive);
  };

  const calculateProcessingFee = (amount: number, method: string): number => {
    const paymentMethod = paymentMethods.find(m => m.id === method);
    if (!paymentMethod) return 0;
    
    return Math.round(amount * paymentMethod.processingFee / 100);
  };

  const value = {
    payments,
    paymentMethods,
    currentPayment,
    isProcessing,
    initiatePayment,
    checkPaymentStatus,
    refundPayment,
    cancelPayment,
    getActivePaymentMethods,
    calculateProcessingFee
  };

  return (
    <PaymentContext.Provider value={value}>
      {children}
    </PaymentContext.Provider>
  );
};

export const usePayment = () => {
  const context = useContext(PaymentContext);
  if (context === undefined) {
    throw new Error('usePayment must be used within a PaymentProvider');
  }
  return context;
};