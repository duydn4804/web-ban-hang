const express = require('express');
const router = express.Router();
const { getConnection, sql } = require('../config/database');

// GET: Lấy tất cả đơn hàng
router.get('/', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`
      SELECT 
        DH.MaDH as id,
        DH.MaND as userId,
        DH.NgayDat as createdAt,
        DH.TrangThai as status,
        DH.PhuongThucThanhToan as paymentMethod,
        ND.HoTen as customerName,
        ND.Email as customerEmail,
        ND.SoDienThoai as customerPhone,
        DC.DiaChi as shippingAddress,
        DC.LoaiDiaChi as addressType
      FROM DonHang DH
      INNER JOIN NguoiDung ND ON DH.MaND = ND.MaND
      LEFT JOIN DiaChi DC ON DH.MaDiaChi = DC.MaDiaChi
      ORDER BY DH.NgayDat DESC
    `);
    
    // Lấy chi tiết đơn hàng và tính tổng tiền
    const orders = await Promise.all(result.recordset.map(async (order) => {
      const details = await pool.request()
        .input('MaDH', sql.Int, order.id)
        .query(`
          SELECT 
            CT.MaSP as productId,
            CT.SoLuong as quantity,
            CT.DonGia as price,
            CT.ThanhTien as totalPrice,
            CT.MauSac as selectedColor,
            CT.DungLuong as selectedStorage,
            SP.TenSP as productName,
            SP.HinhAnh as productImage
          FROM ChiTietDonHang CT
          INNER JOIN SanPham SP ON CT.MaSP = SP.MaSP
          WHERE CT.MaDH = @MaDH
        `);
      
      const items = details.recordset.map(item => ({
        id: item.productId.toString(),
        productId: item.productId.toString(),
        name: item.productName,
        image: item.productImage ? item.productImage.split(';')[0] : '',
        quantity: item.quantity,
        price: parseFloat(item.price),
        total: parseFloat(item.totalPrice),
        selectedColor: item.selectedColor,
        selectedStorage: item.selectedStorage
      }));
      
      const subtotal = items.reduce((sum, item) => sum + item.total, 0);
      
      return {
        id: order.id.toString(),
        MaDH: order.id,
        userId: order.userId.toString(),
        MaND: order.userId,
        orderNumber: `ORD-${order.id.toString().padStart(6, '0')}`,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        customerPhone: order.customerPhone,
        status: order.status,
        TrangThai: order.status,
        paymentMethod: order.paymentMethod,
        shippingAddress: {
          name: order.customerName,
          phone: order.customerPhone,
          address: order.shippingAddress || '',
          city: '',
          district: '',
          ward: ''
        },
        items: items,
        subtotal: subtotal,
        shippingFee: 30000, // Phí ship cố định
        total: subtotal + 30000,
        createdAt: order.createdAt,
        updatedAt: order.createdAt
      };
    }));
    
    res.json(orders);
  } catch (error) {
    console.error('Lỗi lấy đơn hàng:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

// GET: Lấy đơn hàng của một user
router.get('/user/:userId', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request()
      .input('MaND', sql.Int, req.params.userId)
      .query(`
        SELECT 
          DH.MaDH as id,
          DH.MaND as userId,
          DH.NgayDat as createdAt,
          DH.TrangThai as status,
          DH.PhuongThucThanhToan as paymentMethod,
          ND.HoTen as customerName,
          ND.Email as customerEmail,
          ND.SoDienThoai as customerPhone,
          DC.DiaChi as shippingAddress,
          DC.LoaiDiaChi as addressType
        FROM DonHang DH
        INNER JOIN NguoiDung ND ON DH.MaND = ND.MaND
        LEFT JOIN DiaChi DC ON DH.MaDiaChi = DC.MaDiaChi
        WHERE DH.MaND = @MaND
        ORDER BY DH.NgayDat DESC
      `);
    
    // Lấy chi tiết đơn hàng
    const orders = await Promise.all(result.recordset.map(async (order) => {
      const details = await pool.request()
        .input('MaDH', sql.Int, order.id)
        .query(`
          SELECT 
            CT.MaSP as productId,
            CT.SoLuong as quantity,
            CT.DonGia as price,
            CT.ThanhTien as totalPrice,
            CT.MauSac as selectedColor,
            CT.DungLuong as selectedStorage,
            SP.TenSP as productName,
            SP.HinhAnh as productImage
          FROM ChiTietDonHang CT
          INNER JOIN SanPham SP ON CT.MaSP = SP.MaSP
          WHERE CT.MaDH = @MaDH
        `);
      
      const items = details.recordset.map(item => ({
        id: item.productId.toString(),
        productId: item.productId.toString(),
        name: item.productName,
        image: item.productImage ? item.productImage.split(';')[0] : '',
        quantity: item.quantity,
        price: parseFloat(item.price),
        total: parseFloat(item.totalPrice),
        selectedColor: item.selectedColor,
        selectedStorage: item.selectedStorage
      }));
      
      const subtotal = items.reduce((sum, item) => sum + item.total, 0);
      
      return {
        id: order.id.toString(),
        MaDH: order.id,
        userId: order.userId.toString(),
        MaND: order.userId,
        orderNumber: `ORD-${order.id.toString().padStart(6, '0')}`,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        customerPhone: order.customerPhone,
        status: order.status,
        TrangThai: order.status,
        paymentMethod: order.paymentMethod,
        shippingAddress: {
          name: order.customerName,
          phone: order.customerPhone,
          address: order.shippingAddress || '',
          city: '',
          district: '',
          ward: ''
        },
        items: items,
        subtotal: subtotal,
        shippingFee: 30000,
        total: subtotal + 30000,
        createdAt: order.createdAt,
        updatedAt: order.createdAt
      };
    }));
    
    res.json(orders);
  } catch (error) {
    console.error('Lỗi lấy đơn hàng user:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

// GET: Lấy chi tiết đơn hàng
router.get('/:id', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request()
      .input('id', sql.Int, req.params.id)
      .query(`
        SELECT 
          DH.MaDH as orderId,
          DH.NgayDat as orderDate,
          DH.TrangThai as status,
          DH.PhuongThucThanhToan as paymentMethod,
          SP.TenSP as productName,
          CT.SoLuong as quantity,
          CT.DonGia as price,
          CT.ThanhTien as total,
          CT.MauSac as selectedColor,
          CT.DungLuong as selectedStorage
        FROM DonHang DH
        JOIN ChiTietDonHang CT ON DH.MaDH = CT.MaDH
        JOIN SanPham SP ON CT.MaSP = SP.MaSP
        WHERE DH.MaDH = @id
      `);
    res.json(result.recordset);
  } catch (error) {
    console.error('Lỗi lấy chi tiết đơn hàng:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// POST: Tạo đơn hàng mới
router.post('/', async (req, res) => {
  try {
    const { userId, items, paymentMethod, shippingAddress } = req.body;
    console.log('📦 Creating order:', { 
      userId, 
      itemsCount: items?.length, 
      paymentMethod, 
      shippingAddress,
      items: items?.map(i => ({ productId: i.productId, quantity: i.quantity, price: i.price }))
    });
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }
    
    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Order must have at least one item' });
    }
    
    const pool = await getConnection();
    
    // Kiểm tra số lượng tồn kho trước khi tạo đơn
    console.log('Checking stock availability...');
    for (const item of items) {
      const productId = parseInt(item.productId || item.id, 10);
      if (isNaN(productId)) {
        return res.status(400).json({ error: `Invalid product ID: ${item.productId || item.id}` });
      }
      
      const stockCheck = await pool.request()
        .input('MaSP', sql.Int, productId)
        .query('SELECT TenSP, SoLuongTon FROM SanPham WHERE MaSP = @MaSP');
      
      if (stockCheck.recordset.length === 0) {
        return res.status(404).json({ error: `Sản phẩm ID ${productId} không tồn tại` });
      }
      
      const product = stockCheck.recordset[0];
      if (product.SoLuongTon < item.quantity) {
        return res.status(400).json({ 
          error: `Sản phẩm "${product.TenSP}" không đủ số lượng trong kho`,
          product: product.TenSP,
          available: product.SoLuongTon,
          requested: item.quantity
        });
      }
    }
    console.log('✅ All products have sufficient stock');
    
    // Lấy địa chỉ mặc định của user (không tạo mới)
    let addressId = null;
    
    console.log('Looking up default address for user:', userId);
    const defaultAddress = await pool.request()
      .input('MaND', sql.Int, userId)
      .input('LoaiDiaChi', sql.NVarChar(50), 'Địa chỉ nhà')
      .query(`SELECT TOP 1 MaDiaChi FROM DiaChi WHERE MaND = @MaND AND LoaiDiaChi = @LoaiDiaChi ORDER BY MaDiaChi DESC`);
    
    if (defaultAddress.recordset.length > 0) {
      addressId = defaultAddress.recordset[0].MaDiaChi;
      console.log('Using existing address:', addressId);
    } else {
      console.log('⚠️ No default address found for user - order will have no linked address');
      // addressId remains null - đơn hàng sẽ không có địa chỉ liên kết
    }
    
    // Tạo đơn hàng
    const orderResult = await pool.request()
      .input('MaND', sql.Int, userId)
      .input('TrangThai', sql.NVarChar(50), 'Chờ')  // Changed from 'Chờ xác nhận' to 'Chờ'
      .input('PhuongThucThanhToan', sql.NVarChar(100), paymentMethod)
      .input('MaDiaChi', sql.Int, addressId)
      .query(`
        INSERT INTO DonHang (MaND, NgayDat, TrangThai, PhuongThucThanhToan, MaDiaChi)
        OUTPUT INSERTED.MaDH
        VALUES (@MaND, GETDATE(), @TrangThai, @PhuongThucThanhToan, @MaDiaChi)
      `);
    
    const orderId = orderResult.recordset[0].MaDH;
    
    // Thêm chi tiết đơn hàng
    for (const item of items) {
      const thanhTien = item.quantity * item.price;
      const productId = parseInt(item.productId || item.id, 10);
      
      if (isNaN(productId)) {
        console.error('❌ Invalid productId:', item.productId || item.id);
        throw new Error(`Invalid product ID: ${item.productId || item.id}`);
      }
      
      console.log('Adding item to order:', { orderId, productId, quantity: item.quantity, price: item.price, color: item.selectedColor, storage: item.selectedStorage });
      
      // Insert ChiTietDonHang với MauSac và DungLuong
      await pool.request()
        .input('MaDH', sql.Int, orderId)
        .input('MaSP', sql.Int, productId)
        .input('SoLuong', sql.Int, item.quantity)
        .input('DonGia', sql.Decimal(18, 2), item.price)
        .input('MauSac', sql.NVarChar(50), item.selectedColor || null)
        .input('DungLuong', sql.NVarChar(50), item.selectedStorage || null)
        .query(`
          INSERT INTO ChiTietDonHang (MaDH, MaSP, SoLuong, DonGia, MauSac, DungLuong)
          VALUES (@MaDH, @MaSP, @SoLuong, @DonGia, @MauSac, @DungLuong)
        `);
      
      // Trừ tồn kho
      const updateResult = await pool.request()
        .input('MaSP', sql.Int, productId)
        .input('SoLuong', sql.Int, item.quantity)
        .query(`
          UPDATE SanPham 
          SET SoLuongTon = SoLuongTon - @SoLuong 
          WHERE MaSP = @MaSP
        `);
      
      console.log(`✅ Updated stock for product ${productId}: ${updateResult.rowsAffected[0]} rows affected`);
    }
    
    res.status(201).json({ 
      success: true,
      message: 'Tạo đơn hàng thành công!', 
      orderId,
      orderNumber: `ORD-${orderId.toString().padStart(6, '0')}`
    });
  } catch (error) {
    console.error('❌ Lỗi tạo đơn hàng:', error);
    console.error('Stack trace:', error.stack);
    res.status(500).json({ 
      error: 'Lỗi server khi tạo đơn hàng', 
      details: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// PUT: Cập nhật trạng thái đơn hàng
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const pool = await getConnection();
    
    if (!status) {
      return res.status(400).json({ error: 'Trạng thái là bắt buộc' });
    }
    
    // Cập nhật trạng thái đơn hàng
    await pool.request()
      .input('MaDH', sql.Int, req.params.id)
      .input('TrangThai', sql.NVarChar(50), status)
      .query('UPDATE DonHang SET TrangThai = @TrangThai WHERE MaDH = @MaDH');
    
    res.json({ message: 'Cập nhật trạng thái thành công!' });
  } catch (error) {
    console.error('Lỗi cập nhật đơn hàng:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// DELETE: Xóa đơn hàng
router.delete('/:id', async (req, res) => {
  try {
    const orderId = parseInt(req.params.id, 10);
    const pool = await getConnection();
    
    console.log('Deleting order:', orderId);
    
    // Lấy chi tiết đơn hàng trước khi xóa để hoàn trả tồn kho
    const orderDetails = await pool.request()
      .input('MaDH', sql.Int, orderId)
      .query('SELECT MaSP, SoLuong FROM ChiTietDonHang WHERE MaDH = @MaDH');
    
    console.log('Found order details:', orderDetails.recordset.length, 'items');
    
    // Hoàn trả số lượng tồn kho cho từng sản phẩm
    for (const detail of orderDetails.recordset) {
      await pool.request()
        .input('MaSP', sql.Int, detail.MaSP)
        .input('SoLuong', sql.Int, detail.SoLuong)
        .query(`
          UPDATE SanPham 
          SET SoLuongTon = SoLuongTon + @SoLuong 
          WHERE MaSP = @MaSP
        `);
      console.log(`Restored ${detail.SoLuong} units for product ${detail.MaSP}`);
    }
    
    // Xóa đánh giá liên quan đến đơn hàng này (nếu có)
    const deleteReviews = await pool.request()
      .input('MaDH', sql.Int, orderId)
      .query('DELETE FROM DanhGia WHERE MaDH = @MaDH');
    console.log('Deleted reviews:', deleteReviews.rowsAffected[0] || 0);
    
    // Xóa chi tiết đơn hàng (foreign key constraint)
    await pool.request()
      .input('MaDH', sql.Int, orderId)
      .query('DELETE FROM ChiTietDonHang WHERE MaDH = @MaDH');
    
    console.log('Deleted order details');
    
    // Xóa đơn hàng
    const result = await pool.request()
      .input('MaDH', sql.Int, orderId)
      .query('DELETE FROM DonHang WHERE MaDH = @MaDH');
    
    console.log('Deleted order, rows affected:', result.rowsAffected);
    
    res.json({ 
      success: true,
      message: 'Xóa đơn hàng thành công và đã hoàn trả tồn kho!' 
    });
  } catch (error) {
    console.error('Lỗi xóa đơn hàng:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

// GET: Kiểm tra user đã mua sản phẩm chưa (có đơn hoàn tất chứa sản phẩm)
router.get('/user/:userId/product/:productId/purchased', async (req, res) => {
  try {
    const pool = await getConnection();
    const userIdInt = parseInt(req.params.userId, 10);
    const productIdInt = parseInt(req.params.productId, 10);

    const result = await pool.request()
      .input('MaND', sql.Int, userIdInt)
      .input('MaSP', sql.Int, productIdInt)
      .query(`
        SELECT COUNT(*) as count
        FROM ChiTietDonHang CTDH
        INNER JOIN DonHang DH ON CTDH.MaDH = DH.MaDH
        WHERE DH.MaND = @MaND 
          AND CTDH.MaSP = @MaSP 
          AND DH.TrangThai = N'Hoàn tất'
      `);

    const hasPurchased = (result.recordset[0]?.count || 0) > 0;
    res.json({ hasPurchased });
  } catch (error) {
    console.error('Lỗi kiểm tra mua hàng:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

module.exports = router;
