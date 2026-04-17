const sql = require('mssql');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

// Config cho SQL Server Authentication
const config = {
  server: 'localhost\\SQLEXPRESS09',
  database: 'QLBanHang_3NF',
  user: 'sa',
  password: '123456',
  options: {
    encrypt: true,
    trustServerCertificate: true,
    enableArithAbort: true,
    instanceName: 'SQLEXPRESS09'
  }
};

let pool = null;

async function getConnection() {
  try {
    if (pool) {
      return pool;
    }
    pool = await sql.connect(config);
    console.log('✅ Kết nối SQL Server thành công!');
    return pool;
  } catch (error) {
    console.error('❌ Lỗi kết nối SQL Server:', error);
    throw error;
  }
}

module.exports = { getConnection, sql };
