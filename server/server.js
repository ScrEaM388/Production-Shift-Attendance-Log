import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import bodyParser from 'body-parser';
import authRoutes, { setPool as setAuthPool } from './routes/auth.js';
import attendanceRoutes, { setPool as setAttendancePool } from './routes/attendance.js';
import employeesRoutes, { setPool as setEmployeesPool } from './routes/employees.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MySQL Connection Pool
let pool = null;
try {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'attendance_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });

  // Test database connection
  pool.getConnection()
    .then(connection => {
      console.log('✅ MySQL Connected Successfully!');
      connection.release();
    })
    .catch(err => {
      console.error('❌ MySQL Connection Error:', err.message);
      console.error('⚠️ Continuing without DB connection for development. Some endpoints will return 503.');
      pool = null;
    });
} catch (err) {
  console.error('❌ Error creating MySQL pool:', err.message);
  console.error('⚠️ Continuing without DB connection for development. Some endpoints will return 503.');
  pool = null;
}

// Set pool for routes (they should handle null pool gracefully)
setAuthPool(pool);
setAttendancePool(pool);
setEmployeesPool(pool);

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Employees routes (protected)
app.use('/api/employees', employeesRoutes);

// Attendance routes (protected)
app.use('/api/attendance', attendanceRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    success: false, 
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📝 API Documentation:`);
  console.log(`   - Health: GET /api/health`);
  console.log(`   - Auth: POST /api/auth/login, /register, /logout`);
  console.log(`   - Attendance: /api/attendance (CRUD operations)`);
});
