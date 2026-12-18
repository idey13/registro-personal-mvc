
// Conexion con la base de datos MariaDB
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "127.0.0.1",
  port: 3306,
  user: "root",
  password: process.env.DB_PASSWORD,
  database: "base01",
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;
