// API Base URL
const API_BASE_URL = 'http://localhost:5000/api';

// API Service
export const api = {
  // Products
  async getProducts() {
    const response = await fetch(`${API_BASE_URL}/products`);
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
  },

  async getProduct(id: string) {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Failed to fetch product');
    return response.json();
  },

  async createProduct(data: any) {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to create product');
    return response.json();
  },

  async updateProduct(id: string, data: any) {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to update product');
    return response.json();
  },

  async deleteProduct(id: string) {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete product');
    return response.json();
  },

  // Categories
  async getCategories() {
    const response = await fetch(`${API_BASE_URL}/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return response.json();
  },

  async createCategory(data: any) {
    const response = await fetch(`${API_BASE_URL}/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to create category');
    return response.json();
  },

  async updateCategory(id: string, data: any) {
    const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to update category');
    return response.json();
  },

  async deleteCategory(id: string) {
    const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete category');
    return response.json();
  },

  // Suppliers
  async getSuppliers() {
    const response = await fetch(`${API_BASE_URL}/suppliers`);
    if (!response.ok) throw new Error('Failed to fetch suppliers');
    return response.json();
  },

  async createSupplier(data: any) {
    const response = await fetch(`${API_BASE_URL}/suppliers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to create supplier');
    return response.json();
  },

  async updateSupplier(id: string, data: any) {
    const response = await fetch(`${API_BASE_URL}/suppliers/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to update supplier');
    return response.json();
  },

  async deleteSupplier(id: string) {
    const response = await fetch(`${API_BASE_URL}/suppliers/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete supplier');
    return response.json();
  },

  // Orders
  async getOrders() {
    const response = await fetch(`${API_BASE_URL}/orders`);
    if (!response.ok) throw new Error('Failed to fetch orders');
    return response.json();
  },

  async getUserOrders(userId: string) {
    const response = await fetch(`${API_BASE_URL}/orders/user/${userId}`);
    if (!response.ok) throw new Error('Failed to fetch user orders');
    return response.json();
  },

  async createOrder(data: any) {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create order');
    }
    return response.json();
  },

  async updateOrderStatus(orderId: string, status: string) {
    const response = await fetch(`${API_BASE_URL}/orders/${orderId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    if (!response.ok) throw new Error('Failed to update order status');
    return response.json();
  },

  async deleteOrder(orderId: string) {
    const response = await fetch(`${API_BASE_URL}/orders/${orderId}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete order');
    return response.json();
  },

  // Users & Auth
  async getUsers() {
    const response = await fetch(`${API_BASE_URL}/users`);
    if (!response.ok) throw new Error('Failed to fetch users');
    const users = await response.json();
    
    // Map role từ tiếng Việt sang tiếng Anh
    return users.map((user: any) => ({
      ...user,
      role: user.role === 'Khách hàng' ? 'customer' : 
            user.role === 'Quản trị viên' ? 'admin' : 
            user.role === 'Nhân viên' ? 'staff' : 
            user.role.toLowerCase(),
      isActive: true, // Mặc định active
      updatedAt: user.updatedAt || user.createdAt
    }));
  },

  async login(email: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Đăng nhập thất bại');
    }
    const data = await response.json();
    return data;
  },

  async register(data: { email: string; password: string; name: string; phone?: string }) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Đăng ký thất bại');
    }
    return response.json();
  },

  async updateUserAddress(userId: string, data: { address: string; addressType?: string }) {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/address`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || 'Failed to update user address');
    }
    return response.json();
  },

  async getUserAddress(userId: string) {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/address`);
    if (!response.ok) throw new Error('Failed to fetch user address');
    return response.json();
  },

  // Reviews
  async getProductReviews(productId: string) {
    const response = await fetch(`${API_BASE_URL}/reviews/product/${productId}`);
    if (!response.ok) throw new Error('Failed to fetch reviews');
    return response.json();
  },

  async getProductReviewStats(productId: string) {
    const response = await fetch(`${API_BASE_URL}/reviews/product/${productId}/stats`);
    if (!response.ok) throw new Error('Failed to fetch review stats');
    return response.json();
  },

  async addReview(data: { productId: string; userId: string; rating: number; content: string; orderId?: string }) {
    const response = await fetch(`${API_BASE_URL}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to add review');
    }
    return response.json();
  },

  async getOrderReviewedProducts(orderId: string, userId: string) {
    const response = await fetch(`${API_BASE_URL}/reviews/order/${orderId}/user/${userId}`);
    if (!response.ok) throw new Error('Failed to fetch reviewed products for order');
    return response.json() as Promise<string[]>;
  },

  async getUserReviews(userId: string) {
    const response = await fetch(`${API_BASE_URL}/reviews/user/${userId}`);
    if (!response.ok) throw new Error('Failed to fetch user reviews');
    return response.json();
  },

  // Check if user has purchased a product (has delivered order containing this product)
  async hasUserPurchasedProduct(userId: string, productId: string) {
    const response = await fetch(`${API_BASE_URL}/orders/user/${userId}/product/${productId}/purchased`);
    if (!response.ok) return false;
    const data = await response.json();
    return data.hasPurchased || false;
  },

  // Warranty
  async getProductWarranty(productId: string) {
    const response = await fetch(`${API_BASE_URL}/warranty/product/${productId}`);
    if (!response.ok) {
      if (response.status === 404) return { hasWarranty: false };
      throw new Error('Failed to fetch warranty info');
    }
    return response.json();
  },

  async getAllWarranties() {
    const response = await fetch(`${API_BASE_URL}/warranty`);
    if (!response.ok) throw new Error('Failed to fetch warranties');
    return response.json();
  },

  async addWarranty(data: { productId: number; duration: number; description?: string }) {
    const response = await fetch(`${API_BASE_URL}/warranty`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to add warranty');
    }
    return response.json();
  },

  async updateWarranty(warrantyId: number, data: { duration: number; description?: string }) {
    const response = await fetch(`${API_BASE_URL}/warranty/${warrantyId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update warranty');
    }
    return response.json();
  },

  async deleteWarranty(warrantyId: number) {
    const response = await fetch(`${API_BASE_URL}/warranty/${warrantyId}`, {
      method: 'DELETE'
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to delete warranty');
    }
    return response.json();
  }
};
