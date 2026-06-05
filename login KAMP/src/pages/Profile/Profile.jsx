import { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import mockDb from '../../utils/mockDb';
import './Profile.css';

function Profile() {
  const role = sessionStorage.getItem('userRole') || 'staff';
  const activeStaffRole = sessionStorage.getItem('activeStaffRole') || 'Admin';
  const isStaff = role === 'staff';

  const [staffInfo, setStaffInfo] = useState(null);
  const [qualInfo, setQualInfo] = useState(null);
  const [assignedSubjects, setAssignedSubjects] = useState([]);
  const [attHistory, setAttHistory] = useState([]);
  const [deptInfo, setDeptInfo] = useState(null);
  const [editMode, setEditMode] = useState(false);

  // Edit form states
  const [editName, setEditName] = useState('');
  const [editContact, setEditContact] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [editDob, setEditDob] = useState('');

  const menuItems = isStaff
    ? [
        { path: '/staff/dashboard', label: '📊 Dashboard' },
        { 
          label: '👨‍🏫 Staff Management',
          children: [
            { path: '/staff/staff-directory', label: 'Staff Directory', roles: ['Admin', 'Principal', 'HOD'] },
            { path: '/staff/staff-detection', label: 'Staff Biometrics Scan', roles: ['Admin', 'Staff'] },
            { path: '/staff/qualifications', label: 'Qualifications', roles: ['Admin', 'Principal', 'HOD'] },
            { path: '/staff/attendance', label: 'Attendance Management', roles: ['Admin', 'Principal', 'HOD'] },
            { path: '/staff/leave-management', label: 'Leave Management', roles: ['Admin', 'Principal', 'HOD', 'Staff'] },
            { path: '/staff/department-allocation', label: 'Department Allocation', roles: ['Admin', 'Principal'] },
            { path: '/staff/subject-allocation', label: 'Subject Allocation', roles: ['Admin', 'HOD', 'Staff'] },
            { path: '/staff/performance', label: 'Performance Reviews', roles: ['Admin', 'Principal', 'HOD'] },
            { path: '/staff/reports', label: 'Reports & Analytics', roles: ['Admin', 'Principal'] },
            { path: '/staff/branding', label: 'Logos & Branding', roles: ['Admin', 'Principal', 'HOD', 'Staff'] }
          ]
        },
        { path: '/staff/attendance-entry', label: 'Attendance Entry', roles: ['Admin', 'HOD'] },
        { path: '/staff/mark-entry', label: 'Mark Entry', roles: ['Admin', 'HOD'] },
        { path: '/staff/events', label: 'Events' },
        { path: '/staff/contact', label: 'Contact' },
        { path: '/staff/profile', label: 'Profile' },
        { path: '/staff/notifications', label: 'Notifications' },
        { path: '/staff/settings', label: 'Settings' },
      ]
    : [
        { path: '/student/home', label: 'Home' },
        { path: '/student/about', label: 'About' },
        { path: '/student/gallery', label: 'Gallery' },
        { path: '/student/departments', label: 'Departments' },
        { path: '/student/portal', label: 'Student Portal' },
        { path: '/student/leave', label: 'Leave Form' },
        { path: '/student/pay-fees', label: 'Pay Fees' },
        { path: '/student/attendance', label: 'Attendance' },
        { path: '/student/marks', label: 'Marks' },
        { path: '/student/hostel', label: 'Hostel' },
        { path: '/student/mess', label: 'Mess Management' },
        { path: '/student/events', label: 'Events' },
        { path: '/student/contact', label: 'Contact' },
        { path: '/student/profile', label: 'Profile' },
        { path: '/student/notifications', label: 'Notifications' },
        { path: '/student/settings', label: 'Settings' },
      ];

  const loadProfileData = () => {
    if (isStaff) {
      // Find staff record by email
      const staffEmail = sessionStorage.getItem('loginId') || 'priya.sharma@kamp.edu';
      const staffRecord = mockDb.findOne('staff', s => s.email === staffEmail) || mockDb.getTable('staff')[0];

      if (staffRecord) {
        setStaffInfo(staffRecord);
        setEditName(staffRecord.full_name);
        setEditContact(staffRecord.contact);
        setEditAddress(staffRecord.address);
        setEditDob(staffRecord.dob || '');

        // Fetch Department
        const dept = mockDb.findOne('departments', d => d.id === staffRecord.department_id);
        setDeptInfo(dept);

        // Fetch Qualifications
        const qual = mockDb.findOne('qualifications', q => q.staff_id === staffRecord.id);
        setQualInfo(qual);

        // Fetch Subject Allocations
        const allocs = mockDb.find('staff_subject_assignments', a => a.staff_id === staffRecord.id);
        const subjects = mockDb.getTable('subjects');
        const list = allocs.map(a => {
          const s = subjects.find(sub => sub.id === a.subject_id) || {};
          return {
            ...a,
            subject_name: s.name || 'N/A',
            subject_code: s.code || 'N/A'
          };
        });
        setAssignedSubjects(list);

        // Fetch Attendance Log
        const atts = mockDb.find('attendance', a => a.staff_id === staffRecord.id);
        setAttHistory(atts.sort((a, b) => new Date(b.date) - new Date(a.date)));
      }
    }
  };

  useEffect(() => {
    loadProfileData();
  }, [isStaff]);

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    if (!staffInfo) return;

    const updated = mockDb.update('staff', s => s.id === staffInfo.id, {
      full_name: editName,
      contact: editContact,
      address: editAddress,
      dob: editDob
    }, staffInfo.full_name);

    if (updated) {
      alert('Profile details updated successfully!');
      setEditMode(false);
      loadProfileData();
    } else {
      alert('Error updating profile.');
    }
  };

  // Sample documents
  const mockDocuments = [
    { name: 'Work Appointment Letter.pdf', type: 'PDF', size: '2.4 MB' },
    { name: 'Highest Degree Certificate.pdf', type: 'PDF', size: '1.8 MB' },
    { name: 'IEEE Conference Research Paper.pdf', type: 'PDF', size: '5.1 MB' }
  ];

  return (
    <div className="page-shell">
      <Header title="My Profile" />
      <div className="dashboard-layout profile-grid">
        <Sidebar items={menuItems} />
        
        <main className="content-area profile-main">
          {isStaff && staffInfo ? (
            <div className="profile-layout-wrap animate-fade-in">
              
              {/* Profile Card Main */}
              <div className="profile-hero-card">
                <div className="profile-hero-bg"></div>
                <div className="profile-hero-content">
                  <div className="profile-hero-avatar">
                    {staffInfo.full_name.split(' ').map(n=>n[0]).join('').replace('Dr.', '')}
                  </div>
                  <div className="profile-hero-text">
                    <h2>{staffInfo.full_name}</h2>
                    <p className="profile-hero-role">{editMode ? 'Editing Profile...' : `${staffInfo.employment_type} Faculty • Employee Code: ${staffInfo.employee_code}`}</p>
                    <span className="profile-hero-dept-badge">{deptInfo ? deptInfo.name : 'Unassigned'}</span>
                  </div>
                  {!editMode && (
                    <button className="profile-edit-toggle-btn" onClick={() => setEditMode(true)}>
                      ✏️ Edit Personal Info
                    </button>
                  )}
                </div>
              </div>

              <div className="profile-details-grid">
                
                {/* Left Side: Personal Info & Docs */}
                <div className="profile-details-left">
                  
                  <div className="profile-section-card">
                    <h3>Personal Information</h3>
                    
                    {editMode ? (
                      <form onSubmit={handleProfileUpdate} className="profile-edit-form">
                        <div className="form-group">
                          <label>Full Name</label>
                          <input 
                            type="text" 
                            value={editName} 
                            onChange={e => setEditName(e.target.value)} 
                            required 
                          />
                        </div>
                        <div className="form-group">
                          <label>Date of Birth</label>
                          <input 
                            type="date" 
                            value={editDob} 
                            onChange={e => setEditDob(e.target.value)} 
                            required 
                          />
                        </div>
                        <div className="form-group">
                          <label>Contact Number</label>
                          <input 
                            type="text" 
                            value={editContact} 
                            onChange={e => setEditContact(e.target.value)} 
                            required 
                          />
                        </div>
                        <div className="form-group">
                          <label>Home Address</label>
                          <textarea 
                            value={editAddress} 
                            onChange={e => setEditAddress(e.target.value)} 
                            rows="3"
                            required 
                          />
                        </div>
                        <div className="profile-form-actions">
                          <button type="button" className="btn-cancel" onClick={() => setEditMode(false)}>
                            Cancel
                          </button>
                          <button type="submit" className="btn-save">
                            Save Changes
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="info-display-list">
                        <div className="info-row">
                          <span className="info-lbl">Gender:</span>
                          <span className="info-val">{staffInfo.gender}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-lbl">Date of Birth:</span>
                          <span className="info-val">{staffInfo.dob || 'N/A'}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-lbl">Contact:</span>
                          <span className="info-val">{staffInfo.contact}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-lbl">Email:</span>
                          <span className="info-val">{staffInfo.email}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-lbl">Address:</span>
                          <span className="info-val">{staffInfo.address}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-lbl">Joining Date:</span>
                          <span className="info-val">{staffInfo.joining_date}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="profile-section-card">
                    <h3>Academic Qualifications</h3>
                    {qualInfo ? (
                      <div className="info-display-list">
                        <div className="info-row">
                          <span className="info-lbl">Highest Qualification:</span>
                          <span className="info-val"><strong>{qualInfo.highest_qualification}</strong></span>
                        </div>
                        <div className="info-row">
                          <span className="info-lbl">Degree Awarded:</span>
                          <span className="info-val">{qualInfo.degree}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-lbl">Specialization:</span>
                          <span className="info-val">{qualInfo.specialization}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-lbl">University:</span>
                          <span className="info-val">{qualInfo.university}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-lbl">Passing Year:</span>
                          <span className="info-val">{qualInfo.passing_year}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-lbl">Certifications:</span>
                          <span className="info-val">{qualInfo.certifications}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-lbl">Total Experience:</span>
                          <span className="info-val"><strong>{qualInfo.experience_years} Years</strong></span>
                        </div>
                      </div>
                    ) : (
                      <p className="no-records-msg">No qualification details logged in directory.</p>
                    )}
                  </div>

                  <div className="profile-section-card">
                    <h3>Uploaded Documents & Certificates</h3>
                    <div className="docs-list">
                      {mockDocuments.map((doc, idx) => (
                        <div key={idx} className="doc-item">
                          <span className="doc-icon">📄</span>
                          <div className="doc-info-wrap">
                            <span className="doc-name">{doc.name}</span>
                            <span className="doc-size">{doc.size} • {doc.type} File</span>
                          </div>
                          <button className="doc-download-btn" onClick={() => alert(`Downloading document: ${doc.name}`)}>
                            ⬇️
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Right Side: Subjects & Attendance */}
                <div className="profile-details-right-col">
                  
                  <div className="profile-section-card">
                    <h3>Subjects Handling</h3>
                    <div className="subjects-handling-list">
                      {assignedSubjects.map((sub, idx) => (
                        <div key={idx} className="subject-handling-item">
                          <div className="sub-badge-tag">{sub.subject_code}</div>
                          <div className="sub-handling-info">
                            <h4>{sub.subject_name}</h4>
                            <p>Class: <strong>{sub.class} - Section {sub.section}</strong> • Academic Year: {sub.academic_year}</p>
                          </div>
                        </div>
                      ))}
                      {assignedSubjects.length === 0 && (
                        <p className="no-records-msg">No subject allocations logged for this teacher.</p>
                      )}
                    </div>
                  </div>

                  <div className="profile-section-card">
                    <h3>Recent Attendance Logs</h3>
                    <div className="profile-att-history">
                      {attHistory.slice(0, 5).map((att, idx) => (
                        <div key={idx} className="profile-att-log-item">
                          <span className="att-log-date">{att.date}</span>
                          <span className={`status-pill ${att.status.toLowerCase().replace(' ', '-')}`}>
                            {att.status}
                          </span>
                          <span className="att-log-details">{att.check_in_time ? `@ ${att.check_in_time} via ${att.check_in_type}` : 'No Log'}</span>
                        </div>
                      ))}
                      {attHistory.length === 0 && (
                        <p className="no-records-msg">No attendance history logs found.</p>
                      )}
                    </div>
                  </div>

                </div>

              </div>

            </div>
          ) : (
            <div className="panel-container">
              <h2>Student Profile Page Standby</h2>
              <p>Sign in with staff details to view full database-driven profile logs.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Profile;
