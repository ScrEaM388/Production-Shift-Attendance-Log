# Production Shift Attendance Log System

## 🎉 Complete Setup with Authentication

## 📁 Project Structure

```
Production Shift Attendance Log/
├── frontend/ (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.tsx              # Login & Register UI
│   │   │   ├── LandingPage.tsx        # Landing page
│   │   │   ├── AttendanceDashboard.tsx
│   │   │   ├── AttendanceForm.tsx
│   │   │   ├── AttendanceTable.tsx
│   │   │   └── AnalyticsDashboard.tsx
│   │   ├── services/
│   │   │   ├── api.ts                 # API client with interceptors
│   │   │   └── authService.ts         # Authentication service
│   │   ├── App.tsx                    # Main app component
│   │   ├── main.tsx                   # Entry point
│   │   └── index.css                  # Styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
│
├── server/ (Node.js + Express + MySQL)
│   ├── routes/
│   │   ├── auth.js                    # Authentication routes
│   │   └── attendance.js              # Attendance CRUD routes
│   ├── server.js                      # Main server file
│   ├── database.sql                   # Attendance table schema
│   ├── auth_setup.sql                 # Users table schema
│   ├── package.json
│   ├── .env                           # Environment variables
│   └── README.md
│
└── README.md (this file)
```

## 🚀 Getting Started

### 1. Database Setup

```bash
# Create attendance database and tables
mysql -u root < server/database.sql

# Create authentication tables
mysql -u root < server/auth_setup.sql
```

### 2. Backend Setup

```bash
cd server
npm install
npm start
```

Server will run on: **http://localhost:5001**

### 3. Frontend Setup

```bash
# From project root
npm install
npm run dev
```

Frontend will run on: **http://localhost:3001**

## 🔐 Authentication System

### Default Login Credentials:
- **Username**: `admin`
- **Password**: `admin123`

### Features:
- ✅ User Login
- ✅ User Registration
- ✅ JWT Token Authentication
- ✅ Protected Routes
- ✅ Logout Functionality
- ✅ Admin & User Roles
- ✅ Password Change
- ✅ Session Management

## 📊 Database Schema

### Users Table
```sql
- id (INT, PRIMARY KEY)
- username (VARCHAR, UNIQUE)
- email (VARCHAR, UNIQUE)
- password (VARCHAR, HASHED)
- full_name (VARCHAR)
- role (ENUM: 'admin', 'user')
- is_active (BOOLEAN)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
- last_login (TIMESTAMP)
```

### Attendance Table
```sql
- id (INT, PRIMARY KEY)
- employee_name (VARCHAR)
- employee_id (VARCHAR)
- shift (VARCHAR)
- date (DATE)
- status (ENUM: 'Present', 'Absent', 'Late', 'Half Day')
- hours_worked (DECIMAL)
- notes (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## 🔌 API Endpoints

### Authentication Endpoints (Public)
```
POST   /api/auth/login           # Login user
POST   /api/auth/register        # Register new user
POST   /api/auth/logout          # Logout (token required)
GET    /api/auth/profile         # Get user profile (token required)
POST   /api/auth/change-password # Change password (token required)
GET    /api/auth/users           # Get all users (admin only)
```

### Attendance Endpoints (Protected - Token Required)
```
GET    /api/attendance                    # Get all records
GET    /api/attendance/:id                # Get single record
GET    /api/attendance/filter/date-range  # Get records by date range
POST   /api/attendance                    # Create new record
PUT    /api/attendance/:id                # Update record
DELETE /api/attendance/:id                # Delete record
GET    /api/attendance/stats/summary      # Get statistics
```

## 💻 Usage Examples

### Login
```javascript
import { authService } from './services/authService';

const result = await authService.login('admin', 'admin123');
// Token is automatically stored in localStorage
```

### Create Attendance Record
```javascript
import { attendanceAPI } from './services/api';

await attendanceAPI.create({
  employee_name: 'John Doe',
  employee_id: 'EMP001',
  shift: 'Morning',
  date: '2025-11-13',
  status: 'Present',
  hours_worked: 8,
  notes: 'On time'
});
```

### Get All Records
```javascript
const response = await attendanceAPI.getAll();
console.log(response.data); // Array of attendance records
```

### Logout
```javascript
await authService.logout();
// Token is removed and user is redirected to login
```

## 🔒 Security Features

1. **Password Hashing**: bcrypt with 10 rounds
2. **JWT Tokens**: 24-hour expiry
3. **Protected Routes**: Middleware authentication
4. **Role-Based Access**: Admin vs User permissions
5. **CORS Configuration**: Restricted origins
6. **Automatic Token Refresh**: Interceptors handle expired tokens

## 🎨 Frontend Features

- ✅ Modern UI with Tailwind CSS
- ✅ Responsive Design
- ✅ Form Validation
- ✅ Error Handling
- ✅ Loading States
- ✅ Toast Notifications
- ✅ Protected Routes
- ✅ Automatic Token Management

## 📝 Environment Variables

### Server (.env)
```env
PORT=5001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=attendance_db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

## 🧪 Testing the System

### 1. Test Authentication
```bash
# Login
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'

# Register new user
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "newuser", "email": "user@example.com", "password": "password123", "full_name": "New User"}'
```

### 2. Test Attendance CRUD (with token)
```bash
# Get token from login response first
TOKEN="your-jwt-token-here"

# Create record
curl -X POST http://localhost:5001/api/attendance \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"employee_name": "Test User", "employee_id": "EMP999", "shift": "Morning", "date": "2025-11-13", "status": "Present", "hours_worked": 8}'

# Get all records
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5001/api/attendance
```

## 📦 Dependencies

### Backend
- express - Web framework
- mysql2 - MySQL driver
- bcrypt - Password hashing
- jsonwebtoken - JWT authentication
- cors - Cross-origin resource sharing
- dotenv - Environment variables

### Frontend
- react - UI library
- axios - HTTP client
- vite - Build tool

## 🚀 Deployment Notes

1. Change JWT_SECRET in production
2. Use HTTPS in production
3. Set strong database passwords
4. Enable MySQL SSL connections
5. Configure proper CORS origins
6. Set up environment-specific configs

## ✅ All Features Working

- ✅ MySQL Database Connected
- ✅ Authentication System (Login/Register/Logout)
- ✅ JWT Token Management
- ✅ CRUD Operations on Attendance
- ✅ Protected API Routes
- ✅ Role-Based Access Control
- ✅ Clean File Structure
- ✅ Frontend-Backend Separation

## 🎯 Next Steps

1. Open browser to http://localhost:3001
2. Click "Login" button
3. Use credentials: admin / admin123
4. Access the dashboard
5. Perform CRUD operations on attendance
6. All changes reflect immediately in MySQL database!

---

**Built with ❤️ for Production Shift Management**
