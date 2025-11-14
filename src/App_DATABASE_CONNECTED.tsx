import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { Navbar } from './components/Navbar';
import { AttendanceForm } from './components/AttendanceForm';
import { AttendanceDashboard } from './components/AttendanceDashboard';
import { AttendanceTable } from './components/AttendanceTable';
import { AttendanceChart } from './components/AttendanceChart';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { EmployeeManagement } from './components/EmployeeManagement';
import { attendanceAPI, employeesAPI } from './services/api';
import { toast } from 'sonner';

export interface Worker {
  id: number;
  employee_id: string;
  name: string;
  shift: 'Morning' | 'Afternoon' | 'Night';
  email?: string;
  phone?: string;
  status?: string;
}

export interface AttendanceRecord {
  id: number;
  employee_name: string;
  employee_id: string;
  date: string;
  shift: 'Morning' | 'Afternoon' | 'Night';
  status: 'Present' | 'Absent' | 'Late' | 'Half Day';
  check_in?: string;
  check_out?: string;
  hours_worked?: number;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('landing');
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      setCurrentPage('dashboard');
    }
  }, []);

  // Fetch data when logged in
  useEffect(() => {
    if (isLoggedIn) {
      fetchEmployees();
      fetchAttendanceRecords();
    }
  }, [isLoggedIn]);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await employeesAPI.getAll();
      if (response.success) {
        setWorkers(response.data);
      } else {
        throw new Error(response.message || 'Failed to fetch employees');
      }
    } catch (err: any) {
      console.error('Error fetching employees:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Failed to fetch employees';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const fetchAttendanceRecords = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await attendanceAPI.getAll();
      if (response.success) {
        setAttendanceRecords(response.data);
      } else {
        throw new Error(response.message || 'Failed to fetch attendance records');
      }
    } catch (err: any) {
      console.error('Error fetching attendance:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Failed to fetch attendance records';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setCurrentPage('landing');
    setWorkers([]);
    setAttendanceRecords([]);
  };

  const handleAddAttendance = async (record: Omit<AttendanceRecord, 'id'>) => {
    try {
      setLoading(true);
      const response = await attendanceAPI.create({
        employee_name: record.employee_name,
        employee_id: record.employee_id,
        shift: record.shift,
        date: record.date,
        status: record.status,
        hours_worked: record.hours_worked,
        notes: record.notes,
      });
      
      if (response.success) {
        toast.success('Attendance recorded successfully');
        // Refresh attendance records
        await fetchAttendanceRecords();
      } else {
        throw new Error(response.message || 'Failed to create attendance record');
      }
    } catch (err: any) {
      console.error('Error creating attendance:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Failed to create attendance record';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateAttendance = async (updatedRecord: AttendanceRecord) => {
    try {
      setLoading(true);
      const response = await attendanceAPI.update(updatedRecord.id, {
        employee_name: updatedRecord.employee_name,
        employee_id: updatedRecord.employee_id,
        shift: updatedRecord.shift,
        date: updatedRecord.date,
        status: updatedRecord.status,
        hours_worked: updatedRecord.hours_worked,
        notes: updatedRecord.notes,
      });
      
      if (response.success) {
        toast.success('Attendance updated successfully');
        // Refresh attendance records
        await fetchAttendanceRecords();
      } else {
        throw new Error(response.message || 'Failed to update attendance record');
      }
    } catch (err: any) {
      console.error('Error updating attendance:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Failed to update attendance record';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAttendance = async (id: number) => {
    try {
      setLoading(true);
      const response = await attendanceAPI.delete(id);
      
      if (response.success) {
        toast.success('Attendance record deleted successfully');
        // Refresh attendance records
        await fetchAttendanceRecords();
      } else {
        throw new Error(response.message || 'Failed to delete attendance record');
      }
    } catch (err: any) {
      console.error('Error deleting attendance:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Failed to delete attendance record';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleAddEmployee = async (employee: Omit<Worker, 'id'>) => {
    try {
      setLoading(true);
      const response = await employeesAPI.create({
        employee_id: employee.employee_id,
        name: employee.name,
        shift: employee.shift,
        email: employee.email,
        phone: employee.phone,
      });
      
      if (response.success) {
        toast.success('Employee added successfully');
        // Refresh employees
        await fetchEmployees();
      } else {
        throw new Error(response.message || 'Failed to add employee');
      }
    } catch (err: any) {
      console.error('Error adding employee:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Failed to add employee';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateEmployee = async (updatedEmployee: Worker) => {
    try {
      setLoading(true);
      const response = await employeesAPI.update(updatedEmployee.id, {
        name: updatedEmployee.name,
        shift: updatedEmployee.shift,
        email: updatedEmployee.email,
        phone: updatedEmployee.phone,
        status: updatedEmployee.status,
      });
      
      if (response.success) {
        toast.success('Employee updated successfully');
        // Refresh employees
        await fetchEmployees();
      } else {
        throw new Error(response.message || 'Failed to update employee');
      }
    } catch (err: any) {
      console.error('Error updating employee:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Failed to update employee';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEmployee = async (id: number) => {
    try {
      setLoading(true);
      const response = await employeesAPI.delete(id);
      
      if (response.success) {
        toast.success('Employee deleted successfully');
        // Refresh employees
        await fetchEmployees();
      } else {
        throw new Error(response.message || 'Failed to delete employee');
      }
    } catch (err: any) {
      console.error('Error deleting employee:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Failed to delete employee';
      toast.error(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  if (!isLoggedIn) {
    return <LandingPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Navbar 
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onLogout={handleLogout}
      />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {loading && (
          <div className="fixed top-20 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg z-50">
            Loading...
          </div>
        )}

        {currentPage === 'dashboard' && (
          <AttendanceDashboard 
            attendanceRecords={attendanceRecords}
            workers={workers}
            onRefresh={fetchAttendanceRecords}
          />
        )}

        {currentPage === 'mark-attendance' && (
          <AttendanceForm 
            workers={workers}
            onSubmit={handleAddAttendance}
          />
        )}

        {currentPage === 'records' && (
          <AttendanceTable 
            attendanceRecords={attendanceRecords}
            workers={workers}
            onUpdateRecord={handleUpdateAttendance}
            onDeleteRecord={handleDeleteAttendance}
          />
        )}

        {currentPage === 'analytics' && (
          <AttendanceChart 
            attendanceRecords={attendanceRecords}
            workers={workers}
          />
        )}

        {currentPage === 'employees' && (
          <EmployeeManagement
            workers={workers}
            onAddEmployee={handleAddEmployee}
            onUpdateEmployee={handleUpdateEmployee}
            onDeleteEmployee={handleDeleteEmployee}
          />
        )}
      </div>
    </div>
  );
}
