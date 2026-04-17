const express = require('express');
const router = express.Router();
const { getConnection, sql } = require('../config/database');

// GET: Lấy tất cả danh mục
router.get('/', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`
      SELECT 
        MaDM as id,
        TenDM as name,
        MoTaDM as description
      FROM DanhMucSP
      ORDER BY TenDM
    `);
    res.json(result.recordset);
  } catch (error) {
    console.error('Lỗi lấy danh mục:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// GET: Lấy danh mục theo ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = await getConnection();
    const result = await pool.request()
      .input('MaDM', sql.NVarChar, id)
      .query(`
        SELECT 
          MaDM as id,
          TenDM as name,
          MoTaDM as description
        FROM DanhMucSP
        WHERE MaDM = @MaDM
      `);
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Không tìm thấy danh mục' });
    }
    
    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Lỗi lấy danh mục:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// POST: Tạo danh mục mới
router.post('/', async (req, res) => {
  try {
    const { name, description } = req.body;
    
    // Tạo mã danh mục tự động
    const pool = await getConnection();
    const countResult = await pool.request().query('SELECT COUNT(*) as total FROM DanhMucSP');
    const newId = `DM${(countResult.recordset[0].total + 1).toString().padStart(3, '0')}`;
    
    await pool.request()
      .input('MaDM', sql.NVarChar, newId)
      .input('TenDM', sql.NVarChar, name)
      .input('MoTaDM', sql.NVarChar, description || null)
      .query(`
        INSERT INTO DanhMucSP (MaDM, TenDM, MoTaDM)
        VALUES (@MaDM, @TenDM, @MoTaDM)
      `);
    
    res.status(201).json({ 
      message: 'Tạo danh mục thành công',
      id: newId 
    });
  } catch (error) {
    console.error('Lỗi tạo danh mục:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// PUT: Cập nhật danh mục
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    
    const pool = await getConnection();
    await pool.request()
      .input('MaDM', sql.NVarChar, id)
      .input('TenDM', sql.NVarChar, name)
      .input('MoTaDM', sql.NVarChar, description || null)
      .query(`
        UPDATE DanhMucSP
        SET TenDM = @TenDM,
            MoTaDM = @MoTaDM
        WHERE MaDM = @MaDM
      `);
    
    res.json({ message: 'Cập nhật danh mục thành công' });
  } catch (error) {
    console.error('Lỗi cập nhật danh mục:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// DELETE: Xóa danh mục
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = await getConnection();
    
    await pool.request()
      .input('MaDM', sql.NVarChar, id)
      .query('DELETE FROM DanhMucSP WHERE MaDM = @MaDM');
    
    res.json({ message: 'Xóa danh mục thành công' });
  } catch (error) {
    console.error('Lỗi xóa danh mục:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

module.exports = router;
