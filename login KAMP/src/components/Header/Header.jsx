import { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../SearchBar/SearchBar';
import NotificationBell from '../NotificationBell/NotificationBell';
import Menu from '../ThreeDotMenu/Menu';
import logo from '../../assets/images/logo.png';
import './Header.css';

function Header({ title }) {
  const navigate = useNavigate();
  const userRole = sessionStorage.getItem('userRole');
  
  // Set default active staff role to 'Admin' if not already set
  const [activeStaffRole, setActiveStaffRole] = useState(() => {
    const saved = sessionStorage.getItem('activeStaffRole');
    if (!saved && userRole === 'staff') {
      sessionStorage.setItem('activeStaffRole', 'Admin');
      return 'Admin';
    }
    return saved || 'Admin';
  });

  const loginLabel = userRole === 'staff' ? 'Staff Dashboard' : 'Student Dashboard';
  const userIdentity = useMemo(() => {
    if (userRole === 'student') return sessionStorage.getItem('studentRoll') || 'Student User';
    if (userRole === 'staff') {
      const email = sessionStorage.getItem('staffEmail') || 'staff@kamp.edu';
      return `${activeStaffRole} (${email.split('@')[0]})`;
    }
    return 'Guest';
  }, [userRole, activeStaffRole]);

  const handleRoleChange = (e) => {
    const newRole = e.target.value;
    sessionStorage.setItem('activeStaffRole', newRole);
    setActiveStaffRole(newRole);
    // Reload the page to ensure all role-based layout and query logic re-evaluates cleanly
    window.location.reload();
  };

  const handleLogoClick = () => {
    if (userRole === 'staff') navigate('/staff/dashboard');
    else if (userRole === 'student') navigate('/student/dashboard');
    else navigate('/');
  };

  return (
    <header className="header-shell">
      <div className="header-left" onClick={handleLogoClick}>
        <img className="header-logo" src={logo} alt="KAMP Logo" />
        <div>
          <div className="header-brand">KAMP College</div>
          <p className="header-subtitle">Engineering and Technology</p>
        </div>
      </div>
      <div className="header-center">
        <h1>{title}</h1>
      </div>
      <div className="header-right">
        {userRole === 'staff' && (
          <div className="role-switcher-container">
            <span className="role-switcher-label">🎭 Active Role:</span>
            <select 
              value={activeStaffRole} 
              onChange={handleRoleChange} 
              className="role-switcher-select"
            >
              <option value="Admin">Admin (Full Access)</option>
              <option value="Principal">Principal (Read-Only Audit)</option>
              <option value="HOD">HOD (CSE Dept Manager)</option>
              <option value="Staff">Staff (Personal View)</option>
            </select>
          </div>
        )}
        <SearchBar />
        <NotificationBell count={4} />
        <div className="header-avatar" title={userIdentity}>
          {activeStaffRole.charAt(0)}
        </div>
        <Menu />
      </div>
    </header>
  );
}

export default Header;

