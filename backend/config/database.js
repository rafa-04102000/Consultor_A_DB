import dotenv from 'dotenv';
import mysql2 from 'mysql2/promise';
dotenv.config();

const pool = mysql2.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    // Es buena práctica agregar estos límites
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});
export default pool;

