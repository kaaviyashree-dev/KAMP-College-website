import { useState, useEffect, useMemo } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import mockDb from '../../utils/mockDb';
import { exportToCsv } from '../../utils/csv';
import { 
  StaffShieldLogo, 
  AcademicStaffLogo, 
  DepartmentManagementLogo, 
  AttendanceTrackerLogo, 
  SmartFacultyManagementLogo,
  LogoBrandingPanel
} from '../../components/Logos/LogoAssets';
import './StaffManagement.css';

export default function StaffManagement({ tab }) {
  const [activeRole, setActiveRole] = useState('Admin');
  const [staffList, setStaffList] = useState([]);
  const [deptList, setDeptList] = useState([]);
  const [leavesList, setLeavesList] = useState([]);
  const [attendanceLogs, setAttendanceLogs] = useState([]);
  const [subjectAllocs, setSubjectAllocs] = useState([]);
  const [lessonsList, setLessonsList] = useState([]);
  const [subjectsList, setSubjectsList] = useState([]);
  const [notificationsList, setNotificationsList] = useState([]);

  // Search & Filters for directory
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('All');
  const [filterDegree, setFilterDegree] = useState('All');
  const [filterExp, setFilterExp] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  // Selected entities for detail screens/modals
  const [selectedStaffProfile, setSelectedStaffProfile] = useState(null);
  const [editingStaff, setEditingStaff] = useState(null);
  const [isAssignSubjectOpen, setIsAssignSubjectOpen] = useState(false);

  // Form states for Registration Tab
  const [regName, setRegName] = useState('');
  const [regEmpCode, setRegEmpCode] = useState('');
  const [regGender, setRegGender] = useState('Male');
  const [regDob, setRegDob] = useState('');
  const [regContact, setRegContact] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regAddress, setRegAddress] = useState('');
  const [regJoiningDate, setRegJoiningDate] = useState('');
  const [regEmpType, setRegEmpType] = useState('Permanent');
  const [regDesignation, setRegDesignation] = useState('Assistant Professor');
  const [regStatus, setRegStatus] = useState('Active');
  const [regDeptId, setRegDeptId] = useState('');

  // Form states for Add Department
  const [addDeptName, setAddDeptName] = useState('');
  const [addDeptCode, setAddDeptCode] = useState('');
  const [addDeptDesc, setAddDeptDesc] = useState('');
  const [addDeptHodId, setAddDeptHodId] = useState('');

  // Form states for Subject Allocation
  const [allocTeacherId, setAllocTeacherId] = useState('');
  const [allocSubjectId, setAllocSubjectId] = useState('');
  const [allocClass, setAllocClass] = useState('B.E. CSE');
  const [allocSection, setAllocSection] = useState('A');
  const [allocYear, setAllocYear] = useState('2025-2026');

  // Form states for Lesson Assignment
  const [lesSubjectId, setLesSubjectId] = useState('');
  const [lesName, setLesName] = useState('');
  const [lesTopic, setLesTopic] = useState('');
  const [lesWeek, setLesWeek] = useState(1);
  const [lesSchedule, setLesSchedule] = useState('Mon 09:00 AM');
  const [lesClass, setLesClass] = useState('B.E. CSE');
  const [lesSection, setLesSection] = useState('A');
  const [lesStatus, setLesStatus] = useState('Pending');

  // Scanner Simulator States (Staff Presence Scan)
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scannedPerson, setScannedPerson] = useState(null);
  const [scanMessage, setScanMessage] = useState('Scanner standby... Position staff member face in front of the lens.');

  // Attendance Calendar Sub-State
  const [calendarStaffId, setCalendarStaffId] = useState('STF001');
  const [calendarYearMonth, setCalendarYearMonth] = useState('2026-06');

  // Bulk Attendance State
  const [bulkSelections, setBulkSelections] = useState({}); // staffId -> status

  // Leave Form (for Staff active role)
  const [applyLeaveType, setApplyLeaveType] = useState('Casual Leave');
  const [applyStartDate, setApplyStartDate] = useState('');
  const [applyEndDate, setApplyEndDate] = useState('');
  const [applyReason, setApplyReason] = useState('');

  // Dark/Light Mode settings helper
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return document.body.classList.contains('dark-mode');
  });

  const toggleTheme = () => {
    if (isDarkMode) {
      document.body.classList.remove('dark-mode');
      setIsDarkMode(false);
    } else {
      document.body.classList.add('dark-mode');
      setIsDarkMode(true);
    }
  };

  const menuItems = [
    { 
      label: '👁️ Staff Detection & ERP',
      children: [
        { path: '/staff/dashboard', label: 'Dashboard', roles: ['Admin', 'Principal', 'HOD', 'Staff'] },
        { path: '/staff/staff-directory', label: 'Staff Directory', roles: ['Admin', 'Principal', 'HOD'] },
        { path: '/staff/staff-registration', label: 'Staff Registration', roles: ['Admin', 'HOD'] },
        { path: '/staff/staff-profile', label: 'Staff Profiles', roles: ['Admin', 'Principal', 'HOD', 'Staff'] },
        { path: '/staff/department-allocation', label: 'Department Allocation', roles: ['Admin', 'Principal'] },
        { path: '/staff/subject-allocation', label: 'Subject Allocation', roles: ['Admin', 'HOD', 'Staff'] },
        { path: '/staff/lesson-assignment', label: 'Lesson Assignment', roles: ['Admin', 'HOD', 'Staff'] },
        { path: '/staff/qualifications', label: 'Qualification Records', roles: ['Admin', 'Principal', 'HOD'] },
        { path: '/staff/attendance', label: 'Attendance Tracking', roles: ['Admin', 'Principal', 'HOD'] },
        { path: '/staff/presence-monitoring', label: 'Presence Monitoring', roles: ['Admin', 'Staff'] },
        { path: '/staff/leave-management', label: 'Leave Management', roles: ['Admin', 'Principal', 'HOD', 'Staff'] },
        { path: '/staff/staff-schedule', label: 'Staff Schedule', roles: ['Admin', 'HOD', 'Staff'] },
        { path: '/staff/performance', label: 'Performance Reports', roles: ['Admin', 'Principal', 'HOD'] },
        { path: '/staff/analytics', label: 'Analytics', roles: ['Admin', 'Principal'] },
        { path: '/staff/notifications', label: 'Notifications', roles: ['Admin', 'Principal', 'HOD', 'Staff'] },
        { path: '/staff/documents', label: 'Documents', roles: ['Admin', 'Principal', 'HOD', 'Staff'] },
        { path: '/staff/settings', label: 'Settings', roles: ['Admin', 'Principal', 'HOD', 'Staff'] },
        { path: '/staff/branding', label: 'Branding & Logos', roles: ['Admin', 'Principal', 'HOD', 'Staff'] }
      ]
    },
    { path: '/staff/events', label: '📅 Events', roles: ['Admin', 'Principal', 'HOD', 'Staff'] },
    { path: '/staff/contact', label: '📞 Contact', roles: ['Admin', 'Principal', 'HOD', 'Staff'] },
  ];

  const loadDbValues = () => {
    setActiveRole(sessionStorage.getItem('activeStaffRole') || 'Admin');
    setStaffList(mockDb.getStaffWithDeptAndQuals());
    setDeptList(mockDb.getDepartmentAllocations());
    setLeavesList(mockDb.getTable('leave_requests'));
    setAttendanceLogs(mockDb.getTable('attendance'));
    setSubjectAllocs(mockDb.getSubjectAssignments());
    setLessonsList(mockDb.getTable('lessons'));
    setSubjectsList(mockDb.getTable('subjects'));
    setNotificationsList(mockDb.getTable('notifications'));
  };

  useEffect(() => {
    loadDbValues();
    window.addEventListener('kamp-db-updated', loadDbValues);
    return () => {
      window.removeEventListener('kamp-db-updated', loadDbValues);
    };
  }, []);

  // Form option helpers
  useEffect(() => {
    if (deptList.length > 0 && !regDeptId) {
      setRegDeptId(deptList[0].id);
    }
    if (staffList.length > 0 && !allocTeacherId) {
      setAllocTeacherId(staffList[0].id);
      setAddDeptHodId(staffList[0].id);
    }
    if (subjectsList.length > 0 && !allocSubjectId) {
      setAllocSubjectId(subjectsList[0].id);
      setLesSubjectId(subjectsList[0].id);
    }
  }, [deptList, staffList, subjectsList]);

  // Roles & Scopes
  const isPrincipal = activeRole === 'Principal';
  const isHod = activeRole === 'HOD';
  const isStaff = activeRole === 'Staff';
  const targetDeptCode = 'CSE'; // CSE Department for HOD

  // Filter staff list
  const filteredStaffList = useMemo(() => {
    return staffList.filter(s => {
      if (isHod && s.dept_code !== targetDeptCode) return false;
      if (isStaff && s.id !== 'STF005') return false; // Ravi Prasad

      const matchesSearch = s.full_name.toLowerCase().includes(search.toLowerCase()) ||
                            s.employee_code.toLowerCase().includes(search.toLowerCase()) ||
                            s.email.toLowerCase().includes(search.toLowerCase()) ||
                            s.qualification.toLowerCase().includes(search.toLowerCase());

      const matchesDept = filterDept === 'All' || s.dept_code === filterDept;

      const matchesDegree = filterDegree === 'All' || s.highest_qualification === filterDegree;

      let matchesExp = true;
      if (filterExp !== 'All') {
        if (filterExp === 'junior') matchesExp = s.experience_years < 10;
        else if (filterExp === 'senior') matchesExp = s.experience_years >= 10;
      }

      return matchesSearch && matchesDept && matchesDegree && matchesExp;
    });
  }, [staffList, search, filterDept, filterDegree, filterExp, activeRole]);

  // Pagination
  const totalRecords = filteredStaffList.length;
  const totalPages = Math.ceil(totalRecords / recordsPerPage);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredStaffList.slice(indexOfFirstRecord, indexOfLastRecord);

  // Submit new registration form
  const handleRegStaffSubmit = (e) => {
    e.preventDefault();
    if (isPrincipal) return;

    const newStaffId = `STF${String(mockDb.getTable('staff').length + 1).padStart(3, '0')}`;
    const newStaff = {
      id: newStaffId,
      employee_code: regEmpCode || `EMP${String(mockDb.getTable('staff').length + 1).padStart(3, '0')}`,
      full_name: regName,
      gender: regGender,
      dob: regDob,
      contact: regContact,
      email: regEmail,
      address: regAddress,
      photo: '',
      joining_date: regJoiningDate || new Date().toISOString().split('T')[0],
      employment_type: regEmpType,
      department_id: regDeptId,
      status: regStatus
    };

    mockDb.insert('staff', newStaff, activeRole);

    // Set qualification defaults
    mockDb.insert('qualifications', {
      id: `QUAL${String(mockDb.getTable('qualifications').length + 1).padStart(3, '0')}`,
      staff_id: newStaffId,
      highest_qualification: 'M.Tech.',
      degree: 'M.Tech. (' + regDesignation + ')',
      specialization: 'Information Systems',
      university: 'KAMP University',
      passing_year: new Date().getFullYear() - 3,
      certifications: 'NPTEL Faculty Development Program Cert',
      experience_years: 3
    }, activeRole);

    // Send notification
    mockDb.insert('notifications', {
      id: `NOT${String(mockDb.getTable('notifications').length + 1).padStart(3, '0')}`,
      user_id: 'all_admin',
      message: `New profile registered for ${regName}. Qualifications mapped.`,
      type: 'Profile Updates',
      is_read: false
    });

    alert(`Staff Profile ${regName} registered successfully!`);
    
    // Reset inputs
    setRegName('');
    setRegEmpCode('');
    setRegDob('');
    setRegContact('');
    setRegEmail('');
    setRegAddress('');
    setRegJoiningDate('');
  };

  // Edit staff details submit
  const handleEditStaffSubmit = (e) => {
    e.preventDefault();
    if (isPrincipal || !editingStaff) return;

    mockDb.update('staff', s => s.id === editingStaff.id, {
      full_name: editingStaff.full_name,
      employee_code: editingStaff.employee_code,
      gender: editingStaff.gender,
      dob: editingStaff.dob,
      contact: editingStaff.contact,
      email: editingStaff.email,
      address: editingStaff.address,
      joining_date: editingStaff.joining_date,
      employment_type: editingStaff.employment_type,
      department_id: editingStaff.department_id
    }, activeRole);

    mockDb.update('qualifications', q => q.staff_id === editingStaff.id, {
      highest_qualification: editingStaff.highest_qualification,
      degree: editingStaff.degree,
      specialization: editingStaff.specialization,
      university: editingStaff.university,
      passing_year: parseInt(editingStaff.passing_year) || 2020,
      certifications: editingStaff.certifications,
      experience_years: parseInt(editingStaff.experience_years) || 0
    }, activeRole);

    alert('Staff profile and credentials saved successfully.');
    setEditingStaff(null);
  };

  // Delete staff details
  const handleDeleteStaff = (id, name) => {
    if (isPrincipal) return;
    if (window.confirm(`Are you sure you want to delete staff profile for ${name}?`)) {
      mockDb.delete('staff', s => s.id === id, activeRole);
      mockDb.delete('qualifications', q => q.staff_id === id, activeRole);
      alert(`Deleted ${name} record.`);
    }
  };

  // Scanner Simulator Face Presence
  const handleScanStart = () => {
    setIsScanning(true);
    setScannedPerson(null);
    setScanProgress(0);
    setScanMessage('Biometric mesh connecting... Positioning critical landmarks...');

    let prog = 0;
    const interval = setInterval(() => {
      prog += 25;
      setScanProgress(prog);

      if (prog === 50) {
        setScanMessage('Validating biometric matches with security cloud registry...');
      } else if (prog >= 100) {
        clearInterval(interval);
        setIsScanning(false);

        const candidates = staffList.filter(s => s.status !== 'Present');
        const selected = candidates.length > 0 
          ? candidates[Math.floor(Math.random() * candidates.length)] 
          : staffList[Math.floor(Math.random() * staffList.length)];

        setScannedPerson(selected);
        setScanMessage(`Check-in complete: ${selected.full_name} (${selected.dept_code}). Timestamp registered.`);

        const todayStr = new Date().toISOString().split('T')[0];
        const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const existingAtt = mockDb.findOne('attendance', a => a.staff_id === selected.id && a.date === todayStr);
        if (existingAtt) {
          mockDb.update('attendance', a => a.id === existingAtt.id, {
            status: 'Present',
            check_in_time: timeNow,
            check_in_type: 'Biometric Scanner'
          }, activeRole);
        } else {
          mockDb.insert('attendance', {
            id: `ATT${String(mockDb.getTable('attendance').length + 1).padStart(3, '0')}`,
            staff_id: selected.id,
            date: todayStr,
            status: 'Present',
            check_in_time: timeNow,
            check_in_type: 'Biometric Scanner'
          }, activeRole);
        }

        mockDb.insert('notifications', {
          id: `NOT${String(mockDb.getTable('notifications').length + 1).padStart(3, '0')}`,
          user_id: 'all_admin',
          message: `Biometric face scan check-in registered for ${selected.full_name}.`,
          type: 'Attendance Alert',
          is_read: false
        });
      }
    }, 300);
  };

  // Bulk daily attendance
  const handleBulkAttendanceSubmit = (e) => {
    e.preventDefault();
    if (isPrincipal) return;

    const todayStr = new Date().toISOString().split('T')[0];
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let count = 0;

    Object.entries(bulkSelections).forEach(([staffId, status]) => {
      const existing = mockDb.findOne('attendance', a => a.staff_id === staffId && a.date === todayStr);
      if (existing) {
        mockDb.update('attendance', a => a.id === existing.id, {
          status: status,
          check_in_time: status === 'Present' || status === 'Late' ? timeNow : '',
          check_in_type: status === 'Present' || status === 'Late' ? 'Bulk Attendance' : 'N/A'
        }, activeRole);
      } else {
        mockDb.insert('attendance', {
          id: `ATT${String(mockDb.getTable('attendance').length + 1).padStart(3, '0')}`,
          staff_id: staffId,
          date: todayStr,
          status: status,
          check_in_time: status === 'Present' || status === 'Late' ? timeNow : '',
          check_in_type: status === 'Present' || status === 'Late' ? 'Bulk Attendance' : 'N/A'
        }, activeRole);
      }
      count++;
    });

    alert(`Successfully processed attendance logs for ${count} staff.`);
    setBulkSelections({});
  };

  // Approve leave requests
  const handleLeaveApproval = (id, newStatus) => {
    if (isPrincipal) return;
    const applicant = leavesList.find(l => l.id === id);

    mockDb.update('leave_requests', l => l.id === id, {
      status: newStatus,
      approved_by: activeRole
    }, activeRole);

    if (applicant) {
      mockDb.insert('notifications', {
        id: `NOT${String(mockDb.getTable('notifications').length + 1).padStart(3, '0')}`,
        user_id: applicant.staff_id,
        message: `Your leave request for dates starting ${applicant.start_date} has been ${newStatus.toLowerCase()}.`,
        type: 'Leave Approval',
        is_read: false
      });
    }

    alert(`Leave request has been ${newStatus.toLowerCase()}.`);
  };

  // Staff apply leave
  const handleApplyLeaveSubmit = (e) => {
    e.preventDefault();
    if (!applyStartDate || !applyEndDate || !applyReason.trim()) return;

    const newId = `LEV${String(mockDb.getTable('leave_requests').length + 1).padStart(3, '0')}`;
    mockDb.insert('leave_requests', {
      id: newId,
      staff_id: 'STF005', // Ravi Prasad
      leave_type: applyLeaveType,
      start_date: applyStartDate,
      end_date: applyEndDate,
      reason: applyReason.trim(),
      status: 'Pending',
      approved_by: ''
    }, activeRole);

    mockDb.insert('notifications', {
      id: `NOT${String(mockDb.getTable('notifications').length + 1).padStart(3, '0')}`,
      user_id: 'all_admin',
      message: `Leave application submitted by Dr. Ravi Prasad.`,
      type: 'Leave Request',
      is_read: false
    });

    alert('Leave request applied. Awaiting head approval.');
    setApplyStartDate('');
    setApplyEndDate('');
    setApplyReason('');
  };

  // Assign Subject
  const handleAssignSubjectSubmit = (e) => {
    e.preventDefault();
    if (isPrincipal) return;

    const newId = `ASG${String(mockDb.getTable('staff_subject_assignments').length + 1).padStart(3, '0')}`;
    mockDb.insert('staff_subject_assignments', {
      id: newId,
      staff_id: allocTeacherId,
      subject_id: allocSubjectId,
      class: allocClass,
      section: allocSection,
      academic_year: allocYear
    }, activeRole);

    mockDb.insert('notifications', {
      id: `NOT${String(mockDb.getTable('notifications').length + 1).padStart(3, '0')}`,
      user_id: allocTeacherId,
      message: `You have been allocated a new subject class workload: ${allocClass} - Section ${allocSection}.`,
      type: 'Subject Assignment',
      is_read: false
    });

    alert('Subject workload assigned successfully.');
    setIsAssignSubjectOpen(false);
  };

  // Assign Lesson Plan
  const handleAssignLessonSubmit = (e) => {
    e.preventDefault();
    if (isPrincipal || !lesName.trim()) return;

    const newId = `LES${String(mockDb.getTable('lessons').length + 1).padStart(3, '0')}`;
    mockDb.insert('lessons', {
      id: newId,
      subject_id: lesSubjectId,
      name: lesName,
      topic: lesTopic,
      week: parseInt(lesWeek) || 1,
      schedule: lesSchedule,
      class: lesClass,
      section: lesSection,
      status: lesStatus
    }, activeRole);

    // Send Notification
    mockDb.insert('notifications', {
      id: `NOT${String(mockDb.getTable('notifications').length + 1).padStart(3, '0')}`,
      user_id: 'all_admin',
      message: `New lesson plan assigned: ${lesName} for subject ID ${lesSubjectId}.`,
      type: 'Lesson Assignment',
      is_read: false
    });

    alert('Lesson syllabus details registered successfully.');
    setLesName('');
    setLesTopic('');
  };

  // Update Lesson status
  const handleUpdateLessonStatus = (id, newStatus) => {
    if (isPrincipal) return;
    mockDb.update('lessons', l => l.id === id, { status: newStatus }, activeRole);
    alert('Lesson completion status saved.');
  };

  // Create Department
  const handleCreateDeptSubmit = (e) => {
    e.preventDefault();
    if (isPrincipal) return;

    const newDeptId = `DEPT${String(mockDb.getTable('departments').length + 1).padStart(3, '0')}`;
    mockDb.insert('departments', {
      id: newDeptId,
      code: addDeptCode.toUpperCase(),
      name: addDeptName,
      description: addDeptDesc,
      hod_id: addDeptHodId
    }, activeRole);

    alert(`Department ${addDeptName} created.`);
    setAddDeptName('');
    setAddDeptCode('');
    setAddDeptDesc('');
    setIsAddDeptOpen(false);
  };

  // Reallocate Staff
  const handleReallocateStaff = (staffId, newDeptId) => {
    if (isPrincipal) return;
    mockDb.update('staff', s => s.id === staffId, { department_id: newDeptId }, activeRole);
    alert('Department allocation updated successfully.');
  };

  // HOD Head Change
  const handleAssignHod = (deptId, staffId) => {
    if (isPrincipal) return;
    mockDb.update('departments', d => d.id === deptId, { hod_id: staffId }, activeRole);
    alert('Department Head (HOD) reassigned.');
  };

  // Mark all notifications as read
  const handleMarkAllNotificationsRead = () => {
    mockDb.update('notifications', () => true, { is_read: true }, activeRole);
    alert('Marked all alerts as read.');
  };

  // Generate Reports & Exports
  const handleExportReport = (reportType) => {
    let rows = [];
    let filename = '';

    if (reportType === 'attendance') {
      rows = attendanceLogs.map(a => {
        const s = staffList.find(st => st.id === a.staff_id) || {};
        return {
          Date: a.date,
          Employee_Code: s.employee_code,
          Staff_Name: s.full_name,
          Department: s.dept_code,
          Status: a.status,
          Check_In_Time: a.check_in_time || 'N/A',
          Verification_Type: a.check_in_type || 'N/A'
        };
      });
      filename = 'Staff_Attendance_History_Report.csv';
    } else if (reportType === 'qualifications') {
      rows = mockDb.getTable('qualifications').map(q => {
        const s = staffList.find(st => st.id === q.staff_id) || {};
        return {
          Employee_Code: s.employee_code,
          Staff_Name: s.full_name,
          Degree: q.degree,
          Specialization: q.specialization,
          University: q.university,
          Passing_Year: q.passing_year,
          Experience_Years: q.experience_years
        };
      });
      filename = 'Staff_Qualification_Audit_Report.csv';
    } else if (reportType === 'subjects') {
      rows = subjectAllocs.map(a => ({
        Teacher_Name: a.staff_name,
        Subject_Code: a.subject_code,
        Subject_Name: a.subject_name,
        Class: a.class,
        Section: a.section,
        Academic_Year: a.academic_year
      }));
      filename = 'Subject_Workload_Allocations.csv';
    }

    if (rows.length > 0) {
      exportToCsv(filename, rows);
    } else {
      alert('No database data available to construct CSV.');
    }
  };

  // Calendar Highlight Generator (June 2026)
  const getCalendarDays = () => {
    const days = [];
    const staffAtts = attendanceLogs.filter(a => a.staff_id === calendarStaffId && a.date.startsWith(calendarYearMonth));
    
    for (let i = 1; i <= 30; i++) {
      const dateStr = `2026-06-${String(i).padStart(2, '0')}`;
      const log = staffAtts.find(a => a.date === dateStr);
      days.push({
        day: i,
        date: dateStr,
        status: log ? log.status : 'No Record'
      });
    }
    return days;
  };

  // Lesson completion percentage
  const totalLessons = lessonsList.length;
  const completedLessons = lessonsList.filter(l => l.status === 'Completed').length;
  const lessonCompletionPct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  // Mock schedule data for weekly display
  const mockWeeklySchedule = [
    { period: 'Period 1 (09:00 AM)', mon: 'CS301 (B.E. CSE)', tue: 'Lab Section A', wed: 'CS301 (B.E. CSE)', thu: 'No Period', fri: 'Syllabus Meeting' },
    { period: 'Period 2 (10:00 AM)', mon: 'No Period', tue: 'CS302 (B.E. CSE)', wed: 'No Period', thu: 'CS302 (B.E. CSE)', fri: 'CS301 (B.E. CSE)' },
    { period: 'Period 3 (11:15 AM)', mon: 'Advisory Hour', tue: 'No Period', wed: 'CS302 (B.E. CSE)', thu: 'CS301 (B.E. CSE)', fri: 'Lab Section B' },
    { period: 'Period 4 (02:00 PM)', mon: 'CS302 (B.E. CSE)', tue: 'CS301 (B.E. CSE)', wed: 'Office Hour', thu: 'No Period', fri: 'No Period' }
  ];

  return (
    <div className="page-shell">
      <Header title="Staff Detection Portal" />
      <div className="dashboard-layout staff-mgmt-grid">
        <Sidebar items={menuItems} />
        
        <main className="content-area staff-mgmt-main">
          
          <div className="staff-mgmt-header">
            <div>
              <span className="staff-mgmt-breadcrumb">Staff Admin Portal &gt; {tab.toUpperCase()}</span>
              <h1 className="staff-mgmt-title">Staff Detection & Management</h1>
              <p className="staff-mgmt-sub">
                Enterprise dashboard interface for presence monitoring, subject assignments, and qualifications.
              </p>
            </div>
            
            {tab === 'subjects' && !isPrincipal && !isStaff && (
              <button className="add-staff-btn" onClick={() => setIsAssignSubjectOpen(true)}>
                <span>+</span> Assign Subject Workload
              </button>
            )}
          </div>

          {/* ────────────────────────────────────────────────────────
              TAB 1: STAFF DIRECTORY
             ──────────────────────────────────────────────────────── */}
          {tab === 'directory' && (
            <div className="panel-container animate-fade-in">
              <div className="panel-filters-row">
                <div className="search-box-wrap">
                  <span className="search-icon">🔍</span>
                  <input
                    type="text"
                    className="filter-search"
                    placeholder="Search by Employee Code, Name, Email, Degree..."
                    value={search}
                    onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
                  />
                </div>
                
                <div className="filter-select-wrap">
                  <label>Department:</label>
                  <select value={filterDept} onChange={e => { setFilterDept(e.target.value); setCurrentPage(1); }}>
                    <option value="All">All Departments</option>
                    {deptList.map(d => (
                      <option key={d.id} value={d.code}>{d.code} - {d.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="table-responsive">
                <table className="staff-table">
                  <thead>
                    <tr>
                      <th>Employee Code</th>
                      <th>Staff Name</th>
                      <th>Department</th>
                      <th>Qualification</th>
                      <th>Experience</th>
                      <th>Email</th>
                      <th>Employment Type</th>
                      <th>Status Today</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentRecords.map(staff => (
                      <tr key={staff.id}>
                        <td className="st-id">{staff.employee_code}</td>
                        <td className="st-name">
                          <div className="st-avatar" style={{ backgroundColor: '#2563eb18', color: '#2563EB' }}>
                            {staff.full_name.split(' ').map(n=>n[0]).join('').replace('Dr.', '')}
                          </div>
                          <div>
                            <strong>{staff.full_name}</strong>
                          </div>
                        </td>
                        <td><span className="badge-dept">{staff.dept_code}</span></td>
                        <td>{staff.qualification}</td>
                        <td>{staff.experience}</td>
                        <td className="st-email">{staff.email}</td>
                        <td>{staff.employment_type}</td>
                        <td>
                          <span className={`status-pill ${staff.status.toLowerCase().replace(' ', '-')}`}>
                            {staff.status}
                          </span>
                        </td>
                        <td>
                          <div className="actions-btn-group">
                            <button className="action-btn-view" onClick={() => setSelectedStaffProfile(staff)}>
                              👁️ View
                            </button>
                            {!isPrincipal && (
                              <>
                                <button className="action-btn-edit" onClick={() => setEditingStaff(staff)}>
                                  ✏️ Edit
                                </button>
                                <button className="action-btn-delete" onClick={() => handleDeleteStaff(staff.id, staff.full_name)}>
                                  🗑️ Delete
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                    {currentRecords.length === 0 && (
                      <tr>
                        <td colSpan="9" className="table-empty">No matching staff records found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="pagination-wrap">
                  <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="pagination-btn">◀️ Previous</button>
                  <span className="pagination-label">Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong></span>
                  <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className="pagination-btn">Next ▶️</button>
                </div>
              )}
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 2: STAFF REGISTRATION (FORM PAGE)
             ──────────────────────────────────────────────────────── */}
          {tab === 'registration' && (
            <div className="panel-container animate-fade-in">
              <div className="registration-form-header">
                <h3>New Staff Entity Registration Form</h3>
                <p>Submit complete details below to register and auto-generate staff ID and default qualifications index.</p>
              </div>

              <form onSubmit={handleRegStaffSubmit} className="dept-add-form profile-edit-form">
                <div className="form-row">
                  <div className="form-group flex-1">
                    <label>Full Name</label>
                    <input type="text" placeholder="e.g. Dr. Priya Sharma" value={regName} onChange={e => setRegName(e.target.value)} required />
                  </div>
                  <div className="form-group flex-1">
                    <label>Employee Code</label>
                    <input type="text" placeholder="e.g. EMP009" value={regEmpCode} onChange={e => setRegEmpCode(e.target.value)} required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group flex-1">
                    <label>Contact Email</label>
                    <input type="email" placeholder="e.g. priya@kamp.edu" value={regEmail} onChange={e => setRegEmail(e.target.value)} required />
                  </div>
                  <div className="form-group flex-1">
                    <label>Mobile Number</label>
                    <input type="text" placeholder="e.g. +91 98765 00000" value={regContact} onChange={e => setRegContact(e.target.value)} required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group flex-1">
                    <label>Gender</label>
                    <select value={regGender} onChange={e => setRegGender(e.target.value)}>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group flex-1">
                    <label>Date of Birth</label>
                    <input type="date" value={regDob} onChange={e => setRegDob(e.target.value)} required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group flex-1">
                    <label>Allocated Department</label>
                    <select value={regDeptId} onChange={e => setRegDeptId(e.target.value)}>
                      {deptList.map(d => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group flex-1">
                    <label>Employment Type</label>
                    <select value={regEmpType} onChange={e => setRegEmpType(e.target.value)}>
                      <option value="Permanent">Permanent</option>
                      <option value="Contract">Contract</option>
                      <option value="Part-Time">Part-Time</option>
                      <option value="Guest Faculty">Guest Faculty</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group flex-1">
                    <label>Designation / Role</label>
                    <select value={regDesignation} onChange={e => setRegDesignation(e.target.value)}>
                      <option value="Professor">Professor</option>
                      <option value="Professor & HOD">Professor & HOD</option>
                      <option value="Associate Professor">Associate Professor</option>
                      <option value="Assistant Professor">Assistant Professor</option>
                      <option value="Lecturer">Lecturer</option>
                    </select>
                  </div>
                  <div className="form-group flex-1">
                    <label>Joining Date</label>
                    <input type="date" value={regJoiningDate} onChange={e => setRegJoiningDate(e.target.value)} required />
                  </div>
                </div>

                <div className="form-group">
                  <label>Home Address</label>
                  <textarea value={regAddress} onChange={e => setRegAddress(e.target.value)} rows="3" required placeholder="Permanent address details..." />
                </div>

                <div className="form-actions">
                  <button type="submit" className="alloc-submit-btn" disabled={isPrincipal}>
                    💾 Register New Faculty Profile
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 3: STAFF PROFILES (EXPLORER VIEW)
             ──────────────────────────────────────────────────────── */}
          {tab === 'profile' && (
            <div className="panel-container animate-fade-in">
              <div className="profile-selector-header">
                <h3>Staff Profiles Explorer</h3>
                <p>Select a staff profile below to inspect comprehensive credentials, workloads, and appraisals.</p>
              </div>

              <div className="profile-explorer-layout" style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '24px' }}>
                <div className="profiles-select-sidebar" style={{ borderRight: '1.5px solid #f1f0f9', paddingRight: '16px' }}>
                  <div className="profiles-side-list" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {staffList.filter(s => isHod ? s.dept_code === targetDeptCode : true).map(s => (
                      <div 
                        key={s.id} 
                        className={`profiles-side-item ${selectedStaffProfile?.id === s.id ? 'active' : ''}`}
                        onClick={() => setSelectedStaffProfile(s)}
                        style={{ padding: '10px 14px', borderRadius: '8px', cursor: 'pointer', background: selectedStaffProfile?.id === s.id ? '#eff6ff' : '#fcfcff', border: '1px solid #ede9f8' }}
                      >
                        <strong>{s.full_name}</strong>
                        <span style={{ display: 'block', fontSize: '0.72rem', color: '#6b6b9a' }}>{s.dept_code} - {s.employee_code}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="profiles-select-detail">
                  {selectedStaffProfile ? (
                    <div className="profiles-full-card animate-fade-in" style={{ padding: '10px' }}>
                      <div className="profiles-card-header" style={{ display: 'flex', alignItems: 'center', gap: '20px', borderBottom: '1.5px solid #f1f0f9', paddingBottom: '14px', marginBottom: '20px' }}>
                        <div className="st-avatar" style={{ width: 64, height: 64, fontSize: '1.5rem', background: '#2563eb18', color: '#2563EB' }}>
                          {selectedStaffProfile.full_name.split(' ').map(n=>n[0]).join('').replace('Dr.', '')}
                        </div>
                        <div>
                          <h2 style={{ margin: 0, color: '#2d1f5f' }}>{selectedStaffProfile.full_name}</h2>
                          <p style={{ margin: '4px 0', fontSize: '0.88rem', color: '#6b6b9a' }}>Employee Code: {selectedStaffProfile.employee_code} • {selectedStaffProfile.employment_type} Staff</p>
                          <span className="badge-dept">{selectedStaffProfile.dept_name}</span>
                        </div>
                      </div>

                      <div className="view-staff-body">
                        <div className="info-section">
                          <h4>Personal Information</h4>
                          <div className="info-display-list">
                            <div className="info-row"><span className="info-lbl">Gender:</span><span className="info-val">{selectedStaffProfile.gender}</span></div>
                            <div className="info-row"><span className="info-lbl">DOB:</span><span className="info-val">{selectedStaffProfile.dob || 'N/A'}</span></div>
                            <div className="info-row"><span className="info-lbl">Contact:</span><span className="info-val">{selectedStaffProfile.contact}</span></div>
                            <div className="info-row"><span className="info-lbl">Email:</span><span className="info-val">{selectedStaffProfile.email}</span></div>
                            <div className="info-row"><span className="info-lbl">Address:</span><span className="info-val">{selectedStaffProfile.address}</span></div>
                          </div>
                        </div>

                        <div className="info-section">
                          <h4>Qualifications & Experience</h4>
                          <div className="info-display-list">
                            <div className="info-row"><span className="info-lbl">Highest Degree:</span><span className="info-val">{selectedStaffProfile.qualification}</span></div>
                            <div className="info-row"><span className="info-lbl">Specialization:</span><span className="info-val">{selectedStaffProfile.specialization}</span></div>
                            <div className="info-row"><span className="info-lbl">University:</span><span className="info-val">{selectedStaffProfile.university}</span></div>
                            <div className="info-row"><span className="info-lbl">Passing Year:</span><span className="info-val">{selectedStaffProfile.passing_year}</span></div>
                            <div className="info-row"><span className="info-lbl">Experience:</span><span className="info-val">{selectedStaffProfile.experience}</span></div>
                          </div>
                        </div>

                        <div className="info-section" style={{ gridColumn: 'span 2' }}>
                          <h4>Workload Allocations</h4>
                          <div className="subjects-handling-list" style={{ marginTop: '10px' }}>
                            {subjectAllocs.filter(a => a.staff_id === selectedStaffProfile.id).map((sub, idx) => (
                              <div key={idx} className="subject-handling-item">
                                <span className="sub-badge-tag">{sub.subject_code}</span>
                                <div>
                                  <strong>{sub.subject_name}</strong> - Class: {sub.class} (Section {sub.section})
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="no-profile-selected" style={{ textAlign: 'center', padding: '60px 20px', color: '#8c8caa', fontStyle: 'italic' }}>
                      <span>👤</span>
                      <p>Select a staff name from the sidebar checklist list to view complete profiles.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 4: DEPARTMENT ALLOCATION
             ──────────────────────────────────────────────────────── */}
          {tab === 'allocation' && (
            <div className="panel-container animate-fade-in">
              <div className="allocation-layout">
                
                <div className="allocation-list-box">
                  <h3>Department Allocations</h3>
                  <div className="table-responsive">
                    <table className="staff-table">
                      <thead>
                        <tr>
                          <th>Code</th>
                          <th>Department Name</th>
                          <th>HOD</th>
                          <th>Active Staff Count</th>
                          <th>HOD Reassign</th>
                        </tr>
                      </thead>
                      <tbody>
                        {deptList.map(d => (
                          <tr key={d.id}>
                            <td><span className="badge-dept">{d.code}</span></td>
                            <td><strong>{d.name}</strong></td>
                            <td>{d.hod_name}</td>
                            <td><strong>{d.staff_count}</strong> teachers</td>
                            <td>
                              {!isPrincipal && (
                                <select 
                                  value={d.hod_id} 
                                  onChange={e => handleAssignHod(d.id, e.target.value)}
                                  className="hod-select"
                                >
                                  {staffList.filter(s => s.department_id === d.id).map(s => (
                                    <option key={s.id} value={s.id}>{s.full_name}</option>
                                  ))}
                                </select>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {!isPrincipal && (
                  <div className="allocation-form-box">
                    <h3>Re-allocate Faculty Members</h3>
                    <p className="alloc-desc">Transfer staff from one department to another.</p>
                    
                    <div className="transfer-alloc-form">
                      <div className="form-group">
                        <label className="form-label">Select Staff Profile</label>
                        <select 
                          className="form-input form-select"
                          value={allocTeacherId}
                          onChange={e => setAllocTeacherId(e.target.value)}
                        >
                          {staffList.map(s => (
                            <option key={s.id} value={s.id}>{s.employee_code} - {s.full_name}</option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label className="form-label">New Department Assignment</label>
                        <select 
                          className="form-input form-select"
                          onChange={e => handleReallocateStaff(allocTeacherId, e.target.value)}
                        >
                          <option value="">-- Select Destination --</option>
                          {deptList.map(d => (
                            <option key={d.id} value={d.id}>{d.name} ({d.code})</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 5: SUBJECT ALLOCATION
             ──────────────────────────────────────────────────────── */}
          {tab === 'subjects' && (
            <div className="panel-container animate-fade-in">
              <div className="allocation-layout">
                
                <div className="allocation-list-box">
                  <h3>Subject Allocation Roster</h3>
                  <div className="table-responsive">
                    <table className="staff-table">
                      <thead>
                        <tr>
                          <th>Teacher</th>
                          <th>Dept</th>
                          <th>Subject Code</th>
                          <th>Subject Name</th>
                          <th>Class</th>
                          <th>Section</th>
                          <th>Year</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {subjectAllocs.map(a => (
                          <tr key={a.id}>
                            <td><strong>{a.staff_name}</strong></td>
                            <td><span className="badge-dept">{a.department_code}</span></td>
                            <td><span className="badge-dept" style={{ background: '#ede9ff', color: '#5B0AA8' }}>{a.subject_code}</span></td>
                            <td>{a.subject_name}</td>
                            <td>{a.class}</td>
                            <td>{a.section}</td>
                            <td>{a.academic_year}</td>
                            <td>
                              {!isPrincipal && (
                                <button className="action-btn-delete" onClick={() => handleDeleteAllocation(a.id)}>
                                  Remove
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {!isPrincipal && (
                  <div className="allocation-form-box">
                    <h3>Assign Subject to Staff</h3>
                    <form onSubmit={handleAssignSubjectSubmit} className="transfer-alloc-form">
                      <div className="form-group">
                        <label>Select Teacher</label>
                        <select className="form-input form-select" value={allocTeacherId} onChange={e => setAllocTeacherId(e.target.value)}>
                          {staffList.map(s => (
                            <option key={s.id} value={s.id}>{s.full_name} ({s.dept_code})</option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Select Subject</label>
                        <select className="form-input form-select" value={allocSubjectId} onChange={e => setAllocSubjectId(e.target.value)}>
                          {subjectsList.map(sub => (
                            <option key={sub.id} value={sub.id}>{sub.code} - {sub.name}</option>
                          ))}
                        </select>
                      </div>

                      <div className="form-row">
                        <div className="form-group flex-1">
                          <label>Class</label>
                          <input type="text" className="form-input" value={allocClass} onChange={e => setAllocClass(e.target.value)} required />
                        </div>
                        <div className="form-group flex-1">
                          <label>Section</label>
                          <input type="text" className="form-input" value={allocSection} onChange={e => setAllocSection(e.target.value)} required />
                        </div>
                      </div>

                      <button type="submit" className="alloc-submit-btn">Assign Workload</button>
                    </form>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 6: LESSON ASSIGNMENT
             ──────────────────────────────────────────────────────── */}
          {tab === 'lessons' && (
            <div className="panel-container animate-fade-in">
              <div className="allocation-layout">
                
                <div className="allocation-list-box">
                  <h3>Lesson Assignment Progress ({lessonCompletionPct}% Completed)</h3>
                  <div className="table-responsive">
                    <table className="staff-table">
                      <thead>
                        <tr>
                          <th>Subject</th>
                          <th>Lesson Name</th>
                          <th>Topic</th>
                          <th>Class</th>
                          <th>Status</th>
                          <th>Toggle Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {lessonsList.map(l => {
                          const subject = subjectsList.find(s => s.id === l.subject_id) || {};
                          return (
                            <tr key={l.id}>
                              <td><strong>{subject.name} ({subject.code})</strong></td>
                              <td>{l.name}</td>
                              <td>{l.topic}</td>
                              <td>{l.class || 'B.E. CSE'} - {l.section || 'A'}</td>
                              <td>
                                <span className={`status-pill ${l.status === 'Completed' ? 'present' : 'absent'}`}>
                                  {l.status}
                                </span>
                              </td>
                              <td>
                                {!isPrincipal && (
                                  <select 
                                    value={l.status} 
                                    onChange={e => handleUpdateLessonStatus(l.id, e.target.value)}
                                    style={{ padding: '4px', borderRadius: '4px' }}
                                  >
                                    <option value="Pending">Pending</option>
                                    <option value="Completed">Completed</option>
                                  </select>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {!isPrincipal && (
                  <div className="allocation-form-box">
                    <h3>Assign New Syllabus Lesson</h3>
                    <form onSubmit={handleAssignLessonSubmit} className="transfer-alloc-form">
                      <div className="form-group">
                        <label>Select Subject</label>
                        <select className="form-input form-select" value={lesSubjectId} onChange={e => setLesSubjectId(e.target.value)}>
                          {subjectsList.map(sub => (
                            <option key={sub.id} value={sub.id}>{sub.code} - {sub.name}</option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Lesson Name</label>
                        <input type="text" className="form-input" placeholder="e.g. Dynamic Programming" value={lesName} onChange={e => setLesName(e.target.value)} required />
                      </div>

                      <div className="form-group">
                        <label>Topic Detail</label>
                        <input type="text" className="form-input" placeholder="e.g. Memoization & Knapsack" value={lesTopic} onChange={e => setLesTopic(e.target.value)} required />
                      </div>

                      <div className="form-row">
                        <div className="form-group flex-1">
                          <label>Week Number</label>
                          <input type="number" className="form-input" min="1" max="16" value={lesWeek} onChange={e => setLesWeek(e.target.value)} required />
                        </div>
                        <div className="form-group flex-1">
                          <label>Schedule Slot</label>
                          <input type="text" className="form-input" placeholder="e.g. Mon 09:00 AM" value={lesSchedule} onChange={e => setLesSchedule(e.target.value)} required />
                        </div>
                      </div>

                      <button type="submit" className="alloc-submit-btn">Assign Syllabus Lesson</button>
                    </form>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 7: QUALIFICATION RECORDS
             ──────────────────────────────────────────────────────── */}
          {tab === 'qualifications' && (
            <div className="panel-container animate-fade-in">
              <div className="panel-filters-row">
                <div className="filter-select-wrap">
                  <label>Degree Filter:</label>
                  <select value={filterDegree} onChange={e => setFilterDegree(e.target.value)}>
                    <option value="All">All Degrees</option>
                    <option value="Ph.D.">Ph.D.</option>
                    <option value="M.Tech.">M.Tech.</option>
                    <option value="M.S.">M.S.</option>
                  </select>
                </div>
                <div className="filter-select-wrap">
                  <label>Experience Filter:</label>
                  <select value={filterExp} onChange={e => setFilterExp(e.target.value)}>
                    <option value="All">All Experience</option>
                    <option value="junior">Junior (&lt; 10 years)</option>
                    <option value="senior">Senior (&gt;= 10 years)</option>
                  </select>
                </div>
              </div>

              <div className="table-responsive">
                <table className="staff-table">
                  <thead>
                    <tr>
                      <th>Staff Name</th>
                      <th>Highest Qualification</th>
                      <th>Conferring Board / University</th>
                      <th>Passing Year</th>
                      <th>Certifications</th>
                      <th>Teaching Experience</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStaffList.map(s => (
                      <tr key={s.id}>
                        <td><strong>{s.full_name}</strong></td>
                        <td>{s.qualification}</td>
                        <td>{s.university}</td>
                        <td>{s.passing_year}</td>
                        <td>
                          <div className="cert-tags">
                            {s.certifications.split(',').map((cert, idx) => (
                              <span key={idx} className="cert-tag">{cert.trim()}</span>
                            ))}
                          </div>
                        </td>
                        <td><strong>{s.experience}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 8: ATTENDANCE TRACKING
             ──────────────────────────────────────────────────────── */}
          {tab === 'attendance' && (
            <div className="panel-container animate-fade-in">
              <div className="attendance-section-box">
                <h3>Daily Check-in Logs</h3>
                <div className="table-responsive">
                  <table className="staff-table">
                    <thead>
                      <tr>
                        <th>Employee</th>
                        <th>Status</th>
                        <th>Timestamp</th>
                        <th>Verification Type</th>
                      </tr>
                    </thead>
                    <tbody>
                      {staffList.map(s => (
                        <tr key={s.id}>
                          <td><strong>{s.full_name}</strong></td>
                          <td>
                            <span className={`status-pill ${s.status.toLowerCase().replace(' ', '-')}`}>
                              {s.status}
                            </span>
                          </td>
                          <td>{s.status === 'Present' || s.status === 'Late' ? s.check_in_time : '--'}</td>
                          <td>{s.status === 'Present' || s.status === 'Late' ? s.check_in_type : 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="attendance-section-box" style={{ marginTop: '28px' }}>
                <h3>Staff Attendance Calendar (June 2026)</h3>
                <div className="calendar-controls-row">
                  <div className="control-group">
                    <label>Select Staff Member:</label>
                    <select value={calendarStaffId} onChange={e => setCalendarStaffId(e.target.value)}>
                      {staffList.map(s => (
                        <option key={s.id} value={s.id}>{s.full_name} ({s.dept_code})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="calendar-grid">
                  {getCalendarDays().map(day => (
                    <div key={day.day} className={`calendar-day-box ${day.status.toLowerCase().replace(' ', '-')}`}>
                      <span className="day-number">{day.day}</span>
                      <span className="day-status">{day.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 9: PRESENCE MONITORING (BIOMETRIC scanner)
             ──────────────────────────────────────────────────────── */}
          {tab === 'presence' && (
            <div className="panel-container animate-fade-in">
              <div className="scanner-layout">
                
                <div className="scanner-view-box">
                  <div className="scanner-camera-lens">
                    <div className={`scan-laser-line ${isScanning ? 'scanning' : ''}`}></div>
                    <div className={`scanner-grid-overlay ${isScanning ? 'active' : ''}`}></div>
                    
                    <div className="focus-corner top-left"></div>
                    <div className="focus-corner top-right"></div>
                    <div className="focus-corner bottom-left"></div>
                    <div className="focus-corner bottom-right"></div>
                    
                    {isScanning ? (
                      <div className="scanning-indicator-box">
                        <div className="spinner-circular"></div>
                        <span>IDENTIFYING FACIAL BIOMETRIC LOGS ({scanProgress}%)</span>
                      </div>
                    ) : scannedPerson ? (
                      <div className="scan-matched-overlay animate-pop-in">
                        <div className="biometric-match-badge">BIOMETRIC LOGGED</div>
                        <div className="matched-person-card">
                          <div className="matched-avatar">
                            {scannedPerson.full_name.split(' ').map(n=>n[0]).join('').replace('Dr.', '')}
                          </div>
                          <h4>{scannedPerson.full_name}</h4>
                          <p>{scannedPerson.employee_code} ({scannedPerson.dept_code})</p>
                          <div className="match-pct">Match Index: 99.9%</div>
                        </div>
                      </div>
                    ) : (
                      <div className="scanner-idle-placeholder">
                        <span style={{ fontSize: '3rem' }}>👁️</span>
                        <p>Camera Standby Node</p>
                      </div>
                    )}
                  </div>

                  <div className="scanner-controls">
                    <button 
                      className={`scanner-trigger-btn ${isScanning ? 'disabled' : ''}`}
                      onClick={handleScanStart}
                      disabled={isScanning}
                    >
                      {isScanning ? 'Scanning mesh...' : 'Trigger Smart Presence Detector'}
                    </button>
                  </div>
                </div>

                <div className="scanner-info-panel">
                  <h3>Presence Monitoring Dashboard</h3>
                  <div className="scanner-status-banner">
                    <div className="status-indicator-dot pulsing"></div>
                    <span>Access control feed synchronized</span>
                  </div>

                  <div className="scanner-log-messages">
                    <p className="log-msg font-code">&gt; {scanMessage}</p>
                  </div>

                  <div className="scanner-recent-scans">
                    <h4>Smart Presence Tracker</h4>
                    <div className="recent-scans-list">
                      {staffList.slice(0, 4).map((s, idx) => (
                        <div key={idx} className="recent-scan-item" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                          <span><strong>{s.full_name}</strong></span>
                          <span className={`status-pill ${s.status.toLowerCase().replace(' ', '-')}`}>{s.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 10: LEAVE MANAGEMENT
             ──────────────────────────────────────────────────────── */}
          {tab === 'leave' && (
            <div className="panel-container animate-fade-in">
              {isStaff ? (
                <div className="staff-leaves-layout">
                  <h3>My Leave Balances</h3>
                  <div className="leave-balances-grid">
                    <div className="balance-card">
                      <h4>Casual Leave</h4>
                      <p>8 / 12 Left</p>
                    </div>
                    <div className="balance-card">
                      <h4>Sick Leave</h4>
                      <p>8 / 10 Left</p>
                    </div>
                    <div className="balance-card">
                      <h4>Earned Leave</h4>
                      <p>14 / 15 Left</p>
                    </div>
                  </div>

                  <div className="leave-staff-split">
                    <div className="leave-apply-form-box">
                      <h4>Apply for Leave</h4>
                      <form onSubmit={handleApplyLeaveSubmit} className="dept-add-form">
                        <div className="form-group">
                          <label>Leave Type</label>
                          <select value={applyLeaveType} onChange={e => setApplyLeaveType(e.target.value)}>
                            <option value="Casual Leave">Casual Leave</option>
                            <option value="Sick Leave">Sick Leave</option>
                            <option value="Earned Leave">Earned Leave</option>
                            <option value="Special Leave">Special Leave</option>
                          </select>
                        </div>
                        <div className="form-row">
                          <div className="form-group flex-1">
                            <label>Start Date</label>
                            <input type="date" value={applyStartDate} onChange={e => setApplyStartDate(e.target.value)} required />
                          </div>
                          <div className="form-group flex-1">
                            <label>End Date</label>
                            <input type="date" value={applyEndDate} onChange={e => setApplyEndDate(e.target.value)} required />
                          </div>
                        </div>
                        <div className="form-group">
                          <label>Reason</label>
                          <textarea value={applyReason} onChange={e => setApplyReason(e.target.value)} rows="2" required />
                        </div>
                        <button type="submit" className="alloc-submit-btn">Apply</button>
                      </form>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="leave-requests-layout">
                  <h3>Leave Requests Inbox</h3>
                  <div className="leave-requests-grid">
                    {leavesList.map(req => {
                      const staff = staffList.find(s => s.id === req.staff_id) || {};
                      return (
                        <div key={req.id} className={`leave-card-item ${req.status.toLowerCase()}`}>
                          <div className="leave-card-header">
                            <div>
                              <h4>{staff.full_name} ({staff.dept_code})</h4>
                              <span className="leave-type-badge">{req.leave_type}</span>
                            </div>
                            <span className={`leave-status-tag ${req.status.toLowerCase()}`}>{req.status}</span>
                          </div>

                          <div className="leave-card-body">
                            <p><strong>Dates:</strong> {req.start_date} to {req.end_date}</p>
                            <p><strong>Reason:</strong> {req.reason}</p>
                          </div>

                          {req.status === 'Pending' && !isPrincipal && (
                            <div className="leave-card-actions">
                              <button className="reject-btn" onClick={() => handleLeaveApproval(req.id, 'Rejected')}>Reject</button>
                              <button className="approve-btn" onClick={() => handleLeaveApproval(req.id, 'Approved')}>Approve</button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 11: STAFF SCHEDULE (TIMETABLE WEEKLY GRID)
             ──────────────────────────────────────────────────────── */}
          {tab === 'schedule' && (
            <div className="panel-container animate-fade-in">
              <div className="schedule-header">
                <h3>Weekly Timetable Period Schedule</h3>
                <p>Displaying period schedules from Monday to Friday for designated classes.</p>
              </div>

              <div className="table-responsive">
                <table className="staff-table" style={{ marginTop: '14px' }}>
                  <thead>
                    <tr>
                      <th>Period Time Slot</th>
                      <th>Monday</th>
                      <th>Tuesday</th>
                      <th>Wednesday</th>
                      <th>Thursday</th>
                      <th>Friday</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockWeeklySchedule.map((row, idx) => (
                      <tr key={idx}>
                        <td><strong>{row.period}</strong></td>
                        <td><span className="badge-dept" style={{ background: '#eff6ff', color: '#2563EB' }}>{row.mon}</span></td>
                        <td><span className="badge-dept" style={{ background: '#f5f3ff', color: '#7c3aed' }}>{row.tue}</span></td>
                        <td><span className="badge-dept" style={{ background: '#eff6ff', color: '#2563EB' }}>{row.wed}</span></td>
                        <td><span className="badge-dept" style={{ background: '#fcfcff', color: '#6b6b9a' }}>{row.thu}</span></td>
                        <td><span className="badge-dept" style={{ background: '#e2fbe8', color: '#16a34a' }}>{row.fri}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 12: PERFORMANCE REPORTS
             ──────────────────────────────────────────────────────── */}
          {tab === 'performance' && (
            <div className="panel-container animate-fade-in">
              <h3 className="section-subtitle">Teaching Appraisal Scorecards</h3>
              <div className="performance-grid">
                {ratings.map((rate, idx) => (
                  <div key={idx} className="performance-card">
                    <div className="perf-header">
                      <h4>{rate.name}</h4>
                      <div className="perf-rating">
                        <span className="star-icon">⭐</span>
                        <span className="rating-val">{rate.rating} / 5.0</span>
                      </div>
                    </div>
                    <div className="perf-body">
                      <p className="perf-feedback">&ldquo;{rate.feedback}&rdquo;</p>
                      <div className="perf-meta">
                        <span>Academic Review Index</span>
                        <strong>{rate.reviews} student reviews logged</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 13: ANALYTICS (EXPORTS AND GRAPHS)
             ──────────────────────────────────────────────────────── */}
          {tab === 'analytics' && (
            <div className="panel-container animate-fade-in">
              <div className="reports-layout">
                <div className="report-card-item">
                  <h4>Staff List & Roster CSV</h4>
                  <p>Contains Employee Codes, designations, email credentials, and employment type mappings.</p>
                  <button className="btn-report-download" onClick={() => handleExportReport('qualifications')}>
                    Export CSV Report
                  </button>
                </div>
                
                <div className="report-card-item">
                  <h4>Staff Daily Attendance logs</h4>
                  <p>Daily biometric scanner access logs, entry times, and scanner validation accuracy records.</p>
                  <button className="btn-report-download" onClick={() => handleExportReport('attendance')}>
                    Export CSV Report
                  </button>
                </div>

                <div className="report-card-item">
                  <h4>Workloads Assignment Report</h4>
                  <p>Class workload mapping, syllabus lesson assignments, and department codes audit ledger.</p>
                  <button className="btn-report-download" onClick={() => handleExportReport('subjects')}>
                    Export CSV Report
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 14: NOTIFICATIONS LIST
             ──────────────────────────────────────────────────────── */}
          {tab === 'notifications' && (
            <div className="panel-container animate-fade-in">
              <div className="notifications-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1.5px solid #f1f0f9', paddingBottom: '12px', marginBottom: '20px' }}>
                <h3>Alerts & System Notifications</h3>
                <button className="pagination-btn" onClick={handleMarkAllNotificationsRead}>Mark All as Read</button>
              </div>

              <div className="notifications-listing" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {notificationsList.map(n => (
                  <div 
                    key={n.id} 
                    className="notification-item-card"
                    style={{ padding: '14px', borderRadius: '12px', border: '1.5px solid #ede9f8', background: n.is_read ? '#fcfcff' : '#eff6ff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <div>
                      <span className="badge-dept" style={{ background: '#eff6ff', color: '#2563EB', marginRight: '10px' }}>{n.type}</span>
                      <span style={{ fontSize: '0.88rem', color: '#2d1f5f', fontWeight: n.is_read ? 500 : 700 }}>{n.message}</span>
                    </div>
                    <span style={{ fontSize: '0.74rem', color: '#8c8caa' }}>{new Date(n.created_at || '2026-06-05').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 15: DOCUMENTS REPOSITORY
             ──────────────────────────────────────────────────────── */}
          {tab === 'documents' && (
            <div className="panel-container animate-fade-in">
              <h3>Secure Documents Repository</h3>
              <p>Upload, store, and download teacher contract agreements, doctoral thesis PDFs, or conference papers.</p>
              
              <div className="docs-list" style={{ marginTop: '20px' }}>
                {['Joining_Letter_EMP001.pdf', 'Doctoral_Degree_Sharma.pdf', 'IEEE_Conference_IT_Audit.pdf'].map((docName, idx) => (
                  <div key={idx} className="doc-item">
                    <span className="doc-icon">📄</span>
                    <div className="doc-info-wrap">
                      <span className="doc-name">{docName}</span>
                      <span className="doc-size">PDF Document • 2.5 MB</span>
                    </div>
                    <button className="doc-download-btn" onClick={() => alert(`Downloading ${docName} from secure database...`)}>⬇️</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 16: GENERAL SETTINGS
             ──────────────────────────────────────────────────────── */}
          {tab === 'settings' && (
            <div className="panel-container animate-fade-in">
              <h3>General Portal Configurations</h3>
              
              <div className="settings-options-list" style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
                <div className="setting-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f0f9', paddingBottom: '12px' }}>
                  <div>
                    <strong>Toggle Dark Theme Support</strong>
                    <p style={{ margin: '4px 0 0 0', fontSize: '0.82rem', color: '#6b6b9a' }}>Switch between Light and Dark visual theme stylesheet layouts.</p>
                  </div>
                  <button className="pagination-btn" onClick={toggleTheme}>
                    {isDarkMode ? '🌞 Light Mode' : '🌙 Dark Mode'}
                  </button>
                </div>

                <div className="setting-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f0f9', paddingBottom: '12px' }}>
                  <div>
                    <strong>Biometric Mesh Calibration</strong>
                    <p style={{ margin: '4px 0 0 0', fontSize: '0.82rem', color: '#6b6b9a' }}>Recalibrate the local camera feed landmarks and descriptors parameters.</p>
                  </div>
                  <button className="pagination-btn" onClick={() => alert('Biometric parameters recalibrated successfully.')}>Run Calibrator</button>
                </div>
              </div>
            </div>
          )}

          {/* ────────────────────────────────────────────────────────
              TAB 17: BRANDING & LOGOS SHOWCASE
             ──────────────────────────────────────────────────────── */}
          {tab === 'branding' && (
            <LogoBrandingPanel />
          )}

        </main>
      </div>

      {/* ── View Detail Profile Card Modal ── */}
      {selectedStaffProfile && tab !== 'profile' && (
        <div className="dept-modal-overlay" onClick={() => setSelectedStaffProfile(null)}>
          <div className="dept-modal-content view-staff-modal" onClick={e => e.stopPropagation()}>
            <button className="dept-modal-close" onClick={() => setSelectedStaffProfile(null)}>&times;</button>
            <div className="view-staff-header">
              <div className="st-avatar" style={{ width: 64, height: 64, fontSize: '1.5rem', background: '#2563eb18', color: '#2563EB' }}>
                {selectedStaffProfile.full_name.split(' ').map(n=>n[0]).join('').replace('Dr.', '')}
              </div>
              <div>
                <h2>{selectedStaffProfile.full_name}</h2>
                <p>Employee Code: {selectedStaffProfile.employee_code} • {selectedStaffProfile.employment_type} Faculty</p>
                <span className="badge-dept">{selectedStaffProfile.dept_name}</span>
              </div>
            </div>

            <div className="view-staff-body">
              <div className="info-section">
                <h3>Personal Information</h3>
                <div className="info-display-list">
                  <div className="info-row"><span className="info-lbl">Gender:</span><span className="info-val">{selectedStaffProfile.gender}</span></div>
                  <div className="info-row"><span className="info-lbl">DOB:</span><span className="info-val">{selectedStaffProfile.dob || 'N/A'}</span></div>
                  <div className="info-row"><span className="info-lbl">Contact:</span><span className="info-val">{selectedStaffProfile.contact}</span></div>
                  <div className="info-row"><span className="info-lbl">Email:</span><span className="info-val">{selectedStaffProfile.email}</span></div>
                  <div className="info-row"><span className="info-lbl">Address:</span><span className="info-val">{selectedStaffProfile.address}</span></div>
                </div>
              </div>

              <div className="info-section">
                <h3>Qualifications</h3>
                <div className="info-display-list">
                  <div className="info-row"><span className="info-lbl">Degree:</span><span className="info-val">{selectedStaffProfile.qualification}</span></div>
                  <div className="info-row"><span className="info-lbl">Specialization:</span><span className="info-val">{selectedStaffProfile.specialization}</span></div>
                  <div className="info-row"><span className="info-lbl">University:</span><span className="info-val">{selectedStaffProfile.university}</span></div>
                  <div className="info-row"><span className="info-lbl">Passing Year:</span><span className="info-val">{selectedStaffProfile.passing_year}</span></div>
                  <div className="info-row"><span className="info-lbl">Experience:</span><span className="info-val">{selectedStaffProfile.experience}</span></div>
                </div>
              </div>
            </div>
            
            <div className="form-actions" style={{ marginTop: '20px' }}>
              <button className="btn-secondary" onClick={() => setSelectedStaffProfile(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Edit Staff Profile Modal ── */}
      {editingStaff && (
        <div className="dept-modal-overlay" onClick={() => setEditingStaff(null)}>
          <div className="dept-modal-content dept-modal-add" onClick={e => e.stopPropagation()}>
            <button className="dept-modal-close" onClick={() => setEditingStaff(null)}>&times;</button>
            <div className="dept-modal-header-simple">
              <h2 className="dept-modal-title">Edit Staff Profile & Qualifications</h2>
              <p className="dept-modal-sub">Modify details for: {editingStaff.full_name} ({editingStaff.employee_code})</p>
            </div>
            <form onSubmit={handleEditStaffSubmit} className="dept-add-form">
              <div className="form-row">
                <div className="form-group flex-1">
                  <label>Full Name</label>
                  <input type="text" className="form-input" value={editingStaff.full_name} onChange={e => setEditingStaff({...editingStaff, full_name: e.target.value})} required />
                </div>
                <div className="form-group flex-1">
                  <label>Contact Number</label>
                  <input type="text" className="form-input" value={editingStaff.contact} onChange={e => setEditingStaff({...editingStaff, contact: e.target.value})} required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label>Employment Type</label>
                  <select className="form-input" value={editingStaff.employment_type} onChange={e => setEditingStaff({...editingStaff, employment_type: e.target.value})}>
                    <option value="Permanent">Permanent</option>
                    <option value="Contract">Contract</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Guest Faculty">Guest Faculty</option>
                  </select>
                </div>
                <div className="form-group flex-1">
                  <label>Department</label>
                  <select className="form-input" value={editingStaff.department_id} onChange={e => setEditingStaff({...editingStaff, department_id: e.target.value})}>
                    {deptList.map(d => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label>Specialization</label>
                  <input type="text" className="form-input" value={editingStaff.specialization || ''} onChange={e => setEditingStaff({...editingStaff, specialization: e.target.value})} required />
                </div>
                <div className="form-group flex-1">
                  <label>Experience (Years)</label>
                  <input type="number" className="form-input" value={editingStaff.experience_years || 0} onChange={e => setEditingStaff({...editingStaff, experience_years: e.target.value})} required />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setEditingStaff(null)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
