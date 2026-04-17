import React, { createContext, useContext, useState, useEffect } from 'react';
import { DiaChi } from '../types';

interface AddressContextType {
  addresses: DiaChi[];
  getAddresses: (userId: string) => DiaChi[];
  addAddress: (address: Omit<DiaChi, 'MaDiaChi'>) => void;
  updateAddress: (addressId: string, updates: Partial<DiaChi>) => void;
  deleteAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string, userId: string) => void;
  getDefaultAddress: (userId: string) => DiaChi | undefined;
}

const AddressContext = createContext<AddressContextType | undefined>(undefined);

export const AddressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [addresses, setAddresses] = useState<DiaChi[]>([]);

  // Load addresses từ localStorage
  useEffect(() => {
    const savedAddresses = localStorage.getItem('addresses');
    if (savedAddresses) {
      setAddresses(JSON.parse(savedAddresses));
    } else {
      // Dữ liệu mẫu ban đầu
      const initialAddresses: DiaChi[] = [
        {
          MaDiaChi: 'DC000001',
          MaND: 'ND000002',
          DiaChi: '123 Đường Lê Lợi, Phường Bến Thành, Quận 1, TP.HCM',
          LoaiDiaChi: 'Nhà riêng',
          MacDinh: true
        },
        {
          MaDiaChi: 'DC000002',
          MaND: 'ND000002',
          DiaChi: '456 Đường Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP.HCM',
          LoaiDiaChi: 'Văn phòng',
          MacDinh: false
        },
        {
          MaDiaChi: 'DC000003',
          MaND: 'ND000003',
          DiaChi: '789 Đường Trần Hưng Đạo, Phường Cầu Kho, Quận 1, TP.HCM',
          LoaiDiaChi: 'Nhà riêng',
          MacDinh: true
        }
      ];
      setAddresses(initialAddresses);
      localStorage.setItem('addresses', JSON.stringify(initialAddresses));
    }
  }, []);

  // Lưu addresses vào localStorage mỗi khi thay đổi
  useEffect(() => {
    if (addresses.length > 0) {
      localStorage.setItem('addresses', JSON.stringify(addresses));
    }
  }, [addresses]);

  // Lấy danh sách địa chỉ của user
  const getAddresses = (userId: string): DiaChi[] => {
    return addresses.filter(addr => addr.MaND === userId);
  };

  // Thêm địa chỉ mới
  const addAddress = (address: Omit<DiaChi, 'MaDiaChi'>) => {
    // Tạo mã địa chỉ mới
    const maxId = addresses.reduce((max, addr) => {
      const id = parseInt(addr.MaDiaChi.replace('DC', ''));
      return id > max ? id : max;
    }, 0);
    const newMaDiaChi = `DC${String(maxId + 1).padStart(6, '0')}`;

    // Nếu là địa chỉ mặc định, bỏ mặc định của các địa chỉ khác
    if (address.MacDinh) {
      setAddresses(prev => 
        prev.map(addr => 
          addr.MaND === address.MaND 
            ? { ...addr, MacDinh: false }
            : addr
        )
      );
    }

    // Nếu là địa chỉ đầu tiên của user, tự động set làm mặc định
    const userAddresses = getAddresses(address.MaND);
    const isFirstAddress = userAddresses.length === 0;

    const newAddress: DiaChi = {
      MaDiaChi: newMaDiaChi,
      ...address,
      MacDinh: address.MacDinh || isFirstAddress
    };

    setAddresses(prev => [...prev, newAddress]);
  };

  // Cập nhật địa chỉ
  const updateAddress = (addressId: string, updates: Partial<DiaChi>) => {
    setAddresses(prev =>
      prev.map(addr => {
        if (addr.MaDiaChi === addressId) {
          // Nếu set làm mặc định, bỏ mặc định của các địa chỉ khác
          if (updates.MacDinh) {
            prev.forEach(a => {
              if (a.MaND === addr.MaND && a.MaDiaChi !== addressId) {
                a.MacDinh = false;
              }
            });
          }
          return { ...addr, ...updates };
        }
        return addr;
      })
    );
  };

  // Xóa địa chỉ
  const deleteAddress = (addressId: string) => {
    const addressToDelete = addresses.find(addr => addr.MaDiaChi === addressId);
    if (!addressToDelete) return;

    // Nếu xóa địa chỉ mặc định, set địa chỉ khác làm mặc định
    if (addressToDelete.MacDinh) {
      const userAddresses = getAddresses(addressToDelete.MaND).filter(
        addr => addr.MaDiaChi !== addressId
      );
      if (userAddresses.length > 0) {
        setAddresses(prev =>
          prev.map(addr =>
            addr.MaDiaChi === userAddresses[0].MaDiaChi
              ? { ...addr, MacDinh: true }
              : addr
          )
        );
      }
    }

    setAddresses(prev => prev.filter(addr => addr.MaDiaChi !== addressId));
  };

  // Set địa chỉ mặc định
  const setDefaultAddress = (addressId: string, userId: string) => {
    setAddresses(prev =>
      prev.map(addr => {
        if (addr.MaND === userId) {
          return { ...addr, MacDinh: addr.MaDiaChi === addressId };
        }
        return addr;
      })
    );
  };

  // Lấy địa chỉ mặc định
  const getDefaultAddress = (userId: string): DiaChi | undefined => {
    return addresses.find(addr => addr.MaND === userId && addr.MacDinh);
  };

  return (
    <AddressContext.Provider
      value={{
        addresses,
        getAddresses,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        getDefaultAddress
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};

export const useAddress = () => {
  const context = useContext(AddressContext);
  if (context === undefined) {
    throw new Error('useAddress must be used within an AddressProvider');
  }
  return context;
};
