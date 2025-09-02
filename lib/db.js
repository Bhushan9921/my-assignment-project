// lib/db.js
import mysql from "mysql2/promise";

export async function getConnection() {
  return mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Bhushan@9921",  // 🔑 your password here
    database: "schooldb"
  });
}
