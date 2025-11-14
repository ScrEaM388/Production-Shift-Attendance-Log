// Simple in-memory fallback database for development when MySQL is unavailable
let _nextEmployeeId = 1000;
let _nextAttendanceId = 5000;
let _nextUserId = 1;

const employees = [
  { id: 1, employee_id: 'EMP001', name: 'John Smith', shift: 'Morning', email: 'john@example.com', phone: '555-0101', status: 'Active' },
  { id: 2, employee_id: 'EMP002', name: 'Sarah Johnson', shift: 'Afternoon', email: 'sarah@example.com', phone: '555-0102', status: 'Active' },
  { id: 3, employee_id: 'EMP003', name: 'Mike Wilson', shift: 'Night', email: 'mike@example.com', phone: '555-0103', status: 'Active' }
];

const attendance = [
  { id: 1, employee_name: 'John Smith', employee_id: 'EMP001', worker_id: 1, shift: 'Morning', date: new Date().toISOString().split('T')[0], status: 'Present', check_in: '06:00', check_out: '14:00', hours_worked: 8 },
  { id: 2, employee_name: 'Sarah Johnson', employee_id: 'EMP002', worker_id: 2, shift: 'Afternoon', date: new Date().toISOString().split('T')[0], status: 'Absent', check_in: null, check_out: null, hours_worked: 0 }
];

const users = [
  { id: _nextUserId++, username: 'admin', password: 'admin', role: 'admin' }
];

export const employeesFallback = {
  getAll: async () => ({ success: true, data: employees.slice() }),
  getById: async (id) => ({ success: true, data: employees.find(e => e.id === Number(id)) || null }),
  getByEmployeeId: async (employeeId) => ({ success: true, data: employees.find(e => e.employee_id === employeeId) || null }),
  create: async ({ employee_id, name, shift, email, phone }) => {
    const exists = employees.find(e => e.employee_id === employee_id);
    if (exists) return { success: false, message: 'Employee ID already exists' };
    const newEmp = { id: _nextEmployeeId++, employee_id, name, shift, email: email || null, phone: phone || null, status: 'Active' };
    employees.push(newEmp);
    return { success: true, data: newEmp };
  },
  update: async (id, { name, shift, email, phone, status }) => {
    const idx = employees.findIndex(e => e.id === Number(id));
    if (idx === -1) return { success: false, message: 'Employee not found' };
    employees[idx] = { ...employees[idx], name, shift, email: email || null, phone: phone || null, status: status || employees[idx].status };
    return { success: true };
  },
  remove: async (id) => {
    const idx = employees.findIndex(e => e.id === Number(id));
    if (idx === -1) return { success: false, message: 'Employee not found' };
    employees[idx].status = 'Inactive';
    return { success: true };
  },
  getStats: async () => {
    const total = employees.length;
    const morning = employees.filter(e => e.shift === 'Morning').length;
    const afternoon = employees.filter(e => e.shift === 'Afternoon').length;
    const night = employees.filter(e => e.shift === 'Night').length;
    const active = employees.filter(e => e.status === 'Active').length;
    const inactive = total - active;
    return { success: true, data: { total_employees: total, morning_shift: morning, afternoon_shift: afternoon, night_shift: night, active_employees: active, inactive_employees: inactive } };
  }
};

export const attendanceFallback = {
  getAll: async () => ({ success: true, data: attendance.slice().sort((a,b)=> b.date.localeCompare(a.date)) }),
  getById: async (id) => ({ success: true, data: attendance.find(a => a.id === Number(id)) || null }),
  getByDateRange: async (startDate, endDate) => ({ success: true, data: attendance.filter(a => a.date >= startDate && a.date <= endDate) }),
  create: async (data) => {
    // avoid duplicate key check for simplicity
    const newRec = { id: _nextAttendanceId++, ...data };
    attendance.push(newRec);
    return { success: true, data: { id: newRec.id } };
  },
  update: async (id, data) => {
    const idx = attendance.findIndex(a => a.id === Number(id));
    if (idx === -1) return { success: false, message: 'Record not found' };
    attendance[idx] = { ...attendance[idx], ...data };
    return { success: true };
  },
  delete: async (id) => {
    const idx = attendance.findIndex(a => a.id === Number(id));
    if (idx === -1) return { success: false, message: 'Record not found' };
    attendance.splice(idx,1);
    return { success: true };
  },
  getStats: async () => {
    const total = attendance.length;
    const present = attendance.filter(a => a.status === 'Present').length;
    const absent = attendance.filter(a => a.status === 'Absent').length;
    const late = attendance.filter(a => a.status === 'Late').length;
    const half = attendance.filter(a => a.status === 'Half Day').length;
    const avg = total ? (attendance.reduce((s,a)=> s + (a.hours_worked||0),0) / total) : 0;
    const summary = { total_records: total, present_count: present, absent_count: absent, late_count: late, half_day_count: half, avg_hours: parseFloat(avg.toFixed(2)) };
    const percent = (n) => total ? +(((n/total)*100).toFixed(2)) : 0;
    return { success: true, data: { ...summary, present_percent: percent(present), absent_percent: percent(absent), late_percent: percent(late), half_day_percent: percent(half) } };
  }
};

export const authFallback = {
  login: async (username, password) => {
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) return { success: false, status: 401, message: 'Invalid username or password' };
    const token = Buffer.from(`${user.id}:${Date.now()}`).toString('base64');
    return { success: true, data: { token, user: { id: user.id, username: user.username, role: user.role } } };
  },
  register: async (username, password) => {
    if (users.find(u => u.username === username)) return { success: false, message: 'Username already exists' };
    const user = { id: _nextUserId++, username, password, role: 'user' };
    users.push(user);
    return { success: true, data: { id: user.id, username } };
  }
};

export default {
  employeesFallback,
  attendanceFallback,
  authFallback
};
