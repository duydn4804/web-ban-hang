import React, { createContext, useContext, useState } from 'react';
import { ShippingProvider as IShippingProvider, ShippingRate, ShippingAddress, TrackingInfo } from '../types';

interface ShippingContextType {
  shippingProviders: IShippingProvider[];
  
  // Shipping calculation
  calculateShippingRates: (from: ShippingAddress, to: ShippingAddress, weight: number) => Promise<ShippingRate[]>;
  getShippingRate: (serviceId: string, from: ShippingAddress, to: ShippingAddress, weight: number) => Promise<number>;
  
  // Order shipping
  createShippingOrder: (orderId: string, serviceId: string, from: ShippingAddress, to: ShippingAddress) => Promise<string>;
  trackShipment: (trackingNumber: string) => Promise<TrackingInfo>;
  
  // Address validation
  validateAddress: (address: ShippingAddress) => Promise<boolean>;
  getProvinces: () => Promise<Array<{id: string, name: string}>>;
  getDistricts: (provinceId: string) => Promise<Array<{id: string, name: string}>>;
  getWards: (districtId: string) => Promise<Array<{id: string, name: string}>>;
}

const ShippingContext = createContext<ShippingContextType | undefined>(undefined);

// Mock shipping providers
const mockShippingProviders: IShippingProvider[] = [
  {
    id: 'ghn',
    name: 'Giao Hàng Nhanh (GHN)',
    code: 'ghn',
    apiUrl: 'https://dev-online-gateway.ghn.vn',
    isActive: true,
    supportedServices: [
      {
        serviceId: 'ghn_standard',
        serviceName: 'Giao hàng tiêu chuẩn',
        description: 'Giao hàng trong 2-3 ngày',
        deliveryTime: '2-3 ngày'
      },
      {
        serviceId: 'ghn_express',
        serviceName: 'Giao hàng nhanh',
        description: 'Giao hàng trong 1-2 ngày',
        deliveryTime: '1-2 ngày'
      }
    ]
  },
  {
    id: 'ghtk',
    name: 'Giao Hàng Tiết Kiệm (GHTK)',
    code: 'ghtk',
    apiUrl: 'https://services.ghtklab.com',
    isActive: true,
    supportedServices: [
      {
        serviceId: 'ghtk_standard',
        serviceName: 'Giao hàng tiêu chuẩn',
        description: 'Giao hàng trong 3-5 ngày',
        deliveryTime: '3-5 ngày'
      }
    ]
  },
  {
    id: 'viettel',
    name: 'Viettel Post',
    code: 'viettel_post',
    apiUrl: 'https://partner.viettelpost.vn',
    isActive: true,
    supportedServices: [
      {
        serviceId: 'viettel_standard',
        serviceName: 'Viettel Post tiêu chuẩn',
        description: 'Giao hàng trong 3-5 ngày',
        deliveryTime: '3-5 ngày'
      }
    ]
  }
];

// Mock provinces/cities data
const mockProvinces = [
  { id: '79', name: 'TP. Hồ Chí Minh' },
  { id: '01', name: 'Hà Nội' },
  { id: '48', name: 'Đà Nẵng' },
  { id: '31', name: 'Hải Phòng' },
  { id: '92', name: 'Cần Thơ' }
];

const mockDistricts: Record<string, Array<{id: string, name: string}>> = {
  '79': [
    { id: '1463', name: 'Quận 1' },
    { id: '1464', name: 'Quận 2' },
    { id: '1465', name: 'Quận 3' },
    { id: '1466', name: 'Quận 4' },
    { id: '1467', name: 'Quận 5' }
  ],
  '01': [
    { id: '0001', name: 'Ba Đình' },
    { id: '0002', name: 'Hoàn Kiếm' },
    { id: '0003', name: 'Tây Hồ' },
    { id: '0004', name: 'Long Biên' }
  ]
};

const mockWards: Record<string, Array<{id: string, name: string}>> = {
  '1463': [
    { id: '21211', name: 'Phường Tân Định' },
    { id: '21212', name: 'Phường Đa Kao' },
    { id: '21213', name: 'Phường Bến Nghé' },
    { id: '21214', name: 'Phường Bến Thành' }
  ]
};

export const ShippingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [shippingProviders] = useState<IShippingProvider[]>(mockShippingProviders);

  const calculateShippingRates = async (
    from: ShippingAddress, 
    to: ShippingAddress, 
    weight: number
  ): Promise<ShippingRate[]> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const baseRate = 25000; // Base shipping rate
    const weightMultiplier = Math.ceil(weight / 1000) * 5000; // 5k per kg
    
    // Calculate distance multiplier (mock)
    const distanceMultiplier = from.cityId === to.cityId ? 1 : 1.5;
    
    const rates: ShippingRate[] = [];
    
    shippingProviders.forEach(provider => {
      provider.supportedServices.forEach(service => {
        let fee = baseRate + weightMultiplier;
        
        // Apply service-specific modifiers
        if (service.serviceId.includes('express')) {
          fee *= 1.3; // Express shipping costs 30% more
        }
        
        fee *= distanceMultiplier;
        
        rates.push({
          serviceId: service.serviceId,
          serviceName: `${provider.name} - ${service.serviceName}`,
          fee: Math.round(fee),
          deliveryTime: service.deliveryTime,
          provider: provider.name
        });
      });
    });

    return rates.sort((a, b) => a.fee - b.fee); // Sort by price
  };

  const getShippingRate = async (
    serviceId: string,
    from: ShippingAddress,
    to: ShippingAddress,
    weight: number
  ): Promise<number> => {
    const rates = await calculateShippingRates(from, to, weight);
    const rate = rates.find(r => r.serviceId === serviceId);
    return rate ? rate.fee : 0;
  };

  const createShippingOrder = async (
    orderId: string,
    serviceId: string,
    from: ShippingAddress,
    to: ShippingAddress
  ): Promise<string> => {
    // Simulate API call to create shipping order
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate mock tracking number
    const trackingNumber = `VN${Date.now().toString().slice(-8)}`;
    
    // Store shipping order info (in real app, this would be saved to database)
    const shippingOrder = {
      orderId,
      trackingNumber,
      serviceId,
      from,
      to,
      createdAt: new Date().toISOString()
    };
    
    console.log('Created shipping order:', shippingOrder);
    
    return trackingNumber;
  };

  const trackShipment = async (trackingNumber: string): Promise<TrackingInfo> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock tracking data
    const trackingInfo: TrackingInfo = {
      trackingNumber,
      status: 'in_transit',
      statusText: 'Đang vận chuyển',
      estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      trackingHistory: [
        {
          time: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'preparing',
          description: 'Đã tiếp nhận đơn hàng',
          location: 'Kho hàng TP.HCM'
        },
        {
          time: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'picked_up',
          description: 'Đã lấy hàng',
          location: 'Bưu cục TP.HCM'
        },
        {
          time: new Date().toISOString(),
          status: 'in_transit',
          description: 'Đang vận chuyển',
          location: 'Trung tâm phân loại'
        }
      ]
    };
    
    return trackingInfo;
  };

  const validateAddress = async (address: ShippingAddress): Promise<boolean> => {
    // Simulate address validation
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Basic validation
    return !!(
      address.name &&
      address.phone &&
      address.address &&
      address.ward &&
      address.district &&
      address.city
    );
  };

  const getProvinces = async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockProvinces;
  };

  const getDistricts = async (provinceId: string) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockDistricts[provinceId] || [];
  };

  const getWards = async (districtId: string) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockWards[districtId] || [];
  };

  const value = {
    shippingProviders,
    calculateShippingRates,
    getShippingRate,
    createShippingOrder,
    trackShipment,
    validateAddress,
    getProvinces,
    getDistricts,
    getWards
  };

  return (
    <ShippingContext.Provider value={value}>
      {children}
    </ShippingContext.Provider>
  );
};

export const useShipping = () => {
  const context = useContext(ShippingContext);
  if (context === undefined) {
    throw new Error('useShipping must be used within a ShippingProvider');
  }
  return context;
};