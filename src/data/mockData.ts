import { 
  Product, 
  Order, 
  Review, 
  Category, 
  Brand, 
  Supplier, 
  ProductSpec, 
  Inventory, 
  Customer, 
  User, 
  OrderDetail, 
  Payment, 
  DashboardStats 
} from '../types';

// Categories
export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Điện thoại',
    description: 'Điện thoại thông minh và phụ kiện',
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg',
    icon: '📱',
    color: 'blue',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Laptop',
    description: 'Laptop, Desktop và máy tính bảng',
    image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
    icon: '💻',
    color: 'green',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Tablet',
    description: 'Máy tính bảng và phụ kiện',
    image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg',
    icon: '📱💻',
    color: 'purple',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'Phụ kiện',
    description: 'Phụ kiện điện tử và công nghệ',
    image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg',
    icon: '🎧',
    color: 'orange',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

// Brands
export const mockBrands: Brand[] = [
  {
    id: '1',
    name: 'Apple',
    logo: 'https://logo.clearbit.com/apple.com',
    description: 'Tập đoàn công nghệ hàng đầu thế giới',
    website: 'https://apple.com',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Samsung',
    logo: 'https://logo.clearbit.com/samsung.com',
    description: 'Tập đoàn điện tử đa quốc gia Hàn Quốc',
    website: 'https://samsung.com',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Dell',
    logo: 'https://logo.clearbit.com/dell.com',
    description: 'Nhà sản xuất máy tính hàng đầu',
    website: 'https://dell.com',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'HP',
    logo: 'https://logo.clearbit.com/hp.com',
    description: 'Hewlett-Packard - Công ty công nghệ Mỹ',
    website: 'https://hp.com',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '5',
    name: 'Lenovo',
    logo: 'https://logo.clearbit.com/lenovo.com',
    description: 'Nhà sản xuất máy tính và thiết bị di động',
    website: 'https://lenovo.com',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '6',
    name: 'Asus',
    logo: 'https://logo.clearbit.com/asus.com',
    description: 'Nhà sản xuất bo mạch chủ và máy tính',
    website: 'https://asus.com',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '7',
    name: 'Xiaomi',
    logo: 'https://logo.clearbit.com/mi.com',
    description: 'Công ty công nghệ Trung Quốc',
    website: 'https://mi.com',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '8',
    name: 'Oppo',
    logo: 'https://logo.clearbit.com/oppo.com',
    description: 'Nhà sản xuất điện thoại thông minh',
    website: 'https://oppo.com',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

// Suppliers
export const mockSuppliers: Supplier[] = [
  {
    id: '1',
    name: 'Công ty TNHH Apple Việt Nam',
    contactPerson: 'Nguyễn Văn A',
    email: 'contact@apple.vn',
    phone: '1900-1234',
    address: '123 Nguyễn Huệ, Q1, TP.HCM',
    taxCode: '0123456789',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Samsung Electronics Việt Nam',
    contactPerson: 'Trần Thị B',
    email: 'contact@samsung.vn',
    phone: '1900-5678',
    address: '456 Lê Lợi, Q1, TP.HCM',
    taxCode: '9876543210',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Dell Technologies Việt Nam',
    contactPerson: 'Lê Văn C',
    email: 'contact@dell.vn',
    phone: '1900-9012',
    address: '789 Đồng Khởi, Q1, TP.HCM',
    taxCode: '1122334455',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    model: 'iPhone 15 Pro Max',
    brandId: '1',
    categoryId: '1',
    sku: 'IPH15PM-256-TIT',
    price: 29990000,
    originalPrice: 32990000,
    costPrice: 25000000,
    profitMargin: 20,
    image: '/assets/products/iphone-15-pro-max.png',
    images: [
      '/assets/products/iphone-15-pro-max.png',
      '/assets/products/iphone-15-pro-max-back.png'
    ],
    description: 'iPhone 15 Pro Max với chip A17 Pro mạnh mẽ, camera 48MP và pin trâu',
    shortDescription: 'iPhone 15 Pro Max 256GB Titan tự nhiên',
    stock: 25,
    minStock: 5,
    maxStock: 100,
    featured: true,
    isNew: true,
    isActive: true,
    rating: 4.8,
    reviewCount: 125,
    weight: 221,
    dimensions: {
      length: 15.9,
      width: 7.7,
      height: 0.83
    },
    warranty: '12 tháng',
    colorOptions: [
      { name: 'Titan tự nhiên', hex: '#A09D95' },
      { name: 'Titan xanh', hex: '#394856' },
      { name: 'Titan trắng', hex: '#F2F2F2' },
      { name: 'Titan đen', hex: '#3C3C3C' }
    ],
    storageOptions: [
      { capacity: '128GB', price: 29990000, sku: 'IP15PM-128-TN' },
      { capacity: '256GB', price: 34990000, sku: 'IP15PM-256-TN' },
      { capacity: '512GB', price: 44990000, sku: 'IP15PM-512-TN' },
      { capacity: '1TB', price: 54990000, sku: 'IP15PM-1TB-TN' }
    ],
    specs: {
      'Màn hình': '6.7 inch Super Retina XDR OLED, 2796 x 1290 pixels, 460 ppi',
      'Chip xử lý': 'Apple A17 Pro 6-core CPU, 6-core GPU, 16-core Neural Engine',
      'Dung lượng RAM': '8GB LPDDR5',
      'Bộ nhớ trong': '256GB NVMe SSD',
      'Camera sau': 'Chính 48MP f/1.78, Ultra Wide 12MP f/2.2, Telephoto 12MP f/2.8',
      'Camera trước': '12MP TrueDepth f/1.9',
      'Pin': '4441mAh, sạc nhanh 27W, sạc không dây 15W MagSafe',
      'Hệ điều hành': 'iOS 17',
      'Kết nối': '5G, Wi-Fi 6E, Bluetooth 5.3, Lightning, NFC',
      'Màu sắc': 'Titan tự nhiên',
      'Chất liệu': 'Khung Titanium, mặt lưng kính',
      'Tính năng': 'Face ID, Dynamic Island, Action Button, IP68'
    },
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
    brand: mockBrands[0],
    category: mockCategories[0]
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    model: 'Galaxy S24 Ultra',
    brandId: '2',
    categoryId: '1',
    sku: 'SGS24U-256-BLK',
    price: 26990000,
    costPrice: 22000000,
    profitMargin: 23,
    image: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg',
    description: 'Galaxy S24 Ultra với S Pen tích hợp và camera zoom 100x',
    shortDescription: 'Samsung Galaxy S24 Ultra 256GB Đen',
    stock: 18,
    minStock: 5,
    maxStock: 100,
    featured: true,
    isActive: true,
    rating: 4.7,
    reviewCount: 89,
    weight: 232,
    dimensions: {
      length: 16.2,
      width: 7.9,
      height: 0.88
    },
    warranty: '12 tháng',
    colorOptions: [
      { name: 'Đen Titan', hex: '#2C2C2C' },
      { name: 'Xám Titan', hex: '#898989' },
      { name: 'Tím Titan', hex: '#8B7CA6' },
      { name: 'Vàng Titan', hex: '#F4E4BC' }
    ],
    storageOptions: [
      { capacity: '256GB', price: 26990000, sku: 'SGS24U-256-BLK' },
      { capacity: '512GB', price: 29990000, sku: 'SGS24U-512-BLK' },
      { capacity: '1TB', price: 35990000, sku: 'SGS24U-1TB-BLK' }
    ],
    specs: {
      'Màn hình': '6.8 inch Dynamic AMOLED 2X, 3088 x 1440 pixels, 501 ppi, 120Hz',
      'Chip xử lý': 'Qualcomm Snapdragon 8 Gen 3 for Galaxy (4nm)',
      'Dung lượng RAM': '12GB LPDDR5X',
      'Bộ nhớ trong': '256GB UFS 4.0',
      'Camera sau': 'Chính 200MP f/1.7 OIS, Ultra Wide 12MP f/2.2, Telephoto 10MP f/2.4 OIS (3x), Telephoto 10MP f/4.9 OIS (10x)',
      'Camera trước': '12MP f/2.2',
      'Pin': '5000mAh, sạc nhanh 45W, sạc không dây 15W, sạc ngược không dây 4.5W',
      'Hệ điều hành': 'Android 14, One UI 6.1',
      'Kết nối': '5G, Wi-Fi 7, Bluetooth 5.3, USB-C 3.2, NFC',
      'Màu sắc': 'Đen Titan',
      'Chất liệu': 'Khung Titanium, mặt lưng kính Gorilla Glass Victus 2',
      'Tính năng': 'S Pen, IP68, Samsung DeX, Ultra Wideband'
    },
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z',
    brand: mockBrands[1],
    category: mockCategories[0]
  },
  {
    id: '3',
    name: 'MacBook Pro 14 inch M3',
    model: 'MacBook Pro 14 inch M3',
    brandId: '1',
    categoryId: '2',
    sku: 'MBP14-M3-512-SLV',
    price: 52990000,
    originalPrice: 54990000,
    costPrice: 45000000,
    profitMargin: 18,
    image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
    description: 'MacBook Pro 14 inch với chip M3 Pro mạnh mẽ cho công việc chuyên nghiệp',
    shortDescription: 'MacBook Pro 14 inch M3 512GB Bạc',
    stock: 12,
    minStock: 3,
    maxStock: 50,
    featured: true,
    isActive: true,
    rating: 4.9,
    reviewCount: 67,
    weight: 1600,
    dimensions: {
      length: 31.26,
      width: 22.12,
      height: 1.55
    },
    warranty: '12 tháng',
    specs: {
      'Màn hình': '14.2 inch Liquid Retina XDR mini-LED, 3024 x 1964 pixels, 254 ppi, 120Hz ProMotion',
      'Chip xử lý': 'Apple M3 Pro 12-core CPU, 18-core GPU, 16-core Neural Engine',
      'Dung lượng RAM': '18GB Unified Memory',
      'Bộ nhớ trong': '512GB SSD NVMe',
      'Camera': '1080p FaceTime HD camera với Center Stage',
      'Pin': '70Wh Lithium-polymer, lên đến 18 giờ',
      'Hệ điều hành': 'macOS Sonoma',
      'Kết nối': 'Wi-Fi 6E (802.11ax), Bluetooth 5.3, 3x Thunderbolt 4, HDMI, SDXC, MagSafe 3',
      'Màu sắc': 'Bạc',
      'Chất liệu': 'Nhôm tái chế, bàn phím Magic Keyboard với Touch ID',
      'Âm thanh': '6-speaker với force-cancelling woofers, Dolby Atmos',
      'Bảo mật': 'Touch ID, Secure Enclave, Apple T2 Security Chip'
    },
    colorOptions: [
      { name: 'Bạc', hex: '#E8E8E8' },
      { name: 'Xám không gian', hex: '#5C5C5C' }
    ],
    storageOptions: [
      { capacity: '512GB', price: 52990000, sku: 'MBP14-M3-512-SLV' },
      { capacity: '1TB', price: 59990000, sku: 'MBP14-M3-1TB-SLV' },
      { capacity: '2TB', price: 72990000, sku: 'MBP14-M3-2TB-SLV' }
    ],
    createdAt: '2024-01-08T00:00:00Z',
    updatedAt: '2024-01-08T00:00:00Z',
    brand: mockBrands[0],
    category: mockCategories[1]
  },
  {
    id: '4',
    name: 'Dell XPS 13 Plus',
    model: 'XPS 13 Plus',
    brandId: '3',
    categoryId: '2',
    sku: 'DXP13P-1TB-SLV',
    price: 35990000,
    costPrice: 30000000,
    profitMargin: 20,
    image: 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg',
    description: 'Laptop Dell XPS 13 Plus siêu mỏng nhẹ với màn hình InfinityEdge',
    shortDescription: 'Dell XPS 13 Plus 1TB Bạc',
    stock: 8,
    minStock: 2,
    maxStock: 30,
    isActive: true,
    rating: 4.6,
    reviewCount: 43,
    weight: 1270,
    dimensions: {
      length: 29.57,
      width: 19.9,
      height: 1.46
    },
    warranty: '12 tháng',
    specs: {
      screen: '13.4 inch OLED 3.5K',
      processor: 'Intel Core i7-1360P',
      ram: '16GB',
      storage: '1TB SSD',
      camera: '720p HD',
      battery: '55Wh',
      os: 'Windows 11',
      connectivity: 'Wi-Fi 6E, Bluetooth 5.2, Thunderbolt 4',
      color: 'Bạc'
    },
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-05T00:00:00Z',
    brand: mockBrands[2],
    category: mockCategories[1]
  },
  {
    id: '5',
    name: 'iPad Pro 12.9 inch M2',
    model: 'iPad Pro 12.9 inch M2',
    brandId: '1',
    categoryId: '3',
    sku: 'IPADP12-M2-256-SLV',
    price: 24990000,
    costPrice: 20000000,
    profitMargin: 25,
    image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg',
    description: 'iPad Pro 12.9 inch với chip M2 mạnh mẽ cho công việc chuyên nghiệp',
    shortDescription: 'iPad Pro 12.9 inch M2 256GB Bạc',
    stock: 15,
    minStock: 3,
    maxStock: 50,
    featured: true,
    isNew: true,
    isActive: true,
    rating: 4.9,
    reviewCount: 78,
    weight: 682,
    dimensions: {
      length: 28.06,
      width: 21.49,
      height: 0.64
    },
    warranty: '12 tháng',
    colorOptions: [
      { name: 'Bạc', hex: '#E8E8E8' },
      { name: 'Xám không gian', hex: '#5C5C5C' }
    ],
    storageOptions: [
      { capacity: '128GB', price: 24990000, sku: 'IPADPRO-128-SLV' },
      { capacity: '256GB', price: 28990000, sku: 'IPADPRO-256-SLV' },
      { capacity: '512GB', price: 36990000, sku: 'IPADPRO-512-SLV' },
      { capacity: '1TB', price: 44990000, sku: 'IPADPRO-1TB-SLV' },
      { capacity: '2TB', price: 52990000, sku: 'IPADPRO-2TB-SLV' }
    ],
    specs: {
      screen: '12.9 inch Liquid Retina XDR',
      processor: 'Apple M2',
      ram: '8GB',
      storage: '256GB',
      camera: '12MP + 10MP',
      battery: '40.88Wh',
      os: 'iPadOS 16',
      connectivity: 'Wi-Fi 6E, Bluetooth 5.3, USB-C',
      color: 'Bạc'
    },
    createdAt: '2024-01-12T00:00:00Z',
    updatedAt: '2024-01-12T00:00:00Z',
    brand: mockBrands[0],
    category: mockCategories[2]
  },
  {
    id: '6',
    name: 'AirPods Pro (Gen 2)',
    model: 'AirPods Pro (Gen 2)',
    brandId: '1',
    categoryId: '4',
    sku: 'APP2-WHT',
    price: 6490000,
    costPrice: 5000000,
    profitMargin: 30,
    image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg',
    description: 'AirPods Pro thế hệ 2 với chip H2 và khử tiếng ồn nâng cao',
    shortDescription: 'AirPods Pro (Gen 2) Trắng',
    stock: 45,
    minStock: 10,
    maxStock: 200,
    featured: true,
    isNew: true,
    isActive: true,
    rating: 4.8,
    reviewCount: 156,
    weight: 56,
    dimensions: {
      length: 6.0,
      width: 4.5,
      height: 2.1
    },
    warranty: '12 tháng',
    specs: {
      'Chip xử lý': 'Apple H2 chip với Computational Audio',
      'Driver': 'Dynamic driver tùy chỉnh, High-excursion woofer',
      'Khử tiếng ồn': 'Active Noise Cancellation (ANC) lên đến 2x tốt hơn',
      'Chế độ âm thanh': 'Transparency mode, Adaptive Transparency',
      'Âm thanh không gian': 'Spatial Audio với dynamic head tracking',
      'Pin tai nghe': 'Lên đến 6 giờ nghe nhạc với ANC bật',
      'Pin hộp sạc': 'Lên đến 30 giờ tổng cộng với hộp sạc MagSafe',
      'Sạc nhanh': '5 phút sạc = 1 giờ nghe nhạc',
      'Kết nối': 'Bluetooth 5.3, Lightning/USB-C (tùy phiên bản)',
      'Tính năng': 'Touch control, Find My, Adaptive EQ, IPX4',
      'Cảm biến': 'Force sensor, Inward-facing microphone, Skin-detect sensor',
      'Màu sắc': 'Trắng',
      'Hộp sạc': 'MagSafe Charging Case, sạc không dây Qi'
    },
    createdAt: '2024-01-12T00:00:00Z',
    updatedAt: '2024-01-12T00:00:00Z',
    brand: mockBrands[0],
    category: mockCategories[3]
  },
  {
    id: '7',
    name: 'Xiaomi Redmi Note 13 Pro',
    model: 'Redmi Note 13 Pro',
    brandId: '7',
    categoryId: '1',
    sku: 'XRN13P-256-BLU',
    price: 8990000,
    costPrice: 7000000,
    profitMargin: 28,
    image: '/assets/products/xiaomi-redmi-note-13-pro.png',
    images: [
      '/assets/products/xiaomi-redmi-note-13-pro.png',
      '/assets/products/xiaomi-redmi-note-13-pro-back.png'
    ],
    description: 'Redmi Note 13 Pro với camera 200MP và pin 5000mAh',
    shortDescription: 'Xiaomi Redmi Note 13 Pro 256GB Xanh',
    stock: 30,
    minStock: 5,
    maxStock: 100,
    featured: false,
    isActive: true,
    rating: 4.5,
    reviewCount: 92,
    weight: 199,
    dimensions: {
      length: 16.1,
      width: 7.5,
      height: 0.8
    },
    warranty: '12 tháng',
    specs: {
      screen: '6.67 inch AMOLED',
      processor: 'Snapdragon 7s Gen 2',
      ram: '8GB',
      storage: '256GB',
      camera: '200MP + 8MP + 2MP',
      battery: '5000mAh',
      os: 'MIUI 14',
      connectivity: '5G, Wi-Fi 6, Bluetooth 5.2',
      color: 'Xanh'
    },
    createdAt: '2024-01-18T00:00:00Z',
    updatedAt: '2024-01-18T00:00:00Z',
    brand: mockBrands[6],
    category: mockCategories[0]
  },
  {
    id: '8',
    name: 'Lenovo ThinkPad X1 Carbon',
    model: 'ThinkPad X1 Carbon Gen 11',
    brandId: '5',
    categoryId: '2',
    sku: 'LTPX1C-1TB-BLK',
    price: 45990000,
    costPrice: 38000000,
    profitMargin: 21,
    image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
    description: 'ThinkPad X1 Carbon siêu mỏng nhẹ cho doanh nhân',
    shortDescription: 'Lenovo ThinkPad X1 Carbon 1TB Đen',
    stock: 6,
    minStock: 2,
    maxStock: 25,
    featured: false,
    isActive: true,
    rating: 4.7,
    reviewCount: 34,
    weight: 1120,
    dimensions: {
      length: 31.5,
      width: 22.2,
      height: 1.55
    },
    warranty: '12 tháng',
    specs: {
      screen: '14 inch WUXGA IPS',
      processor: 'Intel Core i7-1355U',
      ram: '16GB',
      storage: '1TB SSD',
      camera: '1080p HD',
      battery: '57Wh',
      os: 'Windows 11 Pro',
      connectivity: 'Wi-Fi 6E, Bluetooth 5.1, Thunderbolt 4',
      color: 'Đen'
    },
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z',
    brand: mockBrands[4],
    category: mockCategories[1]
  },
  {
    id: '9',
    name: 'OPPO Reno10 Pro+',
    model: 'Reno10 Pro+',
    brandId: '8',
    categoryId: '1',
    sku: 'OPR10P-256-PUR',
    price: 15990000,
    costPrice: 13000000,
    profitMargin: 23,
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg',
    description: 'OPPO Reno10 Pro+ với camera tele 64MP',
    shortDescription: 'OPPO Reno10 Pro+ 256GB Tím',
    stock: 22,
    minStock: 5,
    maxStock: 80,
    featured: true,
    isNew: true,
    isActive: true,
    rating: 4.6,
    reviewCount: 40,
    warranty: '12 tháng',
    specs: {
      screen: '6.74 inch AMOLED 120Hz',
      processor: 'Snapdragon 8+ Gen 1',
      ram: '12GB',
      storage: '256GB',
      camera: '50MP + 64MP + 8MP',
      battery: '4700mAh',
      os: 'Android 13',
      connectivity: '5G, Wi-Fi 6, Bluetooth 5.3',
      color: 'Tím'
    },
    createdAt: '2024-01-22T00:00:00Z',
    updatedAt: '2024-01-22T00:00:00Z',
    brand: mockBrands[7],
    category: mockCategories[0]
  },
  {
    id: '10',
    name: 'Samsung Galaxy Tab S9',
    model: 'Galaxy Tab S9',
    brandId: '2',
    categoryId: '3',
    sku: 'SGTABS9-128-GRY',
    price: 18990000,
    costPrice: 16000000,
    profitMargin: 19,
    image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg',
    description: 'Máy tính bảng AMOLED với S Pen',
    shortDescription: 'Galaxy Tab S9 128GB Xám',
    stock: 14,
    minStock: 3,
    maxStock: 40,
    featured: false,
    isActive: true,
    rating: 4.5,
    reviewCount: 28,
    warranty: '12 tháng',
    specs: {
      screen: '11 inch Dynamic AMOLED 2X 120Hz',
      processor: 'Snapdragon 8 Gen 2',
      ram: '8GB',
      storage: '128GB',
      camera: '13MP',
      battery: '8400mAh',
      os: 'Android 13',
      connectivity: 'Wi‑Fi 6E, Bluetooth 5.3, USB‑C',
      color: 'Xám'
    },
    createdAt: '2024-01-18T00:00:00Z',
    updatedAt: '2024-01-18T00:00:00Z',
    brand: mockBrands[1],
    category: mockCategories[2]
  },
  {
    id: '11',
    name: 'Asus ROG Zephyrus G14',
    model: 'ROG Zephyrus G14 2023',
    brandId: '6',
    categoryId: '2',
    sku: 'ASUSG14-RTX4060',
    price: 39990000,
    costPrice: 34000000,
    profitMargin: 18,
    image: 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg',
    description: 'Laptop gaming mỏng nhẹ hiệu năng cao',
    shortDescription: 'ROG Zephyrus G14 RTX 4060',
    stock: 10,
    minStock: 2,
    maxStock: 30,
    featured: true,
    isActive: true,
    rating: 4.8,
    reviewCount: 51,
    warranty: '24 tháng',
    specs: {
      screen: '14 inch QHD 165Hz',
      processor: 'AMD Ryzen 9 7940HS',
      ram: '16GB',
      storage: '1TB SSD',
      camera: '1080p',
      battery: '76Wh',
      os: 'Windows 11',
      connectivity: 'Wi‑Fi 6E, Bluetooth 5.3, USB‑C',
      color: 'Trắng'
    },
    createdAt: '2024-01-14T00:00:00Z',
    updatedAt: '2024-01-14T00:00:00Z',
    brand: mockBrands[5],
    category: mockCategories[1]
  },
  {
    id: '12',
    name: 'Logitech MX Master 3S',
    model: 'MX Master 3S',
    brandId: '6',
    categoryId: '4',
    sku: 'LOGIMX3S-GRY',
    price: 2490000,
    costPrice: 1900000,
    profitMargin: 31,
    image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg',
    description: 'Chuột không dây cao cấp cho công việc sáng tạo',
    shortDescription: 'Logitech MX Master 3S Xám',
    stock: 60,
    minStock: 10,
    maxStock: 200,
    featured: false,
    isActive: true,
    rating: 4.9,
    reviewCount: 210,
    warranty: '24 tháng',
    specs: {
      'Kết nối': 'Bluetooth Low Energy, Logi Bolt USB receiver',
      'Cảm biến': 'Darkfield 8000 DPI (200-8000 DPI)',
      'Pin': 'Lithium-ion tích hợp, 70 ngày sử dụng, sạc USB-C',
      'Nút bấm': '7 nút bấm tùy chỉnh, scroll wheel từ tính',
      'Tính năng': 'Flow (điều khiển nhiều máy), Easy-Switch (3 thiết bị)',
      'Hệ điều hành': 'Windows 10/11, macOS 10.15+, Linux, iPadOS 13.4+',
      'Màu sắc': 'Xám Graphite',
      'Kích thước': '125.9 x 84.3 x 51.0 mm',
      'Trọng lượng': '141g',
      'Phần mềm': 'Logitech Options+',
      'Chất liệu': 'Nhựa tái chế 70%'
    },
    createdAt: '2024-01-11T00:00:00Z',
    updatedAt: '2024-01-11T00:00:00Z',
    brand: mockBrands[5],
    category: mockCategories[3]
  }
];

// Product Specifications
export const mockProductSpecs: ProductSpec[] = [
  {
    id: '1',
    productId: '1',
    specName: 'Màn hình',
    specValue: '6.7 inch Super Retina XDR',
    displayOrder: 1,
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '2',
    productId: '1',
    specName: 'Chip',
    specValue: 'Apple A17 Pro',
    displayOrder: 2,
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '3',
    productId: '1',
    specName: 'RAM',
    specValue: '8GB',
    displayOrder: 3,
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '4',
    productId: '1',
    specName: 'Bộ nhớ',
    specValue: '256GB',
    displayOrder: 4,
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '5',
    productId: '1',
    specName: 'Camera',
    specValue: '48MP + 12MP + 12MP',
    displayOrder: 5,
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '6',
    productId: '1',
    specName: 'Pin',
    specValue: '4441mAh',
    displayOrder: 6,
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '7',
    productId: '1',
    specName: 'Hệ điều hành',
    specValue: 'iOS 17',
    displayOrder: 7,
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  }
];

// Inventory
export const mockInventory: Inventory[] = [
  {
    id: '1',
    productId: '1',
    supplierId: '1',
    quantityIn: 30,
    quantityOut: 5,
    quantityAvailable: 25,
    unitCost: 25000000,
    totalValue: 625000000,
    lastUpdated: '2024-01-20T00:00:00Z',
    notes: 'Nhập hàng lần 1',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  },
  {
    id: '2',
    productId: '2',
    supplierId: '2',
    quantityIn: 25,
    quantityOut: 7,
    quantityAvailable: 18,
    unitCost: 22000000,
    totalValue: 396000000,
    lastUpdated: '2024-01-18T00:00:00Z',
    notes: 'Nhập hàng lần 1',
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-18T00:00:00Z'
  },
  {
    id: '3',
    productId: '3',
    supplierId: '1',
    quantityIn: 15,
    quantityOut: 3,
    quantityAvailable: 12,
    unitCost: 45000000,
    totalValue: 540000000,
    lastUpdated: '2024-01-16T00:00:00Z',
    notes: 'Nhập hàng lần 1',
    createdAt: '2024-01-08T00:00:00Z',
    updatedAt: '2024-01-16T00:00:00Z'
  },
  {
    id: '4',
    productId: '4',
    supplierId: '3',
    quantityIn: 40,
    quantityOut: 8,
    quantityAvailable: 32,
    unitCost: 8000000,
    totalValue: 256000000,
    lastUpdated: '2024-01-22T00:00:00Z',
    notes: 'Nhập hàng lần 1',
    createdAt: '2024-01-18T00:00:00Z',
    updatedAt: '2024-01-22T00:00:00Z'
  },
  {
    id: '5',
    productId: '5',
    supplierId: '4',
    quantityIn: 50,
    quantityOut: 12,
    quantityAvailable: 38,
    unitCost: 6500000,
    totalValue: 247000000,
    lastUpdated: '2024-01-21T00:00:00Z',
    notes: 'Nhập hàng lần 1',
    createdAt: '2024-01-17T00:00:00Z',
    updatedAt: '2024-01-21T00:00:00Z'
  },
  {
    id: '6',
    productId: '6',
    supplierId: '2',
    quantityIn: 35,
    quantityOut: 10,
    quantityAvailable: 25,
    unitCost: 20000000,
    totalValue: 500000000,
    lastUpdated: '2024-01-19T00:00:00Z',
    notes: 'Nhập hàng lần 1',
    createdAt: '2024-01-14T00:00:00Z',
    updatedAt: '2024-01-19T00:00:00Z'
  },
  {
    id: '7',
    productId: '7',
    supplierId: '5',
    quantityIn: 60,
    quantityOut: 15,
    quantityAvailable: 45,
    unitCost: 500000,
    totalValue: 22500000,
    lastUpdated: '2024-01-23T00:00:00Z',
    notes: 'Nhập hàng lần 1',
    createdAt: '2024-01-19T00:00:00Z',
    updatedAt: '2024-01-23T00:00:00Z'
  },
  {
    id: '8',
    productId: '8',
    supplierId: '6',
    quantityIn: 45,
    quantityOut: 9,
    quantityAvailable: 36,
    unitCost: 1200000,
    totalValue: 43200000,
    lastUpdated: '2024-01-20T00:00:00Z',
    notes: 'Nhập hàng lần 1',
    createdAt: '2024-01-16T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  },
  {
    id: '9',
    productId: '9',
    supplierId: '1',
    quantityIn: 30,
    quantityOut: 6,
    quantityAvailable: 24,
    unitCost: 35000000,
    totalValue: 840000000,
    lastUpdated: '2024-01-24T00:00:00Z',
    notes: 'Nhập hàng lần 1',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-24T00:00:00Z'
  },
  {
    id: '10',
    productId: '10',
    supplierId: '7',
    quantityIn: 20,
    quantityOut: 4,
    quantityAvailable: 16,
    unitCost: 15000000,
    totalValue: 240000000,
    lastUpdated: '2024-01-17T00:00:00Z',
    notes: 'Nhập hàng lần 1',
    createdAt: '2024-01-13T00:00:00Z',
    updatedAt: '2024-01-17T00:00:00Z'
  },
  {
    id: '11',
    productId: '11',
    supplierId: '8',
    quantityIn: 25,
    quantityOut: 5,
    quantityAvailable: 20,
    unitCost: 12000000,
    totalValue: 240000000,
    lastUpdated: '2024-01-25T00:00:00Z',
    notes: 'Nhập hàng lần 1',
    createdAt: '2024-01-21T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z'
  },
  {
    id: '12',
    productId: '12',
    supplierId: '2',
    quantityIn: 18,
    quantityOut: 3,
    quantityAvailable: 15,
    unitCost: 28000000,
    totalValue: 420000000,
    lastUpdated: '2024-01-26T00:00:00Z',
    notes: 'Nhập hàng lần 1',
    createdAt: '2024-01-22T00:00:00Z',
    updatedAt: '2024-01-26T00:00:00Z'
  }
];

// Users
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@store.com',
    name: 'Admin User',
    phone: '0901234567',
    address: '123 Admin Street, HCM',
    role: 'admin',
    isActive: true,
    lastLogin: '2024-01-25T10:30:00Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-25T10:30:00Z'
  },
  {
    id: '2',
    email: 'customer1@email.com',
    name: 'Nguyễn Văn A',
    phone: '0912345678',
    address: '456 Customer Street, HCM',
    role: 'customer',
    isActive: true,
    lastLogin: '2024-01-24T15:20:00Z',
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-24T15:20:00Z'
  },
  {
    id: '3',
    email: 'customer2@email.com',
    name: 'Trần Thị B',
    phone: '0923456789',
    address: '789 Customer Street, HCM',
    role: 'customer',
    isActive: true,
    lastLogin: '2024-01-23T09:15:00Z',
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-23T09:15:00Z'
  }
];

// Customers
export const mockCustomers: Customer[] = [
  {
    id: '1',
    userId: '2',
    fullName: 'Nguyễn Văn A',
    email: 'customer1@email.com',
    phone: '0912345678',
    address: '456 Customer Street',
    city: 'TP.HCM',
    district: 'Quận 1',
    ward: 'Phường Bến Nghé',
    dateOfBirth: '1990-05-15',
    gender: 'male',
    totalOrders: 3,
    totalSpent: 45000000,
    loyaltyPoints: 4500,
    isActive: true,
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-24T15:20:00Z',
    user: mockUsers[1]
  },
  {
    id: '2',
    userId: '3',
    fullName: 'Trần Thị B',
    email: 'customer2@email.com',
    phone: '0923456789',
    address: '789 Customer Street',
    city: 'TP.HCM',
    district: 'Quận 2',
    ward: 'Phường Thủ Thiêm',
    dateOfBirth: '1985-12-20',
    gender: 'female',
    totalOrders: 1,
    totalSpent: 15000000,
    loyaltyPoints: 1500,
    isActive: true,
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-23T09:15:00Z',
    user: mockUsers[2]
  }
];

export const mockOrders: Order[] = [
  {
    id: 'ORD001',
    orderNumber: 'ORD-2024-001',
    userId: '2',
    customerId: '1',
    total: 30040000,
    subtotal: 29990000,
    shippingFee: 50000,
    discount: 0,
    tax: 0,
    status: 'delivered',
    paymentStatus: 'paid',
    paymentMethod: 'transfer',
    shippingAddress: {
      name: 'Nguyễn Văn A',
      phone: '0912345678',
      address: '123 Đường ABC',
      city: 'TP.HCM',
      district: 'Quận 1',
      ward: 'Phường Bến Nghé'
    },
    trackingNumber: 'VN123456789',
    shippedAt: '2024-01-22T00:00:00Z',
    deliveredAt: '2024-01-25T00:00:00Z',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
    customer: mockCustomers[0]
  },
  {
    id: 'ORD002',
    orderNumber: 'ORD-2024-002',
    userId: '2',
    customerId: '1',
    total: 15050000,
    subtotal: 15000000,
    shippingFee: 25000,
    discount: 0,
    tax: 0,
    status: 'shipping',
    paymentStatus: 'paid',
    paymentMethod: 'wallet',
    shippingAddress: {
      name: 'Nguyễn Văn A',
      phone: '0912345678',
      address: '456 Đường XYZ',
      city: 'Hà Nội',
      district: 'Quận Ba Đình',
      ward: 'Phường Cống Vị'
    },
    trackingNumber: 'VN987654321',
    shippedAt: '2024-02-01T00:00:00Z',
    deliveredAt: undefined,
    createdAt: '2024-01-30T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z',
    customer: mockCustomers[0]
  },
  {
    id: 'ORD003',
    orderNumber: 'ORD-2024-003',
    userId: '2',
    customerId: '1',
    total: 8025000,
    subtotal: 8000000,
    shippingFee: 25000,
    discount: 0,
    tax: 0,
    status: 'processing',
    paymentStatus: 'paid',
    paymentMethod: 'wallet',
    shippingAddress: {
      name: 'Nguyễn Văn A',
      phone: '0912345678',
      address: '789 Đường DEF',
      city: 'Đà Nẵng',
      district: 'Quận Hải Châu',
      ward: 'Phường Hải Châu I'
    },
    trackingNumber: undefined,
    shippedAt: undefined,
    deliveredAt: undefined,
    createdAt: '2024-02-05T00:00:00Z',
    updatedAt: '2024-02-05T00:00:00Z',
    customer: mockCustomers[0]
  },
  {
    id: 'ORD004',
    orderNumber: 'ORD-2024-004',
    userId: '2',
    customerId: '1',
    total: 2025000,
    subtotal: 2000000,
    shippingFee: 25000,
    discount: 0,
    tax: 0,
    status: 'cancelled',
    paymentStatus: 'refunded',
    paymentMethod: 'cod',
    shippingAddress: {
      name: 'Nguyễn Văn A',
      phone: '0912345678',
      address: '321 Đường GHI',
      city: 'TP.HCM',
      district: 'Quận 3',
      ward: 'Phường 14'
    },
    trackingNumber: undefined,
    shippedAt: undefined,
    deliveredAt: undefined,
    createdAt: '2024-02-10T00:00:00Z',
    updatedAt: '2024-02-12T00:00:00Z',
    customer: mockCustomers[0]
  }
];

// Order Details
export const mockOrderDetails: OrderDetail[] = [
  {
    id: '1',
    orderId: 'ORD001',
    productId: '1',
    quantity: 1,
    unitPrice: 29990000,
    totalPrice: 29990000,
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z',
    product: mockProducts[0]
  },
  {
    id: '2',
    orderId: 'ORD002',
    productId: '2',
    quantity: 1,
    unitPrice: 15000000,
    totalPrice: 15000000,
    createdAt: '2024-01-30T00:00:00Z',
    updatedAt: '2024-01-30T00:00:00Z',
    product: mockProducts[1]
  },
  {
    id: '3',
    orderId: 'ORD003',
    productId: '3',
    quantity: 2,
    unitPrice: 4000000,
    totalPrice: 8000000,
    createdAt: '2024-02-05T00:00:00Z',
    updatedAt: '2024-02-05T00:00:00Z',
    product: mockProducts[2]
  },
  {
    id: '4',
    orderId: 'ORD004',
    productId: '4',
    quantity: 1,
    unitPrice: 2000000,
    totalPrice: 2000000,
    createdAt: '2024-02-10T00:00:00Z',
    updatedAt: '2024-02-10T00:00:00Z',
    product: mockProducts[3]
  }
];

// Payments
export const mockPayments: Payment[] = [
  {
    id: '1',
    orderId: 'ORD001',
    amount: 30040000,
    method: 'bank_transfer',
    status: 'completed',
    transactionId: 'TXN123456789',
    paymentGateway: 'vnpay',
    paidAt: '2024-01-20T10:30:00Z',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-20T10:30:00Z'
  }
];

export const mockReviews: Review[] = [
  {
    id: 'REV001',
    productId: '1',
    userId: '2',
    userName: 'Nguyễn Văn A',
    rating: 5,
    comment: 'Sản phẩm rất tốt, giao hàng nhanh!',
    isVerified: true,
    helpfulCount: 12,
    createdAt: '2024-01-26T00:00:00Z',
    updatedAt: '2024-01-26T00:00:00Z',
    product: mockProducts[0],
    user: mockUsers[1]
  }
];

// Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  totalRevenue: 150000000,
  totalOrders: 25,
  totalCustomers: 150,
  totalProducts: 8,
  lowStockProducts: 2,
  pendingOrders: 5,
  monthlyRevenue: 45000000,
  monthlyOrders: 8,
  // Thống kê theo danh mục
  phoneProducts: 3,
  computerProducts: 3,
  accessoryProducts: 1,
  tabletProducts: 1,
  // Doanh thu theo danh mục
  phoneRevenue: 65000000,
  computerRevenue: 70000000,
  accessoryRevenue: 10000000,
  tabletRevenue: 5000000,
  // Top sản phẩm bán chạy
  topSellingProducts: [
    {
      product: mockProducts[0],
      quantitySold: 15,
      revenue: 449850000
    },
    {
      product: mockProducts[1],
      quantitySold: 12,
      revenue: 323880000
    },
    {
      product: mockProducts[6],
      quantitySold: 25,
      revenue: 224750000
    }
  ],
  // Top điện thoại bán chạy
  topSellingPhones: [
    {
      product: mockProducts[0],
      quantitySold: 15,
      revenue: 449850000
    },
    {
      product: mockProducts[1],
      quantitySold: 12,
      revenue: 323880000
    },
    {
      product: mockProducts[6],
      quantitySold: 25,
      revenue: 224750000
    }
  ],
  // Top máy tính bán chạy
  topSellingComputers: [
    {
      product: mockProducts[2],
      quantitySold: 8,
      revenue: 423920000
    },
    {
      product: mockProducts[3],
      quantitySold: 5,
      revenue: 179950000
    },
    {
      product: mockProducts[7],
      quantitySold: 3,
      revenue: 137970000
    }
  ],
  // Khách hàng VIP
  vipCustomers: mockCustomers.filter(c => c.totalSpent > 30000000),
  // Sản phẩm cần nhập
  lowStockItems: mockProducts.filter(p => p.stock <= p.minStock),
  recentOrders: mockOrders,
  recentCustomers: mockCustomers,
  // Biểu đồ doanh thu 7 ngày
  revenueChart: [
    { date: '2024-01-19', revenue: 5000000, orders: 2 },
    { date: '2024-01-20', revenue: 12000000, orders: 4 },
    { date: '2024-01-21', revenue: 8000000, orders: 3 },
    { date: '2024-01-22', revenue: 15000000, orders: 5 },
    { date: '2024-01-23', revenue: 10000000, orders: 3 },
    { date: '2024-01-24', revenue: 18000000, orders: 6 },
    { date: '2024-01-25', revenue: 22000000, orders: 7 }
  ]
};  