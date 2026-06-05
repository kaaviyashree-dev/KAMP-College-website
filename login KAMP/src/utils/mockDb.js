// Client-side simulated relational database using localStorage
import { getStorage, setStorage } from './storage';

const DB_KEY = 'kamp_erp_relational_db';

// Initial Seed Data
const INITIAL_DEPARTMENTS = [
  { id: 'DEPT001', code: 'CSE', name: 'Computer Science & Engineering', description: 'Empowering students with deep foundations in architecture, algorithms, and software engineering.', hod_id: 'STF001' },
  { id: 'DEPT002', code: 'IT', name: 'Information Technology', description: 'Focusing on cloud systems, cybersecurity, network engineering, and database management systems.', hod_id: 'STF002' },
  { id: 'DEPT003', code: 'AIDS', name: 'AI & Data Science', description: 'Advanced learning in machine learning, cognitive computing, and big data engineering.', hod_id: 'STF003' },
  { id: 'DEPT004', code: 'ECE', name: 'Electronics & Communication', description: 'Fostering research in semiconductor devices, VLSI design, and microprocessors.', hod_id: 'STF004' },
  { id: 'DEPT005', code: 'EEE', name: 'Electrical & Electronics', description: 'Offering conceptual training in electrical machinery, smart grids, and renewable energy.', hod_id: 'STF005' },
  { id: 'DEPT006', code: 'MECH', name: 'Mechanical Engineering', description: 'Specializing in CAD/CAM, robotics, thermal sciences, and advanced materials.', hod_id: 'STF006' },
  { id: 'DEPT007', code: 'CIVIL', name: 'Civil Engineering', description: 'Designing safe, green, and resilient buildings, structural systems, and infrastructure.', hod_id: 'STF007' },
  { id: 'DEPT008', code: 'MBA', name: 'Master of Business Administration', description: 'Nurturing modern corporate leadership, marketing strategy, and finance management.', hod_id: 'STF008' }
];

const INITIAL_STAFF = [
  { id: 'STF001', employee_code: 'EMP001', full_name: 'Dr. Priya Sharma', gender: 'Female', dob: '1979-05-15', contact: '+91 98765 43210', email: 'priya.sharma@kamp.edu', address: '12, Gandhi Nagar, Chennai', photo: '', joining_date: '2011-06-01', employment_type: 'Permanent', department_id: 'DEPT001' },
  { id: 'STF002', employee_code: 'EMP002', full_name: 'Dr. Arun Kumar', gender: 'Male', dob: '1982-08-22', contact: '+91 98765 43211', email: 'arun.kumar@kamp.edu', address: '45, Anna Nagar, Chennai', photo: '', joining_date: '2015-01-10', employment_type: 'Permanent', department_id: 'DEPT002' },
  { id: 'STF003', employee_code: 'EMP003', full_name: 'Dr. Maya Nair', gender: 'Female', dob: '1984-11-04', contact: '+91 98765 43212', email: 'maya.nair@kamp.edu', address: '8, RK Salai, Mylapore, Chennai', photo: '', joining_date: '2017-07-15', employment_type: 'Permanent', department_id: 'DEPT003' },
  { id: 'STF004', employee_code: 'EMP004', full_name: 'Dr. Nisha Reddy', gender: 'Female', dob: '1980-04-30', contact: '+91 98765 43213', email: 'nisha.reddy@kamp.edu', address: '78, Greenways Road, Adyar, Chennai', photo: '', joining_date: '2012-06-01', employment_type: 'Permanent', department_id: 'DEPT004' },
  { id: 'STF005', employee_code: 'EMP005', full_name: 'Dr. Ravi Prasad', gender: 'Male', dob: '1981-12-12', contact: '+91 98765 43214', email: 'ravi.prasad@kamp.edu', address: '22, Velachery Main Road, Chennai', photo: '', joining_date: '2014-06-15', employment_type: 'Permanent', department_id: 'DEPT005' },
  { id: 'STF006', employee_code: 'EMP006', full_name: 'Dr. Mahesh Iyer', gender: 'Male', dob: '1981-03-25', contact: '+91 98765 43215', email: 'mahesh.iyer@kamp.edu', address: '102, Sastri Nagar, Chennai', photo: '', joining_date: '2013-08-20', employment_type: 'Permanent', department_id: 'DEPT006' },
  { id: 'STF007', employee_code: 'EMP007', full_name: 'Dr. Shalini Rajan', gender: 'Female', dob: '1987-09-09', contact: '+91 98765 43216', email: 'shalini.rajan@kamp.edu', address: '55, OMR Tech Corridor, Chennai', photo: '', joining_date: '2019-06-01', employment_type: 'Contract', department_id: 'DEPT007' },
  { id: 'STF008', employee_code: 'EMP008', full_name: 'Dr. Meera Krishnan', gender: 'Female', dob: '1978-01-20', contact: '+91 98765 43217', email: 'meera.k@kamp.edu', address: '33, ECR Road, Thiruvanmiyur, Chennai', photo: '', joining_date: '2010-06-01', employment_type: 'Permanent', department_id: 'DEPT008' }
];

const INITIAL_QUALIFICATIONS = [
  { id: 'QUAL001', staff_id: 'STF001', highest_qualification: 'Ph.D.', degree: 'Ph.D. (CS)', specialization: 'Computer Architecture & HPC', university: 'IIT Madras', passing_year: 2010, certifications: 'AWS Devops, IBM Certified Systems Engineer', experience_years: 15 },
  { id: 'QUAL002', staff_id: 'STF002', highest_qualification: 'Ph.D.', degree: 'Ph.D. (IT)', specialization: 'Database Management & Data Mining', university: 'Anna University', passing_year: 2014, certifications: 'Oracle Database Master, Cisco CCNA', experience_years: 11 },
  { id: 'QUAL003', staff_id: 'STF003', highest_qualification: 'Ph.D.', degree: 'Ph.D. (AI)', specialization: 'Deep Learning & Natural Language Processing', university: 'IISc Bangalore', passing_year: 2016, certifications: 'TensorFlow Developer Certificate', experience_years: 9 },
  { id: 'QUAL004', staff_id: 'STF004', highest_qualification: 'Ph.D.', degree: 'Ph.D. (VLSI)', specialization: 'Semiconductor Devices & Microelectronics', university: 'NIT Trichy', passing_year: 2011, certifications: 'IEEE Senior Member, Cadence Specialist', experience_years: 14 },
  { id: 'QUAL005', staff_id: 'STF005', highest_qualification: 'Ph.D.', degree: 'Ph.D. (Power)', specialization: 'Smart Grids & Power Quality Systems', university: 'State Technical University', passing_year: 2013, certifications: 'Certified Energy Auditor', experience_years: 12 },
  { id: 'QUAL006', staff_id: 'STF006', highest_qualification: 'Ph.D.', degree: 'Ph.D. (Thermal)', specialization: 'Thermal Fluid Dynamics & Thermodynamics', university: 'IIT Bombay', passing_year: 2012, certifications: 'ANSYS Fluent Professional', experience_years: 13 },
  { id: 'QUAL007', staff_id: 'STF007', highest_qualification: 'Ph.D.', degree: 'Ph.D. (Struct)', specialization: 'Seismic Design & High Rise Structures', university: 'Anna University', passing_year: 2018, certifications: 'Chartered Structural Engineer', experience_years: 7 },
  { id: 'QUAL008', staff_id: 'STF008', highest_qualification: 'Ph.D.', degree: 'Ph.D. (Finance)', specialization: 'Corporate Finance & Valuation', university: 'Madras University', passing_year: 2008, certifications: 'Chartered Financial Analyst (CFA)', experience_years: 16 }
];

const INITIAL_SUBJECTS = [
  { id: 'SUB001', code: 'CS301', name: 'Data Structures and Algorithms', department_id: 'DEPT001' },
  { id: 'SUB002', code: 'CS302', name: 'Computer Architecture', department_id: 'DEPT001' },
  { id: 'SUB003', code: 'IT301', name: 'Database Management Systems', department_id: 'DEPT002' },
  { id: 'SUB004', code: 'AI301', name: 'Machine Learning Foundations', department_id: 'DEPT003' },
  { id: 'SUB005', code: 'EC301', name: 'VLSI Microelectronics Design', department_id: 'DEPT004' },
  { id: 'SUB006', code: 'EE301', name: 'Power Electronics', department_id: 'DEPT005' },
  { id: 'SUB007', code: 'ME301', name: 'Thermal Dynamics & Fluids', department_id: 'DEPT006' },
  { id: 'SUB008', code: 'CE301', name: 'Structural Engineering Design', department_id: 'DEPT007' },
  { id: 'SUB009', code: 'MB301', name: 'Corporate Finance & Valuation', department_id: 'DEPT008' }
];

const INITIAL_LESSONS = [
  { id: 'LES001', subject_id: 'SUB001', name: 'Binary Trees & AVL Trees', topic: 'Tree Balance & Rotations', week: 4, schedule: 'Mon 09:00 AM' },
  { id: 'LES002', subject_id: 'SUB002', name: 'Pipelining & Hazard Control', topic: 'Pipeline stalls and branch prediction', week: 5, schedule: 'Tue 11:15 AM' },
  { id: 'LES003', subject_id: 'SUB003', name: 'SQL Query Optimization', topic: 'Indexes, query execution plans', week: 3, schedule: 'Wed 10:00 AM' },
  { id: 'LES004', subject_id: 'SUB004', name: 'Backpropagation & Gradient Descent', topic: 'Optimization of weights in neural networks', week: 6, schedule: 'Thu 02:00 PM' }
];

const INITIAL_ASSIGNMENTS = [
  { id: 'ASG001', staff_id: 'STF001', subject_id: 'SUB001', class: 'B.E. CSE', section: 'A', academic_year: '2025-2026' },
  { id: 'ASG002', staff_id: 'STF001', subject_id: 'SUB002', class: 'B.E. CSE', section: 'B', academic_year: '2025-2026' },
  { id: 'ASG003', staff_id: 'STF002', subject_id: 'SUB003', class: 'B.E. IT', section: 'A', academic_year: '2025-2026' },
  { id: 'ASG004', staff_id: 'STF003', subject_id: 'SUB004', class: 'B.Tech AIDS', section: 'A', academic_year: '2025-2026' },
  { id: 'ASG005', staff_id: 'STF004', subject_id: 'SUB005', class: 'B.E. ECE', section: 'A', academic_year: '2025-2026' },
  { id: 'ASG006', staff_id: 'STF005', subject_id: 'SUB006', class: 'B.E. EEE', section: 'A', academic_year: '2025-2026' },
  { id: 'ASG007', staff_id: 'STF006', subject_id: 'SUB007', class: 'B.E. Mech', section: 'A', academic_year: '2025-2026' },
  { id: 'ASG008', staff_id: 'STF007', subject_id: 'SUB008', class: 'B.E. Civil', section: 'A', academic_year: '2025-2026' },
  { id: 'ASG009', staff_id: 'STF008', subject_id: 'SUB009', class: 'MBA', section: 'A', academic_year: '2025-2026' }
];

const INITIAL_ATTENDANCE = [
  { id: 'ATT001', staff_id: 'STF001', date: '2026-06-05', status: 'Present', check_in_time: '08:45 AM', check_in_type: 'Biometric Face ID', created_at: '2026-06-05T08:45:00Z', created_by: 'System' },
  { id: 'ATT002', staff_id: 'STF002', date: '2026-06-05', status: 'Present', check_in_time: '08:52 AM', check_in_type: 'Biometric Face ID', created_at: '2026-06-05T08:52:00Z', created_by: 'System' },
  { id: 'ATT003', staff_id: 'STF003', date: '2026-06-05', status: 'Leave', check_in_time: '', check_in_type: 'N/A', created_at: '2026-06-05T09:00:00Z', created_by: 'Admin' },
  { id: 'ATT004', staff_id: 'STF004', date: '2026-06-05', status: 'Present', check_in_time: '08:40 AM', check_in_type: 'Biometric Face ID', created_at: '2026-06-05T08:40:00Z', created_by: 'System' },
  { id: 'ATT005', staff_id: 'STF005', date: '2026-06-05', status: 'Absent', check_in_time: '', check_in_type: 'N/A', created_at: '2026-06-05T09:15:00Z', created_by: 'System' },
  { id: 'ATT006', staff_id: 'STF006', date: '2026-06-05', status: 'Present', check_in_time: '08:58 AM', check_in_type: 'RFID Card', created_at: '2026-06-05T08:58:00Z', created_by: 'System' },
  { id: 'ATT007', staff_id: 'STF007', date: '2026-06-05', status: 'Late', check_in_time: '09:05 AM', check_in_type: 'RFID Card', created_at: '2026-06-05T09:05:00Z', created_by: 'System' },
  { id: 'ATT008', staff_id: 'STF008', date: '2026-06-05', status: 'Present', check_in_time: '08:35 AM', check_in_type: 'Biometric Face ID', created_at: '2026-06-05T08:35:00Z', created_by: 'System' }
];

const INITIAL_LEAVE_REQUESTS = [
  { id: 'LEV001', staff_id: 'STF003', leave_type: 'Casual Leave', start_date: '2026-06-05', end_date: '2026-06-07', reason: 'Family function in hometown', status: 'Approved', approved_by: 'Admin', created_at: '2026-06-02T10:00:00Z' },
  { id: 'LEV002', staff_id: 'STF005', leave_type: 'Sick Leave', start_date: '2026-06-05', end_date: '2026-06-05', reason: 'Severe viral fever', status: 'Pending', approved_by: '', created_at: '2026-06-05T07:15:00Z' },
  { id: 'LEV003', staff_id: 'STF007', leave_type: 'Earned Leave', start_date: '2026-06-12', end_date: '2026-06-15', reason: 'Attending IEEE international research conference', status: 'Pending', approved_by: '', created_at: '2026-06-04T14:30:00Z' }
];

const INITIAL_NOTIFICATIONS = [
  { id: 'NOT001', user_id: 'all_admin', message: 'Leave request from Dr. Ravi Prasad is pending approval.', type: 'Leave Request', is_read: false, created_at: '2026-06-05T07:15:00Z' },
  { id: 'NOT002', user_id: 'STF003', message: 'Your leave request for June 5-7 has been approved.', type: 'Leave Approved', is_read: false, created_at: '2026-06-03T11:00:00Z' },
  { id: 'NOT003', user_id: 'all_admin', message: 'Biometric scanner check-in registered for Dr. Priya Sharma.', type: 'Attendance Alert', is_read: false, created_at: '2026-06-05T08:45:00Z' }
];

const INITIAL_ROLES = [
  { id: 'ROL001', name: 'Admin', permissions: ['all'] },
  { id: 'ROL002', name: 'Principal', permissions: ['view_all', 'reports', 'monitoring'] },
  { id: 'ROL003', name: 'HOD', permissions: ['manage_dept', 'view_dept', 'assign_subjects'] },
  { id: 'ROL004', name: 'Staff', permissions: ['view_own', 'mark_attendance', 'apply_leave'] }
];

const INITIAL_USERS = [
  { id: 'USR001', email: 'admin@kamp.edu', password_hash: 'admin', role_name: 'Admin', staff_id: '' },
  { id: 'USR002', email: 'principal@kamp.edu', password_hash: 'principal', role_name: 'Principal', staff_id: '' },
  { id: 'USR003', email: 'priya.sharma@kamp.edu', password_hash: 'staff', role_name: 'HOD', staff_id: 'STF001' },
  { id: 'USR004', email: 'arun.kumar@kamp.edu', password_hash: 'staff', role_name: 'HOD', staff_id: 'STF002' },
  { id: 'USR005', email: 'maya.nair@kamp.edu', password_hash: 'staff', role_name: 'HOD', staff_id: 'STF003' },
  { id: 'USR006', email: 'ravi.prasad@kamp.edu', password_hash: 'staff', role_name: 'Staff', staff_id: 'STF005' }
];

const INITIAL_AUDIT_LOGS = [
  { id: 'LOG001', action: 'Initialize Database', detail: 'System initialization seed successful', created_at: '2026-06-05T10:00:00Z', created_by: 'System' }
];

// Combine all into a single database structure
const DEFAULT_DATABASE = {
  departments: INITIAL_DEPARTMENTS,
  staff: INITIAL_STAFF,
  qualifications: INITIAL_QUALIFICATIONS,
  subjects: INITIAL_SUBJECTS,
  lessons: INITIAL_LESSONS,
  staff_subject_assignments: INITIAL_ASSIGNMENTS,
  attendance: INITIAL_ATTENDANCE,
  leave_requests: INITIAL_LEAVE_REQUESTS,
  notifications: INITIAL_NOTIFICATIONS,
  roles: INITIAL_ROLES,
  users: INITIAL_USERS,
  audit_logs: INITIAL_AUDIT_LOGS
};

// Database class helper for queries
class MockDatabase {
  constructor() {
    this.load();
  }

  load() {
    const raw = getStorage(DB_KEY, null);
    if (!raw) {
      this.db = { ...DEFAULT_DATABASE };
      this.save();
    } else {
      this.db = raw;
    }
  }

  save() {
    setStorage(DB_KEY, this.db);
    // Notify window listeners
    window.dispatchEvent(new CustomEvent('kamp-db-updated'));
  }

  // Generic Operations
  getTable(tableName) {
    this.load();
    return this.db[tableName] || [];
  }

  setTable(tableName, data) {
    this.db[tableName] = data;
    this.save();
  }

  find(tableName, queryFn) {
    return this.getTable(tableName).filter(queryFn);
  }

  findOne(tableName, queryFn) {
    return this.getTable(tableName).find(queryFn);
  }

  insert(tableName, row, creator = 'System') {
    this.load();
    const table = this.db[tableName];
    if (!table) return null;

    const time = new Date().toISOString();
    const newRow = {
      ...row,
      created_at: time,
      updated_at: time,
      created_by: creator,
      updated_by: creator
    };

    table.push(newRow);
    this.save();

    // Log this action
    this.logAction(`INSERT into ${tableName}`, `Created record with ID ${row.id || 'N/A'}`, creator);
    return newRow;
  }

  update(tableName, queryFn, updateFields, updater = 'System') {
    this.load();
    const table = this.db[tableName];
    if (!table) return false;

    let updated = false;
    const time = new Date().toISOString();

    this.db[tableName] = table.map(row => {
      if (queryFn(row)) {
        updated = true;
        return {
          ...row,
          ...updateFields,
          updated_at: time,
          updated_by: updater
        };
      }
      return row;
    });

    if (updated) {
      this.save();
      this.logAction(`UPDATE ${tableName}`, `Modified record(s) matching criteria`, updater);
    }
    return updated;
  }

  delete(tableName, queryFn, deleter = 'System') {
    this.load();
    const table = this.db[tableName];
    if (!table) return false;

    const originalLength = table.length;
    this.db[tableName] = table.filter(row => !queryFn(row));
    const deleted = this.db[tableName].length < originalLength;

    if (deleted) {
      this.save();
      this.logAction(`DELETE from ${tableName}`, `Removed ${originalLength - this.db[tableName].length} record(s)`, deleter);
    }
    return deleted;
  }

  logAction(action, detail, creator = 'System') {
    const table = this.db.audit_logs || [];
    const id = `LOG${String(table.length + 1).padStart(3, '0')}`;
    const log = {
      id,
      action,
      detail,
      created_at: new Date().toISOString(),
      created_by: creator
    };
    table.push(log);
    this.db.audit_logs = table;
    setStorage(DB_KEY, this.db);
  }

  // Relations Join Helpers
  getStaffWithDeptAndQuals() {
    const staff = this.getTable('staff');
    const depts = this.getTable('departments');
    const quals = this.getTable('qualifications');
    const attendance = this.getTable('attendance');

    const todayStr = new Date().toISOString().split('T')[0];

    return staff.map(s => {
      const d = depts.find(dept => dept.id === s.department_id) || {};
      const q = quals.find(qual => qual.staff_id === s.id) || {};
      const attToday = attendance.find(a => a.staff_id === s.id && a.date === todayStr) || { status: 'Absent' };

      return {
        ...s,
        dept_name: d.name || 'N/A',
        dept_code: d.code || 'N/A',
        qualification: q.degree || s.qualification || 'N/A',
        highest_qualification: q.highest_qualification || 'N/A',
        specialization: q.specialization || 'N/A',
        university: q.university || 'N/A',
        passing_year: q.passing_year || 'N/A',
        certifications: q.certifications || 'N/A',
        experience: q.experience_years ? `${q.experience_years} yrs` : 'N/A',
        experience_years: q.experience_years || 0,
        status: attToday.status,
        check_in_time: attToday.check_in_time || '--',
        check_in_type: attToday.check_in_type || 'N/A'
      };
    });
  }

  getDepartmentAllocations() {
    const depts = this.getTable('departments');
    const staff = this.getTable('staff');

    return depts.map(d => {
      const deptStaff = staff.filter(s => s.department_id === d.id);
      const hod = staff.find(s => s.id === d.hod_id) || { full_name: 'Unassigned' };

      return {
        ...d,
        staff_count: deptStaff.length,
        hod_name: hod.full_name
      };
    });
  }

  getSubjectAssignments() {
    const assignments = this.getTable('staff_subject_assignments');
    const staff = this.getTable('staff');
    const subjects = this.getTable('subjects');
    const depts = this.getTable('departments');

    return assignments.map(a => {
      const s = staff.find(st => st.id === a.staff_id) || { full_name: 'Unknown' };
      const sub = subjects.find(sub => sub.id === a.subject_id) || { name: 'Unknown', code: 'Unknown' };
      const d = depts.find(dept => dept.id === s.department_id) || {};

      return {
        ...a,
        staff_name: s.full_name,
        subject_name: sub.name,
        subject_code: sub.code,
        department_code: d.code || 'N/A'
      };
    });
  }
}

export const mockDb = new MockDatabase();
export default mockDb;
