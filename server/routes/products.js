const express = require('express');
const router = express.Router();
const { getConnection, sql } = require('../config/database');
const fs = require('fs');
const path = require('path');

// GET: Lấy tất cả sản phẩm
router.get('/', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`
      SELECT 
        SP.MaSP as id,
        SP.TenSP as name,
        SP.MoTa as description,
        SP.GiaBan as price,
        SP.GiaNhap as costPrice,
        SP.SoLuongTon as stock,
        SP.TrangThai as status,
        SP.HinhAnh as image,
        DM.TenDM as category,
        DM.MaDM as categoryId,
        NCC.TenNCC as supplier,
        NCC.MaNCC as supplierId
      FROM SanPham SP
      LEFT JOIN DanhMucSP DM ON SP.MaDM = DM.MaDM
      LEFT JOIN NCC ON SP.MaNCC = NCC.MaNCC
    `);
    res.json(result.recordset);
  } catch (error) {
    console.error('Lỗi lấy sản phẩm:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// GET: Lấy sản phẩm theo ID
router.get('/:id', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request()
      .input('id', sql.Int, req.params.id)
      .query(`
        SELECT 
          SP.MaSP as id,
          SP.TenSP as name,
          SP.MoTa as description,
          SP.GiaBan as price,
          SP.GiaNhap as costPrice,
          SP.SoLuongTon as stock,
          SP.TrangThai as status,
          DM.TenDM as category,
          DM.MaDM as categoryId,
          NCC.TenNCC as supplier,
          NCC.MaNCC as supplierId
        FROM SanPham SP
        LEFT JOIN DanhMucSP DM ON SP.MaDM = DM.MaDM
        LEFT JOIN NCC ON SP.MaNCC = NCC.MaNCC
        WHERE SP.MaSP = @id
      `);
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Không tìm thấy sản phẩm' });
    }
    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Lỗi lấy sản phẩm:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// POST: Thêm sản phẩm mới
router.post('/', async (req, res) => {
  try {
    const { name, description, costPrice, price, stock, status, categoryId, supplierId, image, images } = req.body;
    const pool = await getConnection();
    
    // Xử lý upload nhiều ảnh từ base64
    let imagePaths = [];
    const imageArray = images || (image ? [image] : []);
    
    for (const img of imageArray) {
      if (img && img.startsWith('data:image/')) {
        try {
          // Tạo thư mục nếu chưa có
          const uploadDir = path.join(__dirname, '../../public/assets/products');
          if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
          }
          
          // Lấy extension từ base64
          const matches = img.match(/^data:image\/([a-zA-Z]*);base64,/);
          const ext = matches ? matches[1] : 'jpg';
          
          // Tạo tên file unique
          const fileName = `product-${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${ext}`;
          const filePath = path.join(uploadDir, fileName);
          
          // Decode base64 và lưu file
          const base64Data = img.replace(/^data:image\/[a-z]+;base64,/, '');
          fs.writeFileSync(filePath, base64Data, 'base64');
          
          // Lưu đường dẫn tương đối
          const imagePath = `/assets/products/${fileName}`;
          imagePaths.push(imagePath);
          console.log('✅ Đã lưu ảnh:', imagePath);
        } catch (uploadError) {
          console.error('❌ Lỗi upload ảnh:', uploadError);
        }
      }
    }
    
    // Nối các đường dẫn ảnh bằng dấu chấm phẩy
    const imagePathString = imagePaths.length > 0 ? imagePaths.join(';') : null;
    
    // INSERT CÓ HinhAnh
    const result = await pool.request()
      .input('TenSP', sql.NVarChar(200), name)
      .input('MoTa', sql.NVarChar(sql.MAX), description)
      .input('GiaNhap', sql.Decimal(18, 2), costPrice)
      .input('GiaBan', sql.Decimal(18, 2), price)
      .input('SoLuongTon', sql.Int, stock)
      .input('TrangThai', sql.NVarChar(50), status || 'Còn hàng')
      .input('MaDM', sql.Int, categoryId)
      .input('MaNCC', sql.Int, supplierId)
      .input('HinhAnh', sql.NVarChar(500), imagePathString)
      .query(`
        INSERT INTO SanPham (TenSP, MoTa, GiaNhap, GiaBan, SoLuongTon, TrangThai, MaDM, MaNCC, HinhAnh)
        OUTPUT INSERTED.MaSP
        VALUES (@TenSP, @MoTa, @GiaNhap, @GiaBan, @SoLuongTon, @TrangThai, @MaDM, @MaNCC, @HinhAnh)
      `);
    
    res.status(201).json({ 
      message: 'Thêm sản phẩm thành công!', 
      id: result.recordset[0].MaSP,
      imagePaths: imagePaths,
      imageCount: imagePaths.length
    });
  } catch (error) {
    console.error('Lỗi thêm sản phẩm:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

// PUT: Cập nhật sản phẩm
router.put('/:id', async (req, res) => {
  try {
    const { name, description, costPrice, price, stock, status, categoryId, supplierId, image, images } = req.body;
    const pool = await getConnection();
    
    // Xử lý upload nhiều ảnh mới (nếu có)
    let imagePaths = [];
    const imageArray = images || (image ? [image] : []);
    
    for (const img of imageArray) {
      if (img && img.startsWith('data:image/')) {
        try {
          const uploadDir = path.join(__dirname, '../../public/assets/products');
          if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
          }
          
          const matches = img.match(/^data:image\/([a-zA-Z]*);base64,/);
          const ext = matches ? matches[1] : 'jpg';
          const fileName = `product-${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${ext}`;
          const filePath = path.join(uploadDir, fileName);
          
          const base64Data = img.replace(/^data:image\/[a-z]+;base64,/, '');
          fs.writeFileSync(filePath, base64Data, 'base64');
          
          const imagePath = `/assets/products/${fileName}`;
          imagePaths.push(imagePath);
          console.log('✅ Đã lưu ảnh:', imagePath);
        } catch (uploadError) {
          console.error('❌ Lỗi upload ảnh:', uploadError);
        }
      }
    }
    
    // Nối các đường dẫn ảnh bằng dấu chấm phẩy
    const imagePathString = imagePaths.length > 0 ? imagePaths.join(';') : null;
    
    // UPDATE CÓ HinhAnh nếu có ảnh mới
    const query = imagePathString 
      ? `UPDATE SanPham
         SET TenSP = @TenSP,
             MoTa = @MoTa,
             GiaNhap = @GiaNhap,
             GiaBan = @GiaBan,
             SoLuongTon = @SoLuongTon,
             TrangThai = @TrangThai,
             MaDM = @MaDM,
             MaNCC = @MaNCC,
             HinhAnh = @HinhAnh
         WHERE MaSP = @MaSP`
      : `UPDATE SanPham
         SET TenSP = @TenSP,
             MoTa = @MoTa,
             GiaNhap = @GiaNhap,
             GiaBan = @GiaBan,
             SoLuongTon = @SoLuongTon,
             TrangThai = @TrangThai,
             MaDM = @MaDM,
             MaNCC = @MaNCC
         WHERE MaSP = @MaSP`;
    
    const request = pool.request()
      .input('MaSP', sql.Int, req.params.id)
      .input('TenSP', sql.NVarChar(200), name)
      .input('MoTa', sql.NVarChar(sql.MAX), description)
      .input('GiaNhap', sql.Decimal(18, 2), costPrice)
      .input('GiaBan', sql.Decimal(18, 2), price)
      .input('SoLuongTon', sql.Int, stock)
      .input('TrangThai', sql.NVarChar(50), status)
      .input('MaDM', sql.Int, categoryId)
      .input('MaNCC', sql.Int, supplierId);
    
    if (imagePathString) {
      request.input('HinhAnh', sql.NVarChar(500), imagePathString);
    }
    
    await request.query(query);
    
    res.json({ 
      message: 'Cập nhật sản phẩm thành công!',
      imagePaths: imagePaths,
      imageCount: imagePaths.length
    });
  } catch (error) {
    console.error('Lỗi cập nhật sản phẩm:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

// DELETE: Xóa sản phẩm
router.delete('/:id', async (req, res) => {
  try {
    const pool = await getConnection();
    await pool.request()
      .input('MaSP', sql.Int, req.params.id)
      .query('DELETE FROM SanPham WHERE MaSP = @MaSP');
    
    res.json({ message: 'Xóa sản phẩm thành công!' });
  } catch (error) {
    console.error('Lỗi xóa sản phẩm:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

module.exports = router;
