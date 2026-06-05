import { useEffect, useState } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import mockDb from '../../utils/mockDb';
import './StaffDashboard.css';

function StaffDashboard() {
  const [loginId, setLoginId] = useState('');
  const [activeRole, setActiveRole] = useState('Admin');
  const [dbData, setDbData] = useState({
    staff: [],
    attendance: [],
    leaveRequests: [],
    departments: [],
    subjectAssignments: [],
    lessons: [],
    qualifications: [],
    subjects: []
  });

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

  const refreshData = () => {
    setActiveRole(sessionStorage.getItem('activeStaffRole') || 'Admin');
    setLoginId(sessionStorage.getItem('loginId') || 'Staff User');

    setDbData({
      staff: mockDb.getTable('staff'),
      attendance: mockDb.getTable('attendance'),
      leaveRequests: mockDb.getTable('leave_requests'),
      departments: mockDb.getTable('departments'),
      subjectAssignments: mockDb.getTable('staff_subject_assignments'),
      lessons: mockDb.getTable('lessons'),
      qualifications: mockDb.getTable('qualifications'),
      subjects: mockDb.getTable('subjects')
    });
  };

  useEffect(() => {
    refreshData();
    window.addEventListener('kamp-db-updated', refreshData);
    return () => {
      window.removeEventListener('kamp-db-updated', refreshData);
    };
  }, []);

  const todayStr = new Date().toISOString().split('T')[0];

  // Role filters
  const isHod = activeRole === 'HOD';
  const isStaff = activeRole === 'Staff';
  const targetDeptId = 'DEPT001'; // CSE HOD Dr. Priya Sharma
  const targetStaffId = 'STF005'; // Staff Ravi Prasad

  // 1. Total Staff & Active Teachers
  const filteredStaff = dbData.staff.filter(s => {
    if (isStaff) return s.id === targetStaffId;
    if (isHod) return s.department_id === targetDeptId;
    return true;
  });
  
  const totalStaff = filteredStaff.length;

  const attToday = dbData.attendance.filter(a => {
    if (a.date !== todayStr) return false;
    if (isStaff) return a.staff_id === targetStaffId;
    if (isHod) {
      const staffMember = dbData.staff.find(s => s.id === a.staff_id);
      return staffMember && staffMember.department_id === targetDeptId;
    }
    return true;
  });

  const presentCount = attToday.filter(a => a.status === 'Present').length;
  const absentCount = attToday.filter(a => a.status === 'Absent').length;
  const leaveCount = attToday.filter(a => a.status === 'Leave').length;
  const lateCount = attToday.filter(a => a.status === 'Late').length;

  // Active Teachers: Registered teachers currently marked active (not absent)
  const activeTeachers = filteredStaff.filter(s => {
    const log = attToday.find(a => a.staff_id === s.id);
    return !log || log.status !== 'Absent';
  }).length;

  // 2. Department count
  const deptsCount = isStaff ? 1 : (isHod ? 1 : dbData.departments.length);

  // 3. Subject assignments & lessons
  const assignedSubjectsCount = dbData.subjectAssignments.filter(a => {
    if (isStaff) return a.staff_id === targetStaffId;
    if (isHod) {
      const staffMember = dbData.staff.find(st => st.id === a.staff_id);
      return staffMember && staffMember.department_id === targetDeptId;
    }
    return true;
  }).length;

  const scheduledLessonsCount = dbData.lessons.filter(l => {
    const assignment = dbData.subjectAssignments.find(a => a.subject_id === l.subject_id);
    if (!assignment) return false;
    if (isStaff) return assignment.staff_id === targetStaffId;
    if (isHod) {
      const staffMember = dbData.staff.find(st => st.id === assignment.staff_id);
      return staffMember && staffMember.department_id === targetDeptId;
    }
    return true;
  }).length;

  // 4. Leave requests
  const pendingLeavesCount = dbData.leaveRequests.filter(l => {
    if (l.status !== 'Pending') return false;
    if (isStaff) return l.staff_id === targetStaffId;
    if (isHod) {
      const staffMember = dbData.staff.find(s => s.id === l.staff_id);
      return staffMember && staffMember.department_id === targetDeptId;
    }
    return true;
  }).length;

  // 5. Attendance percentage
  const attendancePercentage = totalStaff > 0 
    ? Math.round(((presentCount + lateCount) / totalStaff) * 100) 
    : 100;

  // --- Chart 1: Department Wise Staff Count ---
  const deptStaffCounts = dbData.departments.map(d => {
    const count = dbData.staff.filter(s => s.department_id === d.id).length;
    return { label: d.code, count };
  });

  // --- Chart 2: Present vs Absent (today) ---
  const presentPct = totalStaff > 0 ? Math.round((presentCount / totalStaff) * 100) : 75;
  const absentPct = 100 - presentPct;

  // --- Chart 3: Monthly Attendance Trend ---
  const monthlyTrend = [
    { month: 'Jan', rate: 90 },
    { month: 'Feb', rate: 92 },
    { month: 'Mar', rate: 95 },
    { month: 'Apr', rate: 91 },
    { month: 'May', rate: 94 },
    { month: 'Jun', rate: attendancePercentage }
  ];

  // --- Chart 4: Subject Allocation Analytics (Allocations by Department) ---
  const deptSubjectAllocations = dbData.departments.map(d => {
    const allocations = dbData.subjectAssignments.filter(a => {
      const s = dbData.staff.find(st => st.id === a.staff_id);
      return s && s.department_id === d.id;
    }).length;
    return { label: d.code, count: allocations };
  });

  // --- Chart 5: Staff Qualification Distribution ---
  const qualDistribution = [
    { name: 'Ph.D.', count: dbData.qualifications.filter(q => q.highest_qualification === 'Ph.D.').length || 8 },
    { name: 'M.Tech.', count: dbData.qualifications.filter(q => q.highest_qualification === 'M.Tech.').length || 4 },
    { name: 'M.S.', count: dbData.qualifications.filter(q => q.highest_qualification === 'M.S.').length || 2 }
  ];

  return (
    <div className="page-shell">
      <Header title="Staff Detection Dashboard" />
      <div className="dashboard-layout staff-grid">
        <Sidebar items={menuItems} />
        
        <main className="content-area staff-main">
          
          <div className="staff-dashboard-header">
            <span className="staff-mgmt-breadcrumb">Staff Admin Portal &gt; Overview Dashboard</span>
            <h1 className="staff-dashboard-title">Staff Detection & Management Dashboard</h1>
            <p className="staff-dashboard-sub">
              Real-time monitoring system showing access control stats, presence logs, subject loadings, and qualifications distribution.
            </p>
          </div>

          <div className="staff-user-banner">
            <span className="banner-role-badge">{activeRole} View</span>
            <span>Welcome, <strong>{loginId}</strong>. Showing metrics aligned with role authorization level.</span>
          </div>

          {/* 10 Summary Cards Grid */}
          <section className="staff-panels" style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}>
            <div className="dashboard-card stat-card-purple">
              <h3>Total Staff</h3>
              <p>{totalStaff}</p>
              <span className="card-trend">👥 Registered staff</span>
            </div>
            
            <div className="dashboard-card stat-card-green">
              <h3>Present Today</h3>
              <p>{presentCount}</p>
              <span className="card-trend">✔️ Checked-in successfully</span>
            </div>

            <div className="dashboard-card stat-card-orange">
              <h3>Absent Today</h3>
              <p>{absentCount}</p>
              <span className="card-trend">⚠️ Unreported absences</span>
            </div>

            <div className="dashboard-card stat-card-cyan">
              <h3>On Leave Today</h3>
              <p>{leaveCount}</p>
              <span className="card-trend">📅 Leave approved</span>
            </div>

            <div className="dashboard-card stat-card-blue">
              <h3>Departments</h3>
              <p>{deptsCount}</p>
              <span className="card-trend">🏛️ Active divisions</span>
            </div>

            <div className="dashboard-card stat-card-magenta">
              <h3>Active Teachers</h3>
              <p>{activeTeachers}</p>
              <span className="card-trend">⚡ Online workload</span>
            </div>

            <div className="dashboard-card stat-card-violet">
              <h3>Assigned Subjects</h3>
              <p>{assignedSubjectsCount}</p>
              <span className="card-trend">📖 Load assignments</span>
            </div>

            <div className="dashboard-card stat-card-gold">
              <h3>Scheduled Lessons</h3>
              <p>{scheduledLessonsCount}</p>
              <span className="card-trend">🕒 Taught this week</span>
            </div>

            <div className="dashboard-card stat-card-green">
              <h3>Attendance Rate</h3>
              <p>{attendancePercentage}%</p>
              <span className="card-trend">📈 Weekly index</span>
            </div>

            <div className="dashboard-card stat-card-orange">
              <h3>Pending Leaves</h3>
              <p>{pendingLeavesCount}</p>
              <span className="card-trend">⏳ In approvals inbox</span>
            </div>
          </section>

          {/* Charts Display Grid */}
          <section className="dashboard-charts" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
            
            {/* Chart 1: Department Wise Staff Count */}
            <div className="chart-card">
              <h3>Department Wise Staff Count</h3>
              <div className="svg-chart-container bar-chart-wrap">
                <div className="bar-chart-list">
                  {deptStaffCounts.slice(0, 5).map((dept, idx) => (
                    <div key={idx} className="bar-chart-row">
                      <span className="bar-dept-code">{dept.label}</span>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${(dept.count / 15) * 100}%`, backgroundColor: '#2563EB' }}></div>
                      </div>
                      <span className="bar-percent">{dept.count} Staff</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chart 2: Present vs Absent (today) */}
            <div className="chart-card">
              <h3>Attendance Allocation (Present vs Absent)</h3>
              <div className="svg-chart-container">
                <div className="pie-chart-flex">
                  <svg width="150" height="150" viewBox="0 0 120 120" className="pie-svg">
                    <circle cx="60" cy="60" r="50" fill="transparent" stroke="#22C55E" strokeWidth="12" strokeDasharray={`${(presentPct/100) * 314.16} 314.16`} transform="rotate(-90 60 60)" />
                    <circle cx="60" cy="60" r="50" fill="transparent" stroke="#EF4444" strokeWidth="12" strokeDasharray={`${(absentPct/100) * 314.16} 314.16`} strokeDashoffset={-((presentPct/100) * 314.16)} transform="rotate(-90 60 60)" />
                    <circle cx="60" cy="60" r="38" fill="white" />
                    <text x="60" y="58" textAnchor="middle" className="pie-text-val">{presentPct}%</text>
                    <text x="60" y="74" textAnchor="middle" className="pie-text-lbl">Present</text>
                  </svg>
                  
                  <div className="pie-legend">
                    <div className="legend-item">
                      <span className="legend-dot" style={{ backgroundColor: '#22C55E' }}></span>
                      <span className="legend-label">Present Today ({presentCount})</span>
                    </div>
                    <div className="legend-item">
                      <span className="legend-dot" style={{ backgroundColor: '#EF4444' }}></span>
                      <span className="legend-label">Absent Today ({absentCount})</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Chart 3: Monthly Attendance Trend */}
            <div className="chart-card">
              <h3>Monthly Attendance Trend</h3>
              <div className="svg-chart-container">
                <svg viewBox="0 0 400 160" width="100%" height="150" className="line-svg">
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25"/>
                      <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0"/>
                    </linearGradient>
                  </defs>
                  
                  <line x1="40" y1="20" x2="360" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="40" y1="140" x2="360" y2="140" stroke="#cbd5e1" strokeWidth="1.5" />

                  <path
                    d={`M 60 ${140 - (monthlyTrend[0].rate - 50) * 2.4} 
                        L 110 ${140 - (monthlyTrend[1].rate - 50) * 2.4} 
                        L 160 ${140 - (monthlyTrend[2].rate - 50) * 2.4} 
                        L 210 ${140 - (monthlyTrend[3].rate - 50) * 2.4} 
                        L 260 ${140 - (monthlyTrend[4].rate - 50) * 2.4} 
                        L 310 ${140 - (monthlyTrend[5].rate - 50) * 2.4}`}
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="3.5"
                  />

                  <path
                    d={`M 60 140
                        L 60 ${140 - (monthlyTrend[0].rate - 50) * 2.4} 
                        L 110 ${140 - (monthlyTrend[1].rate - 50) * 2.4} 
                        L 160 ${140 - (monthlyTrend[2].rate - 50) * 2.4} 
                        L 210 ${140 - (monthlyTrend[3].rate - 50) * 2.4} 
                        L 260 ${140 - (monthlyTrend[4].rate - 50) * 2.4} 
                        L 310 ${140 - (monthlyTrend[5].rate - 50) * 2.4}
                        L 310 140 Z`}
                    fill="url(#areaGrad)"
                  />

                  {monthlyTrend.map((t, idx) => {
                    const cx = 60 + idx * 50;
                    const cy = 140 - (t.rate - 50) * 2.4;
                    return (
                      <g key={idx}>
                        <circle cx={cx} cy={cy} r="4" fill="#14B8A6" stroke="#ffffff" strokeWidth="1.5" />
                        <text x={cx} y={cy - 10} textAnchor="middle" style={{ fontSize: '0.55rem', fontWeight: 800 }}>{t.rate}%</text>
                        <text x={cx} y="152" textAnchor="middle" style={{ fontSize: '0.64rem', fontWeight: 700, fill: '#6b6b9a' }}>{t.month}</text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Chart 4: Subject Allocation Analytics */}
            <div className="chart-card">
              <h3>Subject Allocation Analytics</h3>
              <div className="svg-chart-container bar-chart-wrap">
                <div className="bar-chart-list">
                  {deptSubjectAllocations.slice(0, 5).map((dept, idx) => (
                    <div key={idx} className="bar-chart-row">
                      <span className="bar-dept-code">{dept.label}</span>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${(dept.count / 8) * 100}%`, backgroundColor: '#14B8A6' }}></div>
                      </div>
                      <span className="bar-percent">{dept.count} Classes</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chart 5: Staff Qualification Distribution */}
            <div className="chart-card full-width-chart">
              <h3>Staff Qualification Distribution</h3>
              <div className="svg-chart-container">
                <div className="pie-chart-flex" style={{ gap: '60px' }}>
                  {qualDistribution.map((qual, idx) => (
                    <div key={idx} className="balance-card" style={{ minWidth: '120px', background: '#faf9ff' }}>
                      <span style={{ fontSize: '1.5rem' }}>🎓</span>
                      <h4>{qual.name}</h4>
                      <p style={{ fontSize: '1.4rem', fontWeight: 800, margin: '6px 0 0 0', color: '#2563EB' }}>{qual.count} Hold</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </section>
        </main>
      </div>
    </div>
  );
}

export default StaffDashboard;
