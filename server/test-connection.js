const { getConnection } = require('./config/database');

async function testConnection() {
  try {
    console.log('🔄 Đang kết nối SQL Server...');
    const pool = await getConnection();
    
    // Test query
    const result = await pool.request().query('SELECT COUNT(*) as total FROM SanPham');
    console.log('✅ Kết nối thành công!');
    console.log(`📦 Tổng số sản phẩm trong database: ${result.recordset[0].total}`);
    
    // Lấy danh sách sản phẩm
    const products = await pool.request().query('SELECT TOP 3 TenSP, GiaBan FROM SanPham');
    console.log('\n📱 3 sản phẩm đầu tiên:');
    products.recordset.forEach((p, i) => {
      console.log(`${i + 1}. ${p.TenSP} - ${p.GiaBan.toLocaleString('vi-VN')} VNĐ`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi kết nối:', error.message);
    process.exit(1);
  }
}

testConnection();
