const express = require('express');
const router = express.Router();
const { getConnection, sql } = require('../config/database');

// GET: Lấy tất cả đánh giá của một sản phẩm
router.get('/product/:productId', async (req, res) => {
  try {
    const pool = await getConnection();
    const productIdInt = parseInt(req.params.productId, 10);
    
    // Lấy đánh giá và kiểm tra xem user đã mua hàng chưa
    const result = await pool.request()
      .input('MaSP', sql.Int, productIdInt)
      .query(`
        SELECT 
          DG.MaDG as id,
          DG.MaSP as productId,
          DG.MaND as userId,
          DG.SoSao as rating,
          DG.NoiDung as content,
          DG.NgayDanhGia as createdAt,
          ND.HoTen as userName,
          ND.Email as userEmail,
          CASE 
            WHEN EXISTS (
              SELECT 1 
              FROM ChiTietDonHang CTDH
              INNER JOIN DonHang DH ON CTDH.MaDH = DH.MaDH
              WHERE DH.MaND = DG.MaND 
                AND CTDH.MaSP = DG.MaSP 
                AND DH.TrangThai = N'Hoàn tất'
            ) THEN CAST(1 AS BIT)
            ELSE CAST(0 AS BIT)
          END as verified
        FROM DanhGia DG
        LEFT JOIN NguoiDung ND ON DG.MaND = ND.MaND
        WHERE DG.MaSP = @MaSP
        ORDER BY DG.NgayDanhGia DESC
      `);
    
    res.json(result.recordset);
  } catch (error) {
    console.error('Lỗi lấy đánh giá:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

// GET: Lấy thống kê đánh giá của một sản phẩm
router.get('/product/:productId/stats', async (req, res) => {
  try {
    const pool = await getConnection();
    const productIdInt = parseInt(req.params.productId, 10);
    
    const result = await pool.request()
      .input('MaSP', sql.Int, productIdInt)
      .query(`
        SELECT 
          COUNT(*) as totalReviews,
          AVG(CAST(SoSao AS FLOAT)) as averageRating,
          SUM(CASE WHEN SoSao = 5 THEN 1 ELSE 0 END) as rating5,
          SUM(CASE WHEN SoSao = 4 THEN 1 ELSE 0 END) as rating4,
          SUM(CASE WHEN SoSao = 3 THEN 1 ELSE 0 END) as rating3,
          SUM(CASE WHEN SoSao = 2 THEN 1 ELSE 0 END) as rating2,
          SUM(CASE WHEN SoSao = 1 THEN 1 ELSE 0 END) as rating1
        FROM DanhGia
        WHERE MaSP = @MaSP
      `);
    
    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Lỗi lấy thống kê đánh giá:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

// POST: Thêm đánh giá mới
// Lưu ý: MaDG là cột IDENTITY trong QLBanHang_3NF nên KHÔNG chèn thủ công

// GET: Reviews by user
router.get('/user/:userId', async (req, res) => {
  try {
    const pool = await getConnection();
    const userIdInt = parseInt(req.params.userId, 10);
    
    const result = await pool.request()
      .input('MaND', sql.Int, userIdInt)
      .query(`SELECT MaDG, MaSP, MaND, SoSao, NoiDung, NgayDanhGia FROM DanhGia WHERE MaND=@MaND ORDER BY NgayDanhGia DESC`);
    res.json(result.recordset);
  } catch (error) {
    console.error('Lỗi lấy đánh giá user:', error);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { productId, userId, rating, content, orderId } = req.body;
    const pool = await getConnection();
    
    // Convert to integers
    const userIdInt = parseInt(userId, 10);
    const productIdInt = parseInt(productId, 10);
    const orderIdInt = orderId ? parseInt(orderId, 10) : null;
    console.log('➡️  addReview payload', { productId, userId, rating, contentLength: content ? String(content).length : 0, productIdInt, userIdInt, orderIdInt });
    
    // Kiểm tra điều kiện đánh giá: đơn hàng thuộc user, đã hoàn tất, và chứa sản phẩm (nếu orderId được gửi)
    if (orderIdInt !== null && !Number.isNaN(orderIdInt)) {
      const orderCheck = await pool.request()
        .input('MaND', sql.Int, userIdInt)
        .input('MaSP', sql.Int, productIdInt)
        .input('MaDH', sql.Int, orderIdInt)
        .query(`
          SELECT COUNT(*) as count
          FROM ChiTietDonHang CTDH
          INNER JOIN DonHang DH ON CTDH.MaDH = DH.MaDH
          WHERE DH.MaDH = @MaDH
            AND DH.MaND = @MaND
            AND DH.TrangThai = N'Hoàn tất'
            AND CTDH.MaSP = @MaSP
        `);
      if ((orderCheck.recordset?.[0]?.count || 0) === 0) {
        return res.status(400).json({ error: 'Đơn hàng không hợp lệ để đánh giá' });
      }
    }

    // Kiểm tra user đã mua sản phẩm chưa (fallback, nếu không truyền orderId)
    const purchaseCheck = await pool.request()
      .input('MaND', sql.Int, userIdInt)
      .input('MaSP', sql.Int, productIdInt)
      .query(`
        SELECT COUNT(*) as count
        FROM ChiTietDonHang CTDH
        INNER JOIN DonHang DH ON CTDH.MaDH = DH.MaDH
        WHERE DH.MaND = @MaND AND CTDH.MaSP = @MaSP AND DH.TrangThai = N'Hoàn tất'
      `);
    
    const hasPurchased = purchaseCheck.recordset[0].count > 0;
    
    // Kiểm tra đã đánh giá sản phẩm này trong ĐơN HÀNG này chưa (nếu có MaDH column)
    const columnCheck2 = await pool.request().query(`SELECT COL_LENGTH('DanhGia', 'MaDH') as colExists`);
    const hasMaDHColumn2 = columnCheck2.recordset[0].colExists !== null;
    
    let existingReview;
    if (hasMaDHColumn2 && orderIdInt !== null && !Number.isNaN(orderIdInt)) {
      // Kiểm tra theo (MaDH, MaSP, MaND) - cho phép đánh giá cùng sản phẩm trong đơn hàng khác
      existingReview = await pool.request()
        .input('MaND', sql.Int, userIdInt)
        .input('MaSP', sql.Int, productIdInt)
        .input('MaDH', sql.Int, orderIdInt)
        .query('SELECT MaDG FROM DanhGia WHERE MaND = @MaND AND MaSP = @MaSP AND MaDH = @MaDH');
    } else {
      // Fallback: kiểm tra theo (MaSP, MaND) - cách cũ
      existingReview = await pool.request()
        .input('MaND', sql.Int, userIdInt)
        .input('MaSP', sql.Int, productIdInt)
        .query('SELECT MaDG FROM DanhGia WHERE MaND = @MaND AND MaSP = @MaSP');
    }
    
    if (existingReview.recordset.length > 0) {
      return res.status(400).json({ error: 'Bạn đã đánh giá sản phẩm này trong đơn hàng này rồi!' });
    }
    
    // Thêm đánh giá mới (để SQL Server tự tạo MaDG identity)
    const insertReq = pool.request()
      .input('MaSP', sql.Int, productIdInt)
      .input('MaND', sql.Int, userIdInt)
      .input('SoSao', sql.Int, rating)
      .input('NoiDung', sql.NVarChar(sql.MAX), content);
    
    // Kiểm tra xem cột MaDH có tồn tại không để tránh lỗi khi chưa migrate
    const columnCheck = await pool.request().query(`SELECT COL_LENGTH('DanhGia', 'MaDH') as colExists`);
    const hasMaDHColumn = columnCheck.recordset[0].colExists !== null;
    
    let insertQuery;
    if (hasMaDHColumn && orderIdInt !== null && !Number.isNaN(orderIdInt)) {
      insertReq.input('MaDH', sql.Int, orderIdInt);
      insertQuery = `
        INSERT INTO DanhGia (MaDH, MaSP, MaND, SoSao, NoiDung, NgayDanhGia)
        OUTPUT INSERTED.MaDG
        VALUES (@MaDH, @MaSP, @MaND, @SoSao, @NoiDung, GETDATE())
      `;
    } else {
      insertQuery = `
        INSERT INTO DanhGia (MaSP, MaND, SoSao, NoiDung, NgayDanhGia)
        OUTPUT INSERTED.MaDG
        VALUES (@MaSP, @MaND, @SoSao, @NoiDung, GETDATE())
      `;
    }
    
    const insertResult = await insertReq.query(insertQuery);
    const reviewId = insertResult.recordset?.[0]?.MaDG;
    
    // Ghi chú: Không cập nhật cột tổng hợp trên bảng SanPham vì không tồn tại trong schema.
    // Thống kê sẽ được lấy động qua endpoint /product/:productId/stats.
    
    res.status(201).json({ 
      message: 'Thêm đánh giá thành công!',
      verified: hasPurchased,
      MaDG: reviewId
    });
  } catch (error) {
    console.error('Lỗi thêm đánh giá:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

// GET: Danh sách sản phẩm đã được user đánh giá trong 1 đơn hàng
// Chỉ lấy đánh giá có MaDH khớp với đơn hàng cụ thể
router.get('/order/:orderId/user/:userId', async (req, res) => {
  try {
    const pool = await getConnection();
    const orderIdInt = parseInt(req.params.orderId, 10);
    const userIdInt = parseInt(req.params.userId, 10);

    // Kiểm tra xem cột MaDH có tồn tại không
    const columnCheck = await pool.request().query(`SELECT COL_LENGTH('DanhGia', 'MaDH') as colExists`);
    const hasMaDHColumn = columnCheck.recordset[0].colExists !== null;

    let result;
    if (hasMaDHColumn) {
      // Chỉ lấy reviews có MaDH = orderId (mỗi đơn hàng được đánh giá riêng)
      result = await pool.request()
        .input('MaDH', sql.Int, orderIdInt)
        .input('MaND', sql.Int, userIdInt)
        .query(`
          SELECT DISTINCT MaSP
          FROM DanhGia
          WHERE MaND = @MaND AND MaDH = @MaDH
        `);
    } else {
      // Fallback nếu chưa có cột MaDH: lấy tất cả reviews của user cho các SP trong đơn
      result = await pool.request()
        .input('MaND', sql.Int, userIdInt)
        .input('MaDH', sql.Int, orderIdInt)
        .query(`
          SELECT DISTINCT DG.MaSP
          FROM DanhGia DG
          INNER JOIN ChiTietDonHang CTDH ON DG.MaSP = CTDH.MaSP
          WHERE DG.MaND = @MaND AND CTDH.MaDH = @MaDH
        `);
    }
    
    res.json(result.recordset.map(r => String(r.MaSP)));
  } catch (error) {
    console.error('Lỗi lấy sản phẩm đã đánh giá theo đơn hàng:', error);
    res.status(500).json({ error: 'Lỗi server', details: error.message });
  }
});

module.exports = router;
