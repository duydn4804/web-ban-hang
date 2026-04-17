const express = require('express');
const router = express.Router();
const { getConnection, sql } = require('../config/database');

// GET: Lấy tất cả nhà cung cấp
router.get('/', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`
      SELECT 
        MaNCC as id,
        TenNCC as name,
        DiaChi as address,
        DienThoai as phone,
        Email as email
      FROM NCC
      ORDER BY TenNCC
    `);
    res.json(result.recordset);
  } catch (error) {
    console.error('Lỗi lấy nhà cung cấp:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// GET: Lấy nhà cung cấp theo ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = await getConnection();
    const result = await pool.request()
      .input('MaNCC', sql.NVarChar, id)
      .query(`
        SELECT 
          MaNCC as id,
          TenNCC as name,
          DiaChi as address,
          DienThoai as phone,
          Email as email
        FROM NCC
        WHERE MaNCC = @MaNCC
      `);
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Không tìm thấy nhà cung cấp' });
    }
    
    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Lỗi lấy nhà cung cấp:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// POST: Tạo nhà cung cấp mới
router.post('/', async (req, res) => {
  try {
    const { name, address, phone, email } = req.body;
    
    // Tạo mã nhà cung cấp tự động
    const pool = await getConnection();
    const countResult = await pool.request().query('SELECT COUNT(*) as total FROM NCC');
    const newId = `NCC${(countResult.recordset[0].total + 1).toString().padStart(3, '0')}`;
    
    await pool.request()
      .input('MaNCC', sql.NVarChar, newId)
      .input('TenNCC', sql.NVarChar, name)
      .input('DiaChi', sql.NVarChar, address || null)
      .input('DienThoai', sql.NVarChar, phone || null)
      .input('Email', sql.NVarChar, email || null)
      .query(`
        INSERT INTO NCC (MaNCC, TenNCC, DiaChi, DienThoai, Email)
        VALUES (@MaNCC, @TenNCC, @DiaChi, @DienThoai, @Email)
      `);
    
    res.status(201).json({ 
      message: 'Tạo nhà cung cấp thành công',
      id: newId 
    });
  } catch (error) {
    console.error('Lỗi tạo nhà cung cấp:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// PUT: Cập nhật nhà cung cấp
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, address, phone, email } = req.body;
    
    const pool = await getConnection();
    await pool.request()
      .input('MaNCC', sql.NVarChar, id)
      .input('TenNCC', sql.NVarChar, name)
      .input('DiaChi', sql.NVarChar, address || null)
      .input('DienThoai', sql.NVarChar, phone || null)
      .input('Email', sql.NVarChar, email || null)
      .query(`
        UPDATE NCC
        SET TenNCC = @TenNCC,
            DiaChi = @DiaChi,
            DienThoai = @DienThoai,
            Email = @Email
        WHERE MaNCC = @MaNCC
      `);
    
    res.json({ message: 'Cập nhật nhà cung cấp thành công' });
  } catch (error) {
    console.error('Lỗi cập nhật nhà cung cấp:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// DELETE: Xóa nhà cung cấp
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = await getConnection();
    
    await pool.request()
      .input('MaNCC', sql.NVarChar, id)
      .query('DELETE FROM NCC WHERE MaNCC = @MaNCC');
    
    res.json({ message: 'Xóa nhà cung cấp thành công' });
  } catch (error) {
    console.error('Lỗi xóa nhà cung cấp:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

module.exports = router;
