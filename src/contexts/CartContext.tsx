import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product } from '../types';
import { useAuth } from './AuthContext';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedColor?: string, selectedStorage?: string) => void;
  removeFromCart: (productId: string, selectedColor?: string, selectedStorage?: string) => void;
  updateQuantity: (productId: string, quantity: number, selectedColor?: string, selectedStorage?: string) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Helper function to get storage key for specific user
const getCartStorageKey = (userId: string) => `oopstore_cart_${userId}`;
const getLegacyCartStorageKey = (userId: string) => `techstore_cart_${userId}`;

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage when user changes
  useEffect(() => {
    if (!user || !user.id) {
      // Clear cart when logged out
      setItems([]);
      return;
    }

    try {
      const storageKey = getCartStorageKey(user.id);
      const legacyStorageKey = getLegacyCartStorageKey(user.id);
      const savedCart = localStorage.getItem(storageKey) ?? localStorage.getItem(legacyStorageKey);
      if (savedCart) {
        setItems(JSON.parse(savedCart));
        if (!localStorage.getItem(storageKey)) {
          localStorage.setItem(storageKey, savedCart);
          localStorage.removeItem(legacyStorageKey);
        }
      } else {
        setItems([]);
      }
    } catch (error) {
      console.error('Failed to load cart:', error);
      setItems([]);
    }
  }, [user]);

  // Save cart to localStorage whenever items change
  useEffect(() => {
    if (!user || !user.id) return;

    try {
      const storageKey = getCartStorageKey(user.id);
      const legacyStorageKey = getLegacyCartStorageKey(user.id);
      if (items.length > 0) {
        localStorage.setItem(storageKey, JSON.stringify(items));
      } else {
        localStorage.removeItem(storageKey);
      }
      localStorage.removeItem(legacyStorageKey);
    } catch (error) {
      console.error('Failed to save cart:', error);
    }
  }, [items, user]);

  const addToCart = (product: Product, quantity = 1, selectedColor?: string, selectedStorage?: string) => {
    setItems((prev) => {
      const existingItem = prev.find(item => 
        item.product.id === product.id && 
        item.selectedColor === selectedColor && 
        item.selectedStorage === selectedStorage
      );
      
      // Tính giá cuối cùng dựa trên storage option
      let finalPrice = product.price;
      if (selectedStorage && product.storageOptions) {
        const storageOption = product.storageOptions.find(s => s.capacity === selectedStorage);
        if (storageOption) {
          finalPrice = storageOption.price;
        }
      }
      
      if (existingItem) {
        return prev.map(item =>
          item.product.id === product.id && 
          item.selectedColor === selectedColor && 
          item.selectedStorage === selectedStorage
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      
      return [...prev, { 
        product, 
        quantity, 
        selectedColor,
        selectedStorage,
        finalPrice
      }];
    });
  };

  const removeFromCart = (productId: string, selectedColor?: string, selectedStorage?: string) => {
    setItems(prev => prev.filter(item => 
      !(item.product.id === productId && 
        item.selectedColor === selectedColor && 
        item.selectedStorage === selectedStorage)
    ));
  };

  const updateQuantity = (productId: string, quantity: number, selectedColor?: string, selectedStorage?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedColor, selectedStorage);
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.product.id === productId && 
        item.selectedColor === selectedColor && 
        item.selectedStorage === selectedStorage
          ? { ...item, quantity } 
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + ((item.finalPrice || item.product.price) * item.quantity), 0);
  };

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalItems,
      getTotalPrice,
    }}>
      {children}
    </CartContext.Provider>
  );
};