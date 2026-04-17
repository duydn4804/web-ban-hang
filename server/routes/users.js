const express = require('express');
const router = express.Router();
const { getConnection, sql } = require('../config/database');

// GET: Lấy tất cả người dùng
router.get('/', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`
      SELECT 
        ND.MaND as id,
        ND.HoTen as name,
        ND.Email as email,
        ND.SoDienThoai as phone,
        ND.NgayDangKy as createdAt,
        VT.TenVaiTro as role
      FROM NguoiDung ND
      JOIN VaiTro VT ON ND.MaVaiTro = VT.MaVaiTro
    `);
    res.json(result.recordset);
  } catch (error) {
    console.error('Lỗi lấy người dùng:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// POST: Đăng ký người dùng mới
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    const pool = await getConnection();
    
    const result = await pool.request()
      .input('HoTen', sql.NVarChar(100), name)
      .input('Email', sql.VarChar(100), email)
      .input('MatKhau', sql.NVarChar(256), password)
      .input('SoDienThoai', sql.VarChar(20), phone)
      .input('MaVaiTro', sql.Int, 1) // 1 = Khách hàng
      .query(`
        INSERT INTO NguoiDung (HoTen, Email, MatKhau, SoDienThoai, MaVaiTro)
        OUTPUT INSERTED.MaND
        VALUES (@HoTen, @Email, @MatKhau, @SoDienThoai, @MaVaiTro)
      `);
    
    res.status(201).json({ 
      message: 'Đăng ký thành công!', 
      userId: result.recordset[0].MaND 
    });
  } catch (error) {
    console.error('Lỗi đăng ký:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// POST: Đăng nhập
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const pool = await getConnection();
    
    const result = await pool.request()
      .input('Email', sql.VarChar(100), email)
      .input('MatKhau', sql.NVarChar(256), password)
      .query(`
        SELECT 
          ND.MaND as id,
          ND.HoTen as name,
          ND.Email as email,
          VT.TenVaiTro as role
        FROM NguoiDung ND
        JOIN VaiTro VT ON ND.MaVaiTro = VT.MaVaiTro
        WHERE ND.Email = @Email AND ND.MatKhau = @MatKhau
      `);
    
    if (result.recordset.length === 0) {
      return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng' });
    }
    
    res.json({ message: 'Đăng nhập thành công!', user: result.recordset[0] });
  } catch (error) {
    console.error('Lỗi đăng nhập:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// GET: Lấy địa chỉ của user
router.get('/:id/address', async (req, res) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const pool = await getConnection();

    const result = await pool.request()
      .input('MaND', sql.Int, userId)
      .query(`SELECT TOP 1 DiaChi, LoaiDiaChi, MaDiaChi FROM DiaChi WHERE MaND = @MaND ORDER BY MaDiaChi DESC`);
    
    if (result.recordset.length === 0) {
      return res.json({ address: '', addressType: 'Địa chỉ nhà', exists: false });
    }
    
    const addr = result.recordset[0];
    res.json({ address: addr.DiaChi, addressType: addr.LoaiDiaChi, MaDiaChi: addr.MaDiaChi, exists: true });
  } catch (error) {
    console.error('Lỗi lấy địa chỉ:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

// PUT: Cập nhật/thiết lập địa chỉ cho user (mặc định: Địa chỉ nhà)
router.put('/:id/address', async (req, res) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const { address, addressType } = req.body;
    if (!address || !address.trim()) {
      return res.status(400).json({ error: 'Vui lòng cung cấp địa chỉ' });
    }
    const type = addressType && addressType.trim() ? addressType : 'Địa chỉ nhà';

    const pool = await getConnection();

    // Kiểm tra user tồn tại
    const userCheck = await pool.request()
      .input('MaND', sql.Int, userId)
      .query('SELECT MaND FROM NguoiDung WHERE MaND = @MaND');
    if (userCheck.recordset.length === 0) {
      return res.status(404).json({ error: 'Không tìm thấy người dùng' });
    }

    // Kiểm tra đã có địa chỉ cùng loại cho user chưa
    const existing = await pool.request()
      .input('MaND', sql.Int, userId)
      .input('LoaiDiaChi', sql.NVarChar(50), type)
      .query('SELECT MaDiaChi FROM DiaChi WHERE MaND = @MaND AND LoaiDiaChi = @LoaiDiaChi');

    if (existing.recordset.length > 0) {
      // Cập nhật
      const updateResult = await pool.request()
        .input('MaDiaChi', sql.Int, existing.recordset[0].MaDiaChi)
        .input('DiaChi', sql.NVarChar(255), address)
        .query('UPDATE DiaChi SET DiaChi = @DiaChi WHERE MaDiaChi = @MaDiaChi');
      return res.json({ success: true, action: 'updated', MaDiaChi: existing.recordset[0].MaDiaChi, address, addressType: type });
    } else {
      // Thêm mới
      const insertResult = await pool.request()
        .input('MaND', sql.Int, userId)
        .input('DiaChi', sql.NVarChar(255), address)
        .input('LoaiDiaChi', sql.NVarChar(50), type)
        .query(`
          INSERT INTO DiaChi (MaND, DiaChi, LoaiDiaChi)
          OUTPUT INSERTED.MaDiaChi
          VALUES (@MaND, @DiaChi, @LoaiDiaChi)
        `);
      return res.json({ success: true, action: 'inserted', MaDiaChi: insertResult.recordset[0].MaDiaChi, address, addressType: type });
    }
  } catch (error) {
    console.error('Lỗi cập nhật địa chỉ:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

module.exports = router;
