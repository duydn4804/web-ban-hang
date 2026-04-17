import React, { createContext, useContext, ReactNode, useState } from 'react';
import { Order } from '../types';
import { api } from '../services/api';

interface OrderContextType {
  getUserOrders: (userId: string) => Promise<Order[]>;
  getAllOrders: () => Promise<Order[]>;
  addOrder: (userId: string, order: Order) => Promise<void>;
  updateOrder: (userId: string, orderId: string, updates: Partial<Order>) => Promise<void>;
  deleteOrder: (userId: string, orderId: string) => Promise<void>;
  deleteAllOrders: (userId: string) => Promise<void>;
  refreshTrigger: number;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  
  const triggerRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };
  
  // Get all orders from database (for admin)
  const getAllOrders = async (): Promise<Order[]> => {
    try {
      const orders = await api.getOrders();
      return orders;
    } catch (error) {
      console.error('Failed to load all orders:', error);
      return [];
    }
  };

  // Get orders for specific user from database
  const getUserOrders = async (userId: string): Promise<Order[]> => {
    try {
      const orders = await api.getUserOrders(userId);
      return orders;
    } catch (error) {
      console.error('Failed to load user orders:', error);
      return [];
    }
  };

  // Add new order to database
  const addOrder = async (userId: string, order: any) => {
    try {
      const items = order.items || order.orderDetails || [];
      
      // Map paymentMethod to backend format
      const mapPaymentMethodToBackend = (method: string): string => {
        switch (method) {
          case 'cod': return 'COD';
          case 'wallet': return 'Ví điện tử';
          case 'credit_card': return 'Thẻ tín dụng';
          case 'transfer': return 'Chuyển khoản';
          default: return method; // Fallback to original
        }
      };
      
      const backendPaymentMethod = mapPaymentMethodToBackend(order.paymentMethod || order.PhuongThucThanhToan || 'COD');
      
      console.log('OrderContext.addOrder - Creating order:', {
        userId,
        itemsCount: items.length,
        items: items,
        mappedItems: items.map((item: any) => ({
          productId: item.productId || item.id || item.MaSP,
          quantity: item.quantity || item.SoLuong,
          price: item.price || item.unitPrice || item.DonGia
        })),
        paymentMethod: backendPaymentMethod,
        hasShippingAddress: !!order.shippingAddress
      });
      
      await api.createOrder({
        userId: parseInt(userId),
        items: items.map((item: any) => ({
          productId: item.productId || item.id || item.MaSP,
          quantity: item.quantity || item.SoLuong,
          price: item.price || item.unitPrice || item.DonGia,
          selectedColor: item.selectedColor,
          selectedStorage: item.selectedStorage
        })),
        paymentMethod: backendPaymentMethod,
        shippingAddress: order.shippingAddress
      });
      triggerRefresh();
    } catch (error) {
      console.error('Failed to add order:', error);
      throw error;
    }
  };

  // Update order status in database
  const updateOrder = async (_userId: string, orderId: string, updates: Partial<Order>) => {
    try {
      if (updates.TrangThai || updates.status) {
        const status = updates.TrangThai || updates.status || '';
        await api.updateOrderStatus(orderId, status);
        triggerRefresh();
      }
    } catch (error) {
      console.error('Failed to update order:', error);
      throw error;
    }
  };

  // Delete order from database
  const deleteOrder = async (_userId: string, orderId: string) => {
    try {
      await api.deleteOrder(orderId);
      triggerRefresh();
    } catch (error) {
      console.error('Failed to delete order:', error);
      throw error;
    }
  };

  // Delete all user orders (not implemented in backend yet)
  const deleteAllOrders = async (_userId: string) => {
    try {
      // TODO: Implement delete all API
      console.warn('Delete all orders not implemented in API yet');
      triggerRefresh();
    } catch (error) {
      console.error('Failed to delete all orders:', error);
    }
  };

  return (
    <OrderContext.Provider value={{
      getUserOrders,
      getAllOrders,
      addOrder,
      updateOrder,
      deleteOrder,
      deleteAllOrders,
      refreshTrigger
    }}>
      {children}
    </OrderContext.Provider>
  );
};
