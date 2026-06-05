import { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './PayFees.css';
import { getStorage, setStorage } from '../../utils/storage';

function PayFees() {
  const sessionRoll = sessionStorage.getItem('studentRoll') || '2025CS001';
  const sessionName = sessionStorage.getItem('studentName') || 'Student User';
  const sessionDept = sessionStorage.getItem('studentDept') || 'CSE';

  // Form states
  const [studentName, setStudentName] = useState(sessionName);
  const [rollNumber, setRollNumber] = useState(sessionRoll);
  const [department, setDepartment] = useState(sessionDept);
  const [feeType, setFeeType] = useState('Tuition Fee');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [transactionId, setTransactionId] = useState('');

  // Control & Status states
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const [history, setHistory] = useState([]);
  const [receipt, setReceipt] = useState(() => getStorage('last_receipt', null));
  const [selectedReceipt, setSelectedReceipt] = useState(null); // for View modal

  // Load history on mount
  useEffect(() => {
    const all = getStorage('payments', []);
    const filtered = all.filter(p => p.roll === sessionRoll || p.rollNumber === sessionRoll);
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

  // Form validation logic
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
    if (!feeType) {
      newErrors.feeType = 'Fee Type is required';
    }
    if (!amount) {
      newErrors.amount = 'Amount is required';
    } else {
      const parsedAmount = parseFloat(amount);
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
        newErrors.amount = 'Amount must be a positive number greater than 0';
      }
    }
    if (!paymentMethod) {
      newErrors.paymentMethod = 'Payment Method is required';
    }
    if (!transactionId.trim()) {
      newErrors.transactionId = 'Transaction ID / UPI ID is required';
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

    const receiptData = {
      id: Date.now(),
      studentName,
      name: studentName, // Backwards compatibility
      rollNumber,
      roll: rollNumber, // Backwards compatibility
      department,
      feeType,
      amount,
      paymentMethod,
      method: paymentMethod, // Backwards compatibility
      transactionId,
      dateTime: new Date().toLocaleString(),
      date: new Date().toLocaleDateString(), // Backwards compatibility
      status: 'SUCCESS'
    };

    // Save active receipt data to state and localStorage
    setReceipt(receiptData);
    setStorage('last_receipt', receiptData);

    // Save to payments list in localStorage
    const all = getStorage('payments', []);
    const updated = [...all, receiptData];
    setStorage('payments', updated);
    setHistory(updated.filter(p => p.roll === sessionRoll || p.rollNumber === sessionRoll));

    setSuccess('Payment Successful');

    // Reset form fields
    handleResetForm();

    // Clear success message after 4 seconds
    setTimeout(() => setSuccess(''), 4000);
  };

  // Reset form fields
  const handleResetForm = () => {
    setStudentName(sessionName);
    setRollNumber(sessionRoll);
    setDepartment(sessionDept);
    setFeeType('Tuition Fee');
    setAmount('');
    setPaymentMethod('UPI');
    setTransactionId('');
    setErrors({});
  };

  // Delete transaction history entry
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this payment record?')) {
      const all = getStorage('payments', []);
      const updated = all.filter(p => p.id !== id);
      setStorage('payments', updated);
      setHistory(updated.filter(p => p.roll === sessionRoll || p.rollNumber === sessionRoll));

      // If active receipt is the deleted record, clear active receipt too
      if (receipt && receipt.id === id) {
        setReceipt(null);
        setStorage('last_receipt', null);
      }
    }
  };

  // Download receipt text file
  const downloadReceipt = (rec) => {
    const data = `================================================
          COLLEGE FEE PAYMENT RECEIPT
================================================
Receipt ID: ${rec.id}
Date & Time: ${rec.dateTime}
------------------------------------------------
Student Name   : ${rec.studentName || rec.name}
Roll Number    : ${rec.rollNumber || rec.roll}
Department     : ${rec.department}
------------------------------------------------
Fee Description: ${rec.feeType}
Payment Method : ${rec.paymentMethod || rec.method}
Transaction ID : ${rec.transactionId}
------------------------------------------------
Paid Amount    : INR ${rec.amount}
Payment Status : SUCCESS
================================================
              Payment Successful!
Thank you for your payment.
================================================`;
    const blob = new Blob([data], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Receipt_${rec.rollNumber || rec.roll || 'student'}_${rec.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-shell">
      <Header title="Pay Fees" />
      <div className="dashboard-layout pay-grid">
        <Sidebar items={menuItems} />
        <main className="content-area pay-main">
          
          <div className="pay-form-container">
            {/* Payment Details Form */}
            <form className="pay-form card glass-card" onSubmit={handleSubmit} noValidate>
              <h2>Payment Details</h2>
              
              {success && (
                <div className="pay-success-toast">
                  <div className="success-icon-badge">✓</div>
                  <div>
                    <h4>{success}</h4>
                    <p>Your payment receipt has been generated.</p>
                  </div>
                </div>
              )}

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

              <div className="form-row-2">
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
              </div>

              <div className="form-row-2">
                {/* Fee Type */}
                <div className="input-group">
                  <label className="required-label">Fee Type</label>
                  <div className="input-wrapper">
                    <span className="input-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
                    </span>
                    <select
                      value={feeType}
                      onChange={e => setFeeType(e.target.value)}
                      className={errors.feeType ? 'input-error' : ''}
                      required
                    >
                      <option value="Tuition Fee">Tuition Fee</option>
                      <option value="Exam Fee">Exam Fee</option>
                      <option value="Hostel Fee">Hostel Fee</option>
                      <option value="Transport Fee">Transport Fee</option>
                      <option value="Library Fee">Library Fee</option>
                    </select>
                  </div>
                  {errors.feeType && (
                    <span className="error-message">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                      {errors.feeType}
                    </span>
                  )}
                </div>

                {/* Amount */}
                <div className="input-group">
                  <label className="required-label">Amount (₹)</label>
                  <div className="input-wrapper">
                    <span className="input-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                    </span>
                    <input
                      type="number"
                      value={amount}
                      placeholder="Enter Fee Amount"
                      onChange={e => setAmount(e.target.value)}
                      className={errors.amount ? 'input-error' : ''}
                      required
                    />
                  </div>
                  {errors.amount && (
                    <span className="error-message">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                      {errors.amount}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row-2">
                {/* Payment Method */}
                <div className="input-group">
                  <label className="required-label">Payment Method</label>
                  <div className="input-wrapper">
                    <span className="input-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                    </span>
                    <select
                      value={paymentMethod}
                      onChange={e => setPaymentMethod(e.target.value)}
                      className={errors.paymentMethod ? 'input-error' : ''}
                      required
                    >
                      <option value="UPI">UPI</option>
                      <option value="Card">Card</option>
                      <option value="Net Banking">Net Banking</option>
                      <option value="Cash">Cash</option>
                    </select>
                  </div>
                  {errors.paymentMethod && (
                    <span className="error-message">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                      {errors.paymentMethod}
                    </span>
                  )}
                </div>

                {/* Transaction ID */}
                <div className="input-group">
                  <label className="required-label">Transaction ID / UPI ID</label>
                  <div className="input-wrapper">
                    <span className="input-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>
                    </span>
                    <input
                      type="text"
                      value={transactionId}
                      placeholder="Enter Transaction ID or UPI ID"
                      onChange={e => setTransactionId(e.target.value)}
                      className={errors.transactionId ? 'input-error' : ''}
                      required
                    />
                  </div>
                  {errors.transactionId && (
                    <span className="error-message">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                      {errors.transactionId}
                    </span>
                  )}
                </div>
              </div>

              {/* Buttons */}
              <div className="button-group">
                <button type="submit" className="btn-primary">Pay Now</button>
                <button type="button" className="btn-secondary" onClick={handleResetForm}>Reset Form</button>
              </div>
            </form>

            {/* Generated Receipt Display */}
            <div className="receipt-container">
              {receipt ? (
                <section className="receipt-card card glass-card invoice-style">
                  <div className="receipt-badge-success">SUCCESS</div>
                  <h3>Payment Receipt</h3>
                  <p className="payment-msg-text">Payment Successful</p>
                  
                  <div className="receipt-divider"></div>
                  
                  <div className="receipt-details">
                    <div className="receipt-row">
                      <span>Student Name</span>
                      <strong>{receipt.studentName || receipt.name}</strong>
                    </div>
                    <div className="receipt-row">
                      <span>Roll Number</span>
                      <strong>{receipt.rollNumber || receipt.roll}</strong>
                    </div>
                    <div className="receipt-row">
                      <span>Fee Type</span>
                      <strong>{receipt.feeType}</strong>
                    </div>
                    <div className="receipt-row">
                      <span>Payment Method</span>
                      <strong>{receipt.paymentMethod || receipt.method}</strong>
                    </div>
                    <div className="receipt-row">
                      <span>Transaction ID</span>
                      <strong className="txn-id-text">{receipt.transactionId}</strong>
                    </div>
                    <div className="receipt-row">
                      <span>Date & Time</span>
                      <strong>{receipt.dateTime || receipt.date}</strong>
                    </div>
                  </div>

                  <div className="receipt-divider-dashed"></div>

                  <div className="receipt-amount-row">
                    <span>Total Paid</span>
                    <span className="receipt-amount">₹{receipt.amount}</span>
                  </div>

                  <button type="button" className="btn-download-receipt" onClick={() => downloadReceipt(receipt)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    Download Receipt
                  </button>
                </section>
              ) : (
                <div className="receipt-empty-card card glass-card">
                  <div className="receipt-empty-icon">💳</div>
                  <h3>No Active Receipt</h3>
                  <p>Submit a payment to generate and download your fee receipt.</p>
                </div>
              )}
            </div>
          </div>

          {/* Payment History Table Section */}
          <section className="payment-history-section card glass-card">
            <h2>Payment History</h2>
            {history.length === 0 ? (
              <div className="empty-state">
                <p>No fee payments found for this account.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="modern-table">
                  <thead>
                    <tr>
                      <th>Student Name</th>
                      <th>Roll Number</th>
                      <th>Fee Type</th>
                      <th>Amount</th>
                      <th>Payment Method</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((rec) => (
                      <tr key={rec.id}>
                        <td>{rec.studentName || rec.name}</td>
                        <td>{rec.rollNumber || rec.roll}</td>
                        <td>{rec.feeType}</td>
                        <td>₹{rec.amount}</td>
                        <td>{rec.paymentMethod || rec.method}</td>
                        <td>{rec.date || (rec.dateTime && rec.dateTime.split(',')[0])}</td>
                        <td>
                          <span className="status-badge approved">
                            SUCCESS
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              type="button"
                              className="btn-action view"
                              title="View Receipt"
                              onClick={() => setSelectedReceipt(rec)}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                            </button>
                            <button
                              type="button"
                              className="btn-action delete"
                              title="Delete Record"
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

          {/* View Receipt Modal */}
          {selectedReceipt && (
            <div className="modal-overlay" onClick={() => setSelectedReceipt(null)}>
              <div className="modal-content glass-card modal-receipt-style" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                  <h3>Payment Receipt</h3>
                  <button type="button" className="close-btn" onClick={() => setSelectedReceipt(null)}>&times;</button>
                </div>
                <div className="modal-body">
                  <div className="receipt-card invoice-style modal-receipt">
                    <div className="receipt-badge-success">SUCCESS</div>
                    <p className="payment-msg-text text-center">Payment Successful</p>
                    
                    <div className="receipt-divider"></div>
                    
                    <div className="receipt-details">
                      <div className="receipt-row">
                        <span>Receipt ID</span>
                        <strong>{selectedReceipt.id}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Student Name</span>
                        <strong>{selectedReceipt.studentName || selectedReceipt.name}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Roll Number</span>
                        <strong>{selectedReceipt.rollNumber || selectedReceipt.roll}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Department</span>
                        <strong>{selectedReceipt.department}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Fee Type</span>
                        <strong>{selectedReceipt.feeType}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Payment Method</span>
                        <strong>{selectedReceipt.paymentMethod || selectedReceipt.method}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Transaction ID</span>
                        <strong className="txn-id-text">{selectedReceipt.transactionId}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Date & Time</span>
                        <strong>{selectedReceipt.dateTime || selectedReceipt.date}</strong>
                      </div>
                    </div>

                    <div className="receipt-divider-dashed"></div>

                    <div className="receipt-amount-row">
                      <span>Total Paid</span>
                      <span className="receipt-amount">₹{selectedReceipt.amount}</span>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-secondary" onClick={() => downloadReceipt(selectedReceipt)}>
                    Download Receipt
                  </button>
                  <button type="button" className="btn-primary" onClick={() => setSelectedReceipt(null)}>Close</button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default PayFees;
