import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import './Sidebar.css';

const STUDENT_MENU = [
  { path: '/student/home', label: 'Home' },
  { path: '/student/about', label: 'About' },
  { path: '/student/gallery', label: 'Gallery' },
  { path: '/student/departments', label: 'Departments' },
  { path: '/student/portal', label: 'Student Portal' },
  { path: '/student/leave', label: 'Leave Form' },
  { path: '/student/pay-fees', label: 'Pay Fees' },
  { path: '/student/attendance', label: 'Attendance' },
  { path: '/student/marks', label: 'Marks' },
  { 
    label: 'Hostel Management',
    children: [
      { path: '/hostel/', label: 'Hostel Dashboard' },
      { path: '/hostel/allocations', label: 'Room Allocation' },
      { path: '/hostel/visitors', label: 'Visitor Management' },
      { path: '/hostel/leaves', label: 'Leave Management' },
      { path: '/hostel/complaints', label: 'Complaint Management' },
      { path: '/hostel/inventory', label: 'Inventory Management' },
      { path: '/hostel/fees', label: 'Hostel Fees' },
      { path: '/hostel/attendance', label: 'Hostel Attendance' },
      { path: '/hostel/announcements', label: 'Announcements' },
      { path: '/hostel/warden', label: 'Warden Details' },
    ]
  },
  { path: '/student/mess', label: 'Mess Management' },
  { path: '/student/events', label: 'Events' },
  { path: '/student/contact', label: 'Contact' },
  { path: '/student/profile', label: 'Profile' },
  { path: '/student/notifications', label: 'Notifications' },
  { path: '/student/settings', label: 'Settings' },
];

const STAFF_MENU = [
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

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openKeys, setOpenKeys] = useState({});
  const location = useLocation();

  const userRole = sessionStorage.getItem('userRole') || 'student';
  const activeStaffRole = sessionStorage.getItem('activeStaffRole') || 'Admin';

  // Helper to filter menu items based on role
  const getFilteredMenu = () => {
    if (userRole === 'student') return STUDENT_MENU;
    
    // Filter staff menu based on activeStaffRole
    return STAFF_MENU.filter(item => {
      // Check if root item has role restrictions
      if (item.roles && !item.roles.includes(activeStaffRole)) return false;

      // Filter children if present
      if (item.children) {
        const filteredChildren = item.children.filter(child => {
          return !child.roles || child.roles.includes(activeStaffRole);
        });
        if (filteredChildren.length === 0) return false;
        item.children = filteredChildren;
      }
      return true;
    });
  };

  const menuItems = getFilteredMenu();


  // Helper to check if a group item contains the currently active route
  const isGroupActive = (item) => {
    if (!item.children) return false;
    return item.children.some(child => {
      if (child.path === '/hostel/') {
        return location.pathname === '/hostel' || location.pathname === '/hostel/';
      }
      return location.pathname.startsWith(child.path);
    });
  };

  return (
    <aside className={`sidebar-shell ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-top">
        <div className="sidebar-brand-wrapper">
          <img className="sidebar-logo" src={logo} alt="KAMP Logo" />
          <h2 className="sidebar-title">KAMP College</h2>
        </div>
        <button type="button" className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? 'Open' : 'Hide'}
        </button>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item, idx) => {
          if (item.children) {
            const isOpen = openKeys[idx] !== undefined ? openKeys[idx] : isGroupActive(item);
            const activeClass = isGroupActive(item) ? 'group-active' : '';

            return (
              <div key={idx} className="sidebar-group">
                <div 
                  className={`sidebar-link group-header ${activeClass}`} 
                  onClick={() => setOpenKeys(s => ({ ...s, [idx]: !isOpen }))}
                >
                  <span>{item.label}</span>
                  <span className={`chev ${isOpen ? 'rotated' : ''}`}>▸</span>
                </div>
                {isOpen && (
                  <div className="sidebar-children">
                    {item.children.map(child => (
                      <NavLink key={child.path} to={child.path} className="sidebar-link child-link">
                        <span>{child.label}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink key={item.path} to={item.path} className="sidebar-link">
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;

