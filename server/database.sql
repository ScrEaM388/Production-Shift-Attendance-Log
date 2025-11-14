-- Create database
CREATE DATABASE IF NOT EXISTS attendance_db;
USE attendance_db;

-- Create attendance table
CREATE TABLE IF NOT EXISTS attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employee_name VARCHAR(255) NOT NULL,
  employee_id VARCHAR(100) NOT NULL,
  shift VARCHAR(50) NOT NULL,
  date DATE NOT NULL,
  status ENUM('Present', 'Absent', 'Late', 'Half Day') NOT NULL,
  hours_worked DECIMAL(4,2) DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_date (date),
  INDEX idx_employee (employee_id),
  INDEX idx_shift (shift)
);

-- Insert sample data
INSERT INTO attendance (employee_name, employee_id, shift, date, status, hours_worked, notes) VALUES
('John Doe', 'EMP001', 'Morning', '2025-11-13', 'Present', 8.00, 'On time'),
('Jane Smith', 'EMP002', 'Morning', '2025-11-13', 'Present', 8.00, 'On time'),
('Mike Johnson', 'EMP003', 'Evening', '2025-11-13', 'Late', 7.50, 'Arrived 30 mins late'),
('Sarah Williams', 'EMP004', 'Night', '2025-11-13', 'Present', 8.00, 'On time'),
('Robert Brown', 'EMP005', 'Morning', '2025-11-13', 'Absent', 0.00, 'Sick leave');

SELECT 'Database and table created successfully!' AS message;
