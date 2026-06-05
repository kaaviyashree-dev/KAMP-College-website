import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import ProfileCard from '../../components/ProfileCard/ProfileCard';
import './StudentPortal.css';

function StudentPortal() {
  const roll = sessionStorage.getItem('studentRoll') || '2025CS001';
  const details = {
    Name: 'Student User',
    Department: 'Computer Science Engineering',
    Year: 'III Year',
    Section: 'A',
    'Roll Number': roll,
    CGPA: '8.7',
    Attendance: '92%',
  };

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

  return (
    <div className="page-shell">
      <Header title="Student Portal" />
      <div className="dashboard-layout portal-grid">
        <Sidebar items={menuItems} />
        <main className="content-area portal-main">
          <ProfileCard title="Student Profile" details={details} />
          <section className="portal-actions card">
            <h3>Quick Access</h3>
            <div className="portal-links">
              {['Hall Ticket', 'Results', 'Academic Calendar', 'Assignments', 'Exam Schedule', 'Certificates', 'Bonafide Request'].map(item => (
                <div key={item} className="portal-link">{item}</div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default StudentPortal;
