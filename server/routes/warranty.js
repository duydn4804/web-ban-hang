const express = require('express');
const router = express.Router();
const { getConnection, sql } = require('../config/database');

// GET: Lấy thông tin bảo hành của sản phẩm
router.get('/product/:productId', async (req, res) => {
  try {
    const productId = parseInt(req.params.productId, 10);
    const pool = await getConnection();
    
    const result = await pool.request()
      .input('MaSP', sql.Int, productId)
      .query(`
        SELECT 
          BH.MaBH as id,
          BH.MaSP as productId,
          BH.ThoiGianBaoHanh as duration,
          BH.MoTaBH as description,
          SP.TenSP as productName
        FROM BaoHanh BH
        INNER JOIN SanPham SP ON BH.MaSP = SP.MaSP
        WHERE BH.MaSP = @MaSP
      `);
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ 
        error: 'Không tìm thấy thông tin bảo hành',
        hasWarranty: false
      });
    }
    
    res.json({
      hasWarranty: true,
      warranty: result.recordset[0]
    });
  } catch (error) {
    console.error('Lỗi lấy thông tin bảo hành:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// GET: Lấy tất cả thông tin bảo hành
router.get('/', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`
      SELECT 
        BH.MaBH as id,
        BH.MaSP as productId,
        BH.ThoiGianBaoHanh as duration,
        BH.MoTaBH as description,
        SP.TenSP as productName,
        SP.GiaBan as productPrice,
        SP.HinhAnh as productImage
      FROM BaoHanh BH
      INNER JOIN SanPham SP ON BH.MaSP = SP.MaSP
      ORDER BY BH.MaBH
    `);
    
    res.json(result.recordset);
  } catch (error) {
    console.error('Lỗi lấy danh sách bảo hành:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// POST: Thêm thông tin bảo hành cho sản phẩm
router.post('/', async (req, res) => {
  try {
    const { productId, duration, description } = req.body;
    
    if (!productId || !duration) {
      return res.status(400).json({ error: 'Thiếu thông tin bắt buộc' });
    }
    
    const pool = await getConnection();
    
    // Kiểm tra sản phẩm tồn tại
    const productCheck = await pool.request()
      .input('MaSP', sql.Int, productId)
      .query('SELECT MaSP FROM SanPham WHERE MaSP = @MaSP');
    
    if (productCheck.recordset.length === 0) {
      return res.status(404).json({ error: 'Không tìm thấy sản phẩm' });
    }
    
    // Kiểm tra đã có bảo hành chưa
    const existingWarranty = await pool.request()
      .input('MaSP', sql.Int, productId)
      .query('SELECT MaBH FROM BaoHanh WHERE MaSP = @MaSP');
    
    if (existingWarranty.recordset.length > 0) {
      return res.status(400).json({ error: 'Sản phẩm đã có thông tin bảo hành' });
    }
    
    // Thêm bảo hành
    const result = await pool.request()
      .input('MaSP', sql.Int, productId)
      .input('ThoiGianBaoHanh', sql.Int, duration)
      .input('MoTaBH', sql.NVarChar(255), description || null)
      .query(`
        INSERT INTO BaoHanh (MaSP, ThoiGianBaoHanh, MoTaBH)
        OUTPUT INSERTED.MaBH
        VALUES (@MaSP, @ThoiGianBaoHanh, @MoTaBH)
      `);
    
    res.status(201).json({
      success: true,
      message: 'Thêm thông tin bảo hành thành công',
      warrantyId: result.recordset[0].MaBH
    });
  } catch (error) {
    console.error('Lỗi thêm bảo hành:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// PUT: Cập nhật thông tin bảo hành
router.put('/:id', async (req, res) => {
  try {
    const warrantyId = parseInt(req.params.id, 10);
    const { duration, description } = req.body;
    
    const pool = await getConnection();
    
    // Kiểm tra bảo hành tồn tại
    const warrantyCheck = await pool.request()
      .input('MaBH', sql.Int, warrantyId)
      .query('SELECT MaBH FROM BaoHanh WHERE MaBH = @MaBH');
    
    if (warrantyCheck.recordset.length === 0) {
      return res.status(404).json({ error: 'Không tìm thấy thông tin bảo hành' });
    }
    
    // Cập nhật
    await pool.request()
      .input('MaBH', sql.Int, warrantyId)
      .input('ThoiGianBaoHanh', sql.Int, duration)
      .input('MoTaBH', sql.NVarChar(255), description || null)
      .query(`
        UPDATE BaoHanh
        SET ThoiGianBaoHanh = @ThoiGianBaoHanh,
            MoTaBH = @MoTaBH
        WHERE MaBH = @MaBH
      `);
    
    res.json({
      success: true,
      message: 'Cập nhật thông tin bảo hành thành công'
    });
  } catch (error) {
    console.error('Lỗi cập nhật bảo hành:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// DELETE: Xóa thông tin bảo hành
router.delete('/:id', async (req, res) => {
  try {
    const warrantyId = parseInt(req.params.id, 10);
    const pool = await getConnection();
    
    const result = await pool.request()
      .input('MaBH', sql.Int, warrantyId)
      .query('DELETE FROM BaoHanh WHERE MaBH = @MaBH');
    
    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ error: 'Không tìm thấy thông tin bảo hành' });
    }
    
    res.json({
      success: true,
      message: 'Xóa thông tin bảo hành thành công'
    });
  } catch (error) {
    console.error('Lỗi xóa bảo hành:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

module.exports = router;
