# MySQL Setup Instructions

## Step 1: Create the Database

Run the following SQL script to create the database and table:

```bash
mysql -u root -p < server/database.sql
```

Or manually execute the SQL commands:

1. Open MySQL command line or your MySQL client
2. Copy and paste the contents of `server/database.sql`
3. Execute the commands

## Step 2: Configure Environment Variables

The server is already configured with your MySQL settings:
- Host: localhost
- User: root
- Password: (empty - no password)
- Database: attendance_db

If you need to change these, edit `server/.env`

## Step 3: Start the Backend Server

```bash
cd server
npm start
```

The server will run on http://localhost:5000

For development with auto-reload:
```bash
npm run dev
```

## Step 4: Start the Frontend

In a new terminal:

```bash
npm run dev
```

The frontend will run on http://localhost:3000 (or 3001 if 3000 is busy)

## API Endpoints

- `GET /api/attendance` - Get all attendance records
- `GET /api/attendance/:id` - Get single record
- `GET /api/attendance/date-range?startDate=&endDate=` - Get records by date range
- `POST /api/attendance` - Create new record
- `PUT /api/attendance/:id` - Update record
- `DELETE /api/attendance/:id` - Delete record
- `GET /api/attendance/stats/summary` - Get statistics
- `GET /api/health` - Health check

## Using the API in Components

```typescript
import { attendanceAPI } from './services/api';

// Get all records
const records = await attendanceAPI.getAll();

// Create new record
await attendanceAPI.create({
  employee_name: 'John Doe',
  employee_id: 'EMP001',
  shift: 'Morning',
  date: '2025-11-13',
  status: 'Present',
  hours_worked: 8,
  notes: 'On time'
});

// Update record
await attendanceAPI.update(1, { ...data });

// Delete record
await attendanceAPI.delete(1);
```

## Database Schema

```sql
attendance (
  id INT PRIMARY KEY AUTO_INCREMENT,
  employee_name VARCHAR(255),
  employee_id VARCHAR(100),
  shift VARCHAR(50),
  date DATE,
  status ENUM('Present', 'Absent', 'Late', 'Half Day'),
  hours_worked DECIMAL(4,2),
  notes TEXT,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)
```
