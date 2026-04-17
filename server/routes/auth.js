const express = require('express');
const router = express.Router();
const { getConnection, sql } = require('../config/database');

// POST: Đăng nhập
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Vui lòng nhập email và mật khẩu' });
    }

    const pool = await getConnection();
    
    // Tìm user trong database
    const result = await pool.request()
      .input('Email', sql.VarChar(100), email)
      .input('MatKhau', sql.NVarChar(100), password)
      .query(`
        SELECT 
          ND.MaND as id,
          ND.HoTen as name,
          ND.Email as email,
          ND.SoDienThoai as phone,
          ND.NgayDangKy as createdAt,
          VT.TenVaiTro as role
        FROM NguoiDung ND
        INNER JOIN VaiTro VT ON ND.MaVaiTro = VT.MaVaiTro
        WHERE ND.Email = @Email AND ND.MatKhau = @MatKhau
      `);
    
    if (result.recordset.length === 0) {
      return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng' });
    }
    
    const user = result.recordset[0];
    
    // Chuyển đổi role từ tiếng Việt sang tiếng Anh
    const roleMapping = {
      'Khách hàng': 'customer',
      'Admin': 'admin'
    };
    
    // Lấy địa chỉ mặc định (Địa chỉ nhà) nếu có
    const addressResult = await pool.request()
      .input('MaND', sql.Int, user.id)
      .input('LoaiDiaChi', sql.NVarChar(50), 'Địa chỉ nhà')
      .query(`SELECT TOP 1 DiaChi, LoaiDiaChi, MaDiaChi FROM DiaChi WHERE MaND = @MaND AND LoaiDiaChi = @LoaiDiaChi ORDER BY MaDiaChi DESC`);

    const addressRow = addressResult.recordset[0];

    const userData = {
      id: user.id.toString(),
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: roleMapping[user.role] || 'customer',
      isActive: true,
      createdAt: user.createdAt,
      updatedAt: user.createdAt,
      address: addressRow ? addressRow.DiaChi : '',
      addressType: addressRow ? addressRow.LoaiDiaChi : 'Địa chỉ nhà'
    };
    
    res.json({
      success: true,
      user: userData,
      message: 'Đăng nhập thành công'
    });
  } catch (error) {
    console.error('Lỗi đăng nhập:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

// POST: Đăng ký (chỉ tạo tài khoản khách hàng)
router.post('/register', async (req, res) => {
  try {
    const { email, password, name, phone } = req.body;
    
    // Validate input
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Vui lòng điền đầy đủ thông tin' });
    }
    
    const pool = await getConnection();
    
    // Kiểm tra email đã tồn tại chưa
    const checkEmail = await pool.request()
      .input('Email', sql.VarChar(100), email)
      .query('SELECT MaND FROM NguoiDung WHERE Email = @Email');
    
    if (checkEmail.recordset.length > 0) {
      return res.status(400).json({ error: 'Email đã được đăng ký' });
    }
    
    // Lấy MaVaiTro của khách hàng (role = 1)
    const roleResult = await pool.request()
      .query("SELECT MaVaiTro FROM VaiTro WHERE TenVaiTro = N'Khách hàng'");
    
    const maVaiTro = roleResult.recordset.length > 0 ? roleResult.recordset[0].MaVaiTro : 1;
    
    // Thêm user mới vào database
    const insertResult = await pool.request()
      .input('HoTen', sql.NVarChar(100), name)
      .input('Email', sql.VarChar(100), email)
      .input('MatKhau', sql.NVarChar(100), password)
      .input('SoDienThoai', sql.VarChar(15), phone || null)
      .input('MaVaiTro', sql.Int, maVaiTro)
      .query(`
        INSERT INTO NguoiDung (HoTen, Email, MatKhau, SoDienThoai, NgayDangKy, MaVaiTro)
        OUTPUT INSERTED.MaND, INSERTED.HoTen, INSERTED.Email, INSERTED.SoDienThoai, INSERTED.NgayDangKy
        VALUES (@HoTen, @Email, @MatKhau, @SoDienThoai, GETDATE(), @MaVaiTro)
      `);
    
    const newUser = insertResult.recordset[0];
    
    const userData = {
      id: newUser.MaND.toString(),
      name: newUser.HoTen,
      email: newUser.Email,
      phone: newUser.SoDienThoai,
      role: 'customer',
      isActive: true,
      createdAt: newUser.NgayDangKy,
      updatedAt: newUser.NgayDangKy
    };
    
    res.status(201).json({
      success: true,
      user: userData,
      message: 'Đăng ký thành công'
    });
  } catch (error) {
    console.error('Lỗi đăng ký:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

// GET: Lấy thông tin user theo ID
router.get('/user/:id', async (req, res) => {
  try {
    const pool = await getConnection();
    
    const result = await pool.request()
      .input('MaND', sql.Int, req.params.id)
      .query(`
        SELECT 
          ND.MaND as id,
          ND.HoTen as name,
          ND.Email as email,
          ND.SoDienThoai as phone,
          ND.NgayDangKy as createdAt,
          VT.TenVaiTro as role
        FROM NguoiDung ND
        INNER JOIN VaiTro VT ON ND.MaVaiTro = VT.MaVaiTro
        WHERE ND.MaND = @MaND
      `);
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Không tìm thấy người dùng' });
    }
    
    const user = result.recordset[0];
    
    const roleMapping = {
      'Khách hàng': 'customer',
      'Admin': 'admin'
    };
    
    const userData = {
      id: user.id.toString(),
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: roleMapping[user.role] || 'customer',
      isActive: true,
      createdAt: user.createdAt,
      updatedAt: user.createdAt
    };
    
    res.json(userData);
  } catch (error) {
    console.error('Lỗi lấy thông tin user:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

module.exports = router;
