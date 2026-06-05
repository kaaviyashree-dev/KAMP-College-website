import { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './LeaveForm.css';
import { getStorage, setStorage } from '../../utils/storage';

function LeaveForm() {
  const sessionRoll = sessionStorage.getItem('studentRoll') || '2025CS001';
  const sessionName = sessionStorage.getItem('studentName') || 'Student User';
  const sessionDept = sessionStorage.getItem('studentDept') || 'CSE';

  // Form states
  const [studentName, setStudentName] = useState(sessionName);
  const [rollNumber, setRollNumber] = useState(sessionRoll);
  const [department, setDepartment] = useState(sessionDept);
  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [reason, setReason] = useState('');
  const [parentContact, setParentContact] = useState('');
  const [supportingDoc, setSupportingDoc] = useState(null); // base64 representation
  const [supportingDocName, setSupportingDocName] = useState('');

  // Control & Status states
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const [history, setHistory] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [selectedLeave, setSelectedLeave] = useState(null); // for View modal

  // Load history from localStorage on mount and when sessionRoll changes
  useEffect(() => {
    const all = getStorage('student_leaves', []);
    // Map records to support both old structure (name, roll) and new structure (studentName, rollNumber)
    const filtered = all.filter(l => (l.roll === sessionRoll || l.rollNumber === sessionRoll));
    setHistory(filtered);
  }, [sessionRoll]);

  const menuItems = [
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

  // Handle File upload & convert to base64
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSupportingDocName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setSupportingDoc(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setSupportingDoc(null);
      setSupportingDocName('');
    }
  };

  // Validation Logic
  const validateForm = () => {
    const newErrors = {};
    if (!studentName.trim()) {
      newErrors.studentName = 'Student Name is required';
    }
    if (!rollNumber.trim()) {
      newErrors.rollNumber = 'Roll Number is required';
    }
    if (!department) {
      newErrors.department = 'Department is required';
    }
    if (!leaveType) {
      newErrors.leaveType = 'Leave Type is required';
    }
    if (!fromDate) {
      newErrors.fromDate = 'From Date is required';
    }
    if (!toDate) {
      newErrors.toDate = 'To Date is required';
    } else if (fromDate && new Date(toDate) < new Date(fromDate)) {
      newErrors.toDate = 'To Date cannot be earlier than From Date';
    }
    if (!reason.trim()) {
      newErrors.reason = 'Reason for Leave is required';
    }
    if (!parentContact.trim()) {
      newErrors.parentContact = 'Parent Contact Number is required';
    } else if (!/^\d{10}$/.test(parentContact.trim())) {
      newErrors.parentContact = 'Must be a valid 10-digit mobile number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form submission handler
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) {
      return;
    }

    const all = getStorage('student_leaves', []);

    if (editingId) {
      // Edit record
      const updated = all.map(l => {
        if (l.id === editingId) {
          return {
            ...l,
            studentName,
            name: studentName, // Backwards compatibility
            rollNumber,
            roll: rollNumber, // Backwards compatibility
            department,
            leaveType,
            fromDate,
            toDate,
            reason,
            parentContact,
            supportingDoc,
            supportingDocName,
            // Keep existing status and createdAt
          };
        }
        return l;
      });
      setStorage('student_leaves', updated);
      setHistory(updated.filter(l => (l.roll === sessionRoll || l.rollNumber === sessionRoll)));
      setSuccess('Leave application updated successfully.');
      setEditingId(null);
      handleResetForm();
    } else {
      // Create record
      const newRec = {
        id: Date.now(),
        studentName,
        name: studentName, // Backwards compatibility
        rollNumber,
        roll: rollNumber, // Backwards compatibility
        department,
        leaveType,
        fromDate,
        toDate,
        reason,
        parentContact,
        supportingDoc,
        supportingDocName,
        status: 'Pending',
        createdAt: new Date().toISOString()
      };
      const updated = [...all, newRec];
      setStorage('student_leaves', updated);
      setHistory(updated.filter(l => (l.roll === sessionRoll || l.rollNumber === sessionRoll)));
      setSuccess('Leave application submitted successfully.');
      handleResetForm();
    }

    // Clear success message after 4 seconds
    setTimeout(() => setSuccess(''), 4000);
  };

  // Reset form
  const handleResetForm = () => {
    setStudentName(sessionName);
    setRollNumber(sessionRoll);
    setDepartment(sessionDept);
    setLeaveType('Casual Leave');
    setFromDate('');
    setToDate('');
    setReason('');
    setParentContact('');
    setSupportingDoc(null);
    setSupportingDocName('');
    setErrors({});
    setEditingId(null);
    // Clear file inputs manually since it's an uncontrolled element in vanilla React
    const fileInput = document.getElementById('supportingDocInput');
    if (fileInput) fileInput.value = '';
  };

  // Edit leave application action
  const handleEdit = (rec) => {
    setEditingId(rec.id);
    setStudentName(rec.studentName || rec.name || '');
    setRollNumber(rec.rollNumber || rec.roll || '');
    setDepartment(rec.department || 'CSE');
    setLeaveType(rec.leaveType || 'Casual Leave');
    setFromDate(rec.fromDate || '');
    setToDate(rec.toDate || '');
    setReason(rec.reason || '');
    setParentContact(rec.parentContact || '');
    setSupportingDoc(rec.supportingDoc || null);
    setSupportingDocName(rec.supportingDocName || '');
    setErrors({});
    setSuccess('');
    // Scroll to form smoothly
    const formElement = document.querySelector('.leave-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Delete leave application action
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this leave application?')) {
      const all = getStorage('student_leaves', []);
      const updated = all.filter(l => l.id !== id);
      setStorage('student_leaves', updated);
      setHistory(updated.filter(l => (l.roll === sessionRoll || l.rollNumber === sessionRoll)));
      if (editingId === id) {
        handleResetForm();
      }
    }
  };

  return (
    <div className="page-shell">
      <Header title="Leave Form" />
      <div className="dashboard-layout leave-grid">
        <Sidebar items={menuItems} />
        <main className="content-area leave-main">
          
          {/* Form Card */}
          <form className="leave-form card glass-card" onSubmit={handleSubmit} noValidate>
            <h2>{editingId ? 'Edit Leave Application' : 'Apply for Leave'}</h2>
            
            {success && <div className="leave-success alert-success">{success}</div>}

            <div className="form-row-2">
              {/* Student Name */}
              <div className="input-group">
                <label className="required-label">Student Name</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  </span>
                  <input
                    type="text"
                    value={studentName}
                    placeholder="Enter Student Name"
                    onChange={e => setStudentName(e.target.value)}
                    className={errors.studentName ? 'input-error' : ''}
                    required
                  />
                </div>
                {errors.studentName && (
                  <span className="error-message">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    {errors.studentName}
                  </span>
                )}
              </div>

              {/* Roll Number */}
              <div className="input-group">
                <label className="required-label">Roll Number</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="7" y1="16" x2="13" y2="16"/></svg>
                  </span>
                  <input
                    type="text"
                    value={rollNumber}
                    placeholder="Enter Roll Number"
                    onChange={e => setRollNumber(e.target.value)}
                    className={errors.rollNumber ? 'input-error' : ''}
                    required
                  />
                </div>
                {errors.rollNumber && (
                  <span className="error-message">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    {errors.rollNumber}
                  </span>
                )}
              </div>
            </div>

            <div className="form-row-2">
              {/* Department */}
              <div className="input-group">
                <label className="required-label">Department</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
                  </span>
                  <select
                    value={department}
                    onChange={e => setDepartment(e.target.value)}
                    className={errors.department ? 'input-error' : ''}
                    required
                  >
                    <option value="">Select Department</option>
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="AI&DS">AI&DS</option>
                    <option value="ECE">ECE</option>
                    <option value="EEE">EEE</option>
                    <option value="Mechanical">Mechanical</option>
                    <option value="Civil">Civil</option>
                  </select>
                </div>
                {errors.department && (
                  <span className="error-message">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    {errors.department}
                  </span>
                )}
              </div>

              {/* Leave Type */}
              <div className="input-group">
                <label className="required-label">Leave Type</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                  </span>
                  <select
                    value={leaveType}
                    onChange={e => setLeaveType(e.target.value)}
                    className={errors.leaveType ? 'input-error' : ''}
                    required
                  >
                    <option value="Casual Leave">Casual Leave</option>
                    <option value="Medical Leave">Medical Leave</option>
                    <option value="Emergency Leave">Emergency Leave</option>
                    <option value="On Duty">On Duty</option>
                  </select>
                </div>
                {errors.leaveType && (
                  <span className="error-message">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    {errors.leaveType}
                  </span>
                )}
              </div>
            </div>

            <div className="form-row-2">
              {/* From Date */}
              <div className="input-group">
                <label className="required-label">From Date</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  </span>
                  <input
                    type="date"
                    value={fromDate}
                    onChange={e => setFromDate(e.target.value)}
                    className={errors.fromDate ? 'input-error' : ''}
                    required
                  />
                </div>
                {errors.fromDate && (
                  <span className="error-message">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    {errors.fromDate}
                  </span>
                )}
              </div>

              {/* To Date */}
              <div className="input-group">
                <label className="required-label">To Date</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  </span>
                  <input
                    type="date"
                    value={toDate}
                    onChange={e => setToDate(e.target.value)}
                    className={errors.toDate ? 'input-error' : ''}
                    required
                  />
                </div>
                {errors.toDate && (
                  <span className="error-message">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    {errors.toDate}
                  </span>
                )}
              </div>
            </div>

            {/* Parent Contact Number */}
            <div className="input-group">
              <label className="required-label">Parent Contact Number</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </span>
                <input
                  type="text"
                  value={parentContact}
                  placeholder="Enter Parent Mobile Number"
                  onChange={e => setParentContact(e.target.value)}
                  className={errors.parentContact ? 'input-error' : ''}
                  required
                />
              </div>
              {errors.parentContact && (
                <span className="error-message">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  {errors.parentContact}
                </span>
              )}
            </div>

            {/* Reason For Leave */}
            <div className="input-group">
              <label className="required-label">Reason For Leave</label>
              <div className="input-wrapper">
                <span className="input-icon textarea-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                </span>
                <textarea
                  value={reason}
                  placeholder="Enter detailed reason for leave"
                  onChange={e => setReason(e.target.value)}
                  className={errors.reason ? 'input-error' : ''}
                  rows="4"
                  required
                />
              </div>
              {errors.reason && (
                <span className="error-message">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  {errors.reason}
                </span>
              )}
            </div>

            {/* Upload Supporting Document */}
            <div className="input-group">
              <label>Upload Supporting Document <span className="optional-tag">(Optional)</span></label>
              <div className="input-wrapper file-wrapper">
                <span className="input-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                </span>
                <input
                  type="file"
                  id="supportingDocInput"
                  onChange={handleFileChange}
                  accept="image/*,application/pdf,.doc,.docx,.txt"
                />
                {supportingDocName && <span className="selected-filename">Selected: {supportingDocName}</span>}
              </div>
            </div>

            {/* Buttons */}
            <div className="button-group">
              <button type="submit" className="btn-primary">
                {editingId ? 'Update Leave Application' : 'Submit Leave Application'}
              </button>
              <button type="button" className="btn-secondary" onClick={handleResetForm}>
                {editingId ? 'Cancel Edit' : 'Reset Form'}
              </button>
            </div>
          </form>

          {/* Leave History Table Section */}
          <section className="leave-history-section card glass-card">
            <h2>Leave Application History</h2>
            {history.length === 0 ? (
              <div className="empty-state">
                <p>No leave applications submitted yet.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="modern-table">
                  <thead>
                    <tr>
                      <th>Student Name</th>
                      <th>Roll Number</th>
                      <th>Department</th>
                      <th>Leave Type</th>
                      <th>From Date</th>
                      <th>To Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((rec) => (
                      <tr key={rec.id}>
                        <td>{rec.studentName || rec.name}</td>
                        <td>{rec.rollNumber || rec.roll}</td>
                        <td>{rec.department}</td>
                        <td>{rec.leaveType}</td>
                        <td>{rec.fromDate}</td>
                        <td>{rec.toDate}</td>
                        <td>
                          <span className={`status-badge ${rec.status ? rec.status.toLowerCase() : 'pending'}`}>
                            {rec.status || 'Pending'}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              type="button"
                              className="btn-action view"
                              title="View Details"
                              onClick={() => setSelectedLeave(rec)}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                            </button>
                            <button
                              type="button"
                              className="btn-action edit"
                              title="Edit Application"
                              onClick={() => handleEdit(rec)}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            </button>
                            <button
                              type="button"
                              className="btn-action delete"
                              title="Delete Application"
                              onClick={() => handleDelete(rec.id)}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* View Details Modal */}
          {selectedLeave && (
            <div className="modal-overlay" onClick={() => setSelectedLeave(null)}>
              <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                  <h3>Leave Application Details</h3>
                  <button type="button" className="close-btn" onClick={() => setSelectedLeave(null)}>&times;</button>
                </div>
                <div className="modal-body">
                  <div className="modal-grid">
                    <div className="detail-item">
                      <span className="detail-label">Student Name</span>
                      <span className="detail-value">{selectedLeave.studentName || selectedLeave.name}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Roll Number</span>
                      <span className="detail-value">{selectedLeave.rollNumber || selectedLeave.roll}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Department</span>
                      <span className="detail-value">{selectedLeave.department}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Leave Type</span>
                      <span className="detail-value">{selectedLeave.leaveType}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">From Date</span>
                      <span className="detail-value">{selectedLeave.fromDate}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">To Date</span>
                      <span className="detail-value">{selectedLeave.toDate}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Status</span>
                      <span className="detail-value">
                        <span className={`status-badge ${selectedLeave.status ? selectedLeave.status.toLowerCase() : 'pending'}`}>
                          {selectedLeave.status || 'Pending'}
                        </span>
                      </span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Submitted At</span>
                      <span className="detail-value">
                        {selectedLeave.createdAt ? new Date(selectedLeave.createdAt).toLocaleString() : 'N/A'}
                      </span>
                    </div>
                    <div className="detail-item full-width">
                      <span className="detail-label">Parent Contact Number</span>
                      <span className="detail-value">{selectedLeave.parentContact || 'N/A'}</span>
                    </div>
                    <div className="detail-item full-width">
                      <span className="detail-label">Reason For Leave</span>
                      <span className="detail-value reason-text">{selectedLeave.reason}</span>
                    </div>
                    <div className="detail-item full-width">
                      <span className="detail-label">Supporting Document</span>
                      <span className="detail-value">
                        {selectedLeave.supportingDoc ? (
                          <div className="modal-doc-container">
                            {selectedLeave.supportingDoc.startsWith('data:image/') ? (
                              <div className="doc-preview-wrapper">
                                <p className="file-meta">Image Attachment: {selectedLeave.supportingDocName}</p>
                                <img src={selectedLeave.supportingDoc} alt="Supporting Attachment" className="doc-img-preview" />
                                <a href={selectedLeave.supportingDoc} download={selectedLeave.supportingDocName || 'supporting_doc'} className="btn-download">
                                  Download Image
                                </a>
                              </div>
                            ) : (
                              <div className="doc-download-wrapper">
                                <span className="doc-icon">📎</span>
                                <a href={selectedLeave.supportingDoc} download={selectedLeave.supportingDocName || 'supporting_doc'} className="btn-download-link">
                                  Download Document ({selectedLeave.supportingDocName || 'Download'})
                                </a>
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="no-document-msg">No document uploaded</span>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-primary" onClick={() => setSelectedLeave(null)}>Close</button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default LeaveForm;
