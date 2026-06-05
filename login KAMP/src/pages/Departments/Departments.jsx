import { useState } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Departments.css';

// Import images from assets gallery
import labImg from '../../assets/gallery/laboratory.png';
import classroomImg from '../../assets/gallery/classroom.png';
import libraryImg from '../../assets/gallery/library.png';
import campusImg from '../../assets/gallery/campus.png';

const MENU_ITEMS = [
  { path: '/student/home',          label: 'Home' },
  { path: '/student/about',         label: 'About' },
  { path: '/student/gallery',       label: 'Gallery' },
  { path: '/student/departments',   label: 'Departments' },
  { path: '/student/portal',        label: 'Student Portal' },
  { path: '/student/leave',         label: 'Leave Form' },
  { path: '/student/pay-fees',      label: 'Pay Fees' },
  { path: '/student/attendance',    label: 'Attendance' },
  { path: '/student/marks',         label: 'Marks' },
  { path: '/student/hostel',        label: 'Hostel' },
  { path: '/student/mess',          label: 'Mess Management' },
  { path: '/student/events',        label: 'Events' },
  { path: '/student/contact',       label: 'Contact' },
  { path: '/student/profile',       label: 'Profile' },
  { path: '/student/notifications', label: 'Notifications' },
  { path: '/student/settings',      label: 'Settings' },
];

const INITIAL_DEPARTMENTS = [
  { 
    code: 'CSE',  
    title: 'Computer Science Engineering',  
    hod: 'Dr. Priya Sharma',   
    faculty: 28, 
    labs: 12, 
    placement: 95, 
    students: 520, 
    icon: 'computer', 
    color: '#5B0AA8', 
    category: 'Engineering',
    image: labImg,
    programs: ['B.E. CSE', 'M.E. CSE', 'Ph.D'],
    description: 'Empowering students with deep foundations in computer architecture, software engineering, algorithms, artificial intelligence, and state-of-the-art computational methodologies to build global technology leaders.'
  },
  { 
    code: 'IT',   
    title: 'Information Technology',        
    hod: 'Dr. Arun Kumar',     
    faculty: 24, 
    labs: 10, 
    placement: 92, 
    students: 460, 
    icon: 'network', 
    color: '#0891b2', 
    category: 'Technology',
    image: classroomImg,
    programs: ['B.E. IT', 'M.Sc IT'],
    description: 'Focusing on network engineering, cloud systems, cyber security, data analytics, and database management systems to deliver modern, robust enterprise IT solutions.'
  },
  { 
    code: 'AIDS', 
    title: 'AI & Data Science',             
    hod: 'Dr. Maya Nair',      
    faculty: 20, 
    labs: 8,  
    placement: 90, 
    students: 340, 
    icon: 'ai', 
    color: '#7c3aed', 
    category: 'Technology',
    image: campusImg,
    programs: ['B.Tech AI&DS'],
    description: 'Bridging the gap between theory and industry applications with advanced learning modules in machine learning, deep learning, cognitive computing, and big data engineering.'
  },
  { 
    code: 'ECE',  
    title: 'Electronics & Communication',   
    hod: 'Dr. Nisha Reddy',    
    faculty: 22, 
    labs: 11, 
    placement: 88, 
    students: 390, 
    icon: 'communication', 
    color: '#ea580c', 
    category: 'Engineering',
    image: labImg,
    programs: ['B.E. ECE', 'M.E. VLSI'],
    description: 'Fostering research and expertise in semiconductor devices, VLSI design, embedded systems, microprocessors, wireless signal processing, and antenna systems.'
  },
  { 
    code: 'EEE',  
    title: 'Electrical & Electronics',      
    hod: 'Dr. Ravi Prasad',    
    faculty: 18, 
    labs: 9,  
    placement: 85, 
    students: 360, 
    icon: 'electricity', 
    color: '#d97706', 
    category: 'Engineering',
    image: labImg,
    programs: ['B.E. EEE', 'M.E. Power'],
    description: 'Offering solid conceptual training in electrical machinery, power electronics, smart-grids, industrial automation, and sustainable renewable energy sources.'
  },
  { 
    code: 'MECH', 
    title: 'Mechanical Engineering',        
    hod: 'Dr. Mahesh Iyer',    
    faculty: 21, 
    labs: 14, 
    placement: 83, 
    students: 410, 
    icon: 'gear', 
    color: '#059669', 
    category: 'Engineering',
    image: labImg,
    programs: ['B.E. Mech', 'M.E. CAD/CAM'],
    description: 'Specializing in computer-aided design and manufacturing (CAD/CAM), thermal sciences, structural dynamics, robotics, and advanced materials engineering.'
  },
  { 
    code: 'CIVIL',
    title: 'Civil Engineering',             
    hod: 'Dr. Shalini Rajan',  
    faculty: 19, 
    labs: 10, 
    placement: 80, 
    students: 330, 
    icon: 'construction', 
    color: '#6b7280', 
    category: 'Engineering',
    image: classroomImg,
    programs: ['B.E. Civil', 'M.E. Structural'],
    description: 'Preparing engineers to design, build, and maintain safe, green, and resilient infrastructures including highways, bridges, structural buildings, and water management networks.'
  },
  { 
    code: 'BME',  
    title: 'Biomedical Engineering',        
    hod: 'Dr. Kirti Menon',    
    faculty: 16, 
    labs: 7,  
    placement: 78, 
    students: 290, 
    icon: 'microscope', 
    color: '#dc2626', 
    category: 'Engineering',
    image: labImg,
    programs: ['B.E. Biomedical'],
    description: 'Uniting mechanical/electrical engineering concepts with anatomical sciences to develop cutting-edge diagnostic devices, prosthetics, and medical instruments.'
  },
  { 
    code: 'CS',   
    title: 'Cyber Security',                
    hod: 'Dr. Rohan Pillai',   
    faculty: 14, 
    labs: 6,  
    placement: 89, 
    students: 270, 
    icon: 'shield', 
    color: '#1d4ed8', 
    category: 'Technology',
    image: classroomImg,
    programs: ['B.Tech Cyber Security'],
    description: 'Training candidates in cryptography, ethical hacking, digital forensics, network security, risk assessment, and protective cyber countermeasures.'
  },
  { 
    code: 'MBA',  
    title: 'Master of Business Admin',      
    hod: 'Dr. Meera Krishnan', 
    faculty: 15, 
    labs: 4,  
    placement: 91, 
    students: 240, 
    icon: 'business', 
    color: '#be185d', 
    category: 'Management',
    image: libraryImg,
    programs: ['MBA (General)', 'MBA (Finance)'],
    description: 'Nurturing modern corporate leaders and entrepreneurs through modules in marketing strategy, corporate finance, human resources, and business analytics.'
  },
];

const FILTERS = ['All', 'Engineering', 'Technology', 'Management'];

function getDeptIcon(iconName) {
  const normalized = (iconName || '').toLowerCase();
  
  if (normalized === 'computer' || normalized === 'cse') {
    return (
      <svg className="dept-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
        <polyline points="10 8 8 10 10 12"></polyline>
        <polyline points="14 8 16 10 14 12"></polyline>
      </svg>
    );
  }
  if (normalized === 'network' || normalized === 'it') {
    return (
      <svg className="dept-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
    );
  }
  if (normalized === 'ai' || normalized === 'aids' || normalized === 'ai & ds' || normalized === 'ai/robot') {
    return (
      <svg className="dept-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="10" rx="2"></rect>
        <circle cx="12" cy="5" r="2"></circle>
        <path d="M12 7v4"></path>
        <line x1="8" y1="15" x2="8.01" y2="15"></line>
        <line x1="16" y1="15" x2="16.01" y2="15"></line>
        <path d="M9 18h6"></path>
      </svg>
    );
  }
  if (normalized === 'communication' || normalized === 'ece' || normalized === 'signal') {
    return (
      <svg className="dept-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.55a11 11 0 0 1 14.08 0"></path>
        <path d="M1.42 9a16 16 0 0 1 21.16 0"></path>
        <path d="M8.58 16.14a6 6 0 0 1 6.84 0"></path>
        <circle cx="12" cy="19" r="1"></circle>
      </svg>
    );
  }
  if (normalized === 'electricity' || normalized === 'eee' || normalized === 'lightning') {
    return (
      <svg className="dept-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
      </svg>
    );
  }
  if (normalized === 'gear' || normalized === 'mech' || normalized === 'mechanical') {
    return (
      <svg className="dept-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
      </svg>
    );
  }
  if (normalized === 'construction' || normalized === 'civil' || normalized === 'building') {
    return (
      <svg className="dept-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
        <line x1="9" y1="22" x2="9" y2="16"></line>
        <line x1="15" y1="22" x2="15" y2="16"></line>
        <line x1="9" y1="16" x2="15" y2="16"></line>
        <path d="M9 6h6M9 10h6M9 14h6"></path>
      </svg>
    );
  }
  if (normalized === 'business' || normalized === 'mba' || normalized === 'chart') {
    return (
      <svg className="dept-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"></line>
        <line x1="12" y1="20" x2="12" y2="4"></line>
        <line x1="6" y1="20" x2="6" y2="14"></line>
      </svg>
    );
  }
  if (normalized === 'shield' || normalized === 'cs' || normalized === 'security') {
    return (
      <svg className="dept-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
      </svg>
    );
  }
  if (normalized === 'microscope' || normalized === 'bme' || normalized === 'dna') {
    return (
      <svg className="dept-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 18h8M3 22h18M12 6a4 4 0 1 0-4 4h4zM12 10v8M9 14h6"></path>
      </svg>
    );
  }
  
  return (
    <svg className="dept-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
  );
}

export default function Departments() {
  const [departmentsList, setDepartmentsList] = useState(INITIAL_DEPARTMENTS);
  const [search,        setSearch]       = useState('');
  const [activeFilter,  setActiveFilter] = useState('All');
  const [selectedDept,  setSelectedDept] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form states for Add Department
  const [newDeptName, setNewDeptName] = useState('');
  const [newDeptIcon, setNewDeptIcon] = useState('computer');
  const [newDeptHod, setNewDeptHod] = useState('');
  const [newDeptDesc, setNewDeptDesc] = useState('');

  const filtered = departmentsList.filter(d => {
    const matchSearch = d.title.toLowerCase().includes(search.toLowerCase()) ||
                        d.code.toLowerCase().includes(search.toLowerCase()) ||
                        d.hod.toLowerCase().includes(search.toLowerCase());
    const matchFilter = activeFilter === 'All' || d.category === activeFilter;
    return matchSearch && matchFilter;
  });

  const totalStudents = departmentsList.reduce((s, d) => s + d.students, 0);
  const totalFaculty  = departmentsList.reduce((s, d) => s + d.faculty, 0);
  const avgPlacement  = departmentsList.length > 0 
    ? Math.round(departmentsList.reduce((s, d) => s + d.placement, 0) / departmentsList.length)
    : 0;

  const handleAddDept = (e) => {
    e.preventDefault();
    if (!newDeptName.trim() || !newDeptHod.trim() || !newDeptDesc.trim()) return;

    // Generate code from department name initials
    const words = newDeptName.trim().split(/\s+/);
    let code = '';
    if (words.length >= 2) {
      code = (words[0][0] + words[1][0]).toUpperCase();
    } else {
      code = newDeptName.trim().substring(0, 4).toUpperCase();
    }

    // Ensure code is unique
    let uniqueCode = code;
    let counter = 1;
    while (departmentsList.some(d => d.code === uniqueCode)) {
      uniqueCode = `${code}${counter}`;
      counter++;
    }

    // Determine category based on name
    let category = 'Engineering';
    const upperName = newDeptName.toUpperCase();
    if (upperName.includes('MANAGEMENT') || upperName.includes('BUSINESS') || upperName.includes('MBA') || upperName.includes('ADMIN')) {
      category = 'Management';
    } else if (upperName.includes('TECH') || upperName.includes('INFORMATION') || upperName.includes('COMPUTER') || upperName.includes('AI') || upperName.includes('DATA') || upperName.includes('CYBER') || upperName.includes('NETWORK')) {
      category = 'Technology';
    }

    // Map a dynamic image based on category
    let image = labImg;
    if (category === 'Management') {
      image = libraryImg;
    } else if (category === 'Technology') {
      image = classroomImg;
    }

    const presetColors = ['#5B0AA8', '#0891b2', '#7c3aed', '#ea580c', '#d97706', '#059669', '#1d4ed8', '#be185d'];
    const color = presetColors[departmentsList.length % presetColors.length];

    const newDept = {
      code: uniqueCode,
      title: newDeptName.trim(),
      hod: newDeptHod.trim(),
      description: newDeptDesc.trim(),
      icon: newDeptIcon,
      category: category,
      color: color,
      image: image,
      students: Math.floor(Math.random() * 200) + 150,
      faculty: Math.floor(Math.random() * 15) + 10,
      labs: Math.floor(Math.random() * 6) + 4,
      placement: Math.floor(Math.random() * 15) + 80,
      programs: [`B.E. ${uniqueCode}`, `M.E. ${uniqueCode}`]
    };

    setDepartmentsList([...departmentsList, newDept]);

    // Reset fields
    setNewDeptName('');
    setNewDeptIcon('computer');
    setNewDeptHod('');
    setNewDeptDesc('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="page-shell">
      <Header title="Departments" />
      <div className="dashboard-layout">
        <Sidebar items={MENU_ITEMS} />
        <main className="content-area depts-content">

          {/* ── Page Header ── */}
          <div className="depts-page-header">
            <div>
              <h1 className="depts-page-title">Academic Departments</h1>
              <p className="depts-page-sub">Explore all departments, faculty, labs, and placement records</p>
            </div>
            <div className="depts-header-actions">
              <div className="depts-header-search">
                <span className="depts-search-icon">🔍</span>
                <input
                  className="depts-search-input"
                  placeholder="Search department or HOD..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <button className="add-dept-btn" onClick={() => setIsAddModalOpen(true)}>
                <span className="add-dept-btn-icon">+</span> Add Department
              </button>
            </div>
          </div>

          {/* ── Stats Row ── */}
          <div className="depts-stats-row">
            <div className="depts-stat-card" style={{ '--dc': '#5B0AA8' }}>
              <span className="depts-stat-icon">🏛️</span>
              <span className="depts-stat-val">{departmentsList.length}</span>
              <span className="depts-stat-lbl">Departments</span>
            </div>
            <div className="depts-stat-card" style={{ '--dc': '#0891b2' }}>
              <span className="depts-stat-icon">👨‍🎓</span>
              <span className="depts-stat-val">{totalStudents.toLocaleString()}</span>
              <span className="depts-stat-lbl">Total Students</span>
            </div>
            <div className="depts-stat-card" style={{ '--dc': '#16a34a' }}>
              <span className="depts-stat-icon">👩‍🏫</span>
              <span className="depts-stat-val">{totalFaculty}</span>
              <span className="depts-stat-lbl">Faculty Members</span>
            </div>
            <div className="depts-stat-card" style={{ '--dc': '#ea580c' }}>
              <span className="depts-stat-icon">🏆</span>
              <span className="depts-stat-val">{avgPlacement}%</span>
              <span className="depts-stat-lbl">Avg Placement</span>
            </div>
          </div>

          {/* ── Filter Tabs ── */}
          <nav className="depts-filters">
            {FILTERS.map(f => (
              <button
                key={f}
                className={`depts-filter-btn ${activeFilter === f ? 'depts-filter-btn--active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
                <span className="depts-filter-count">
                  {f === 'All' ? departmentsList.length : departmentsList.filter(d => d.category === f).length}
                </span>
              </button>
            ))}
          </nav>

          {/* ── Department Cards Grid ── */}
          <div className="depts-grid">
            {filtered.map(dept => (
              <article
                key={dept.code}
                className="dept-card"
                style={{ '--dept-color': dept.color }}
              >
                <div className="dept-card-image-wrapper">
                  <img className="dept-card-image" src={dept.image} alt={dept.title} />
                  <div className="dept-card-logo-container">
                    {getDeptIcon(dept.icon)}
                  </div>
                </div>
                
                <h3 className="dept-card-name">{dept.title}</h3>
                
                <button
                  className="dept-view-btn"
                  onClick={() => setSelectedDept(dept)}
                >
                  View Department
                </button>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="depts-empty">
              <span>🏛️</span>
              <p>No departments found matching your search.</p>
            </div>
          )}

        </main>
      </div>

      {/* ── View Department Modal ── */}
      {selectedDept && (
        <div className="dept-modal-overlay" onClick={() => setSelectedDept(null)}>
          <div className="dept-modal-content" onClick={e => e.stopPropagation()}>
            <button className="dept-modal-close" onClick={() => setSelectedDept(null)}>&times;</button>
            
            <div className="dept-modal-cover-wrapper">
              <img className="dept-modal-cover" src={selectedDept.image} alt={selectedDept.title} />
              <div className="dept-modal-cover-overlay"></div>
            </div>

            <div className="dept-modal-header" style={{ '--dept-color': selectedDept.color }}>
              <div className="dept-modal-icon-container">
                {getDeptIcon(selectedDept.icon)}
              </div>
              <div className="dept-modal-title-wrap">
                <span className="dept-modal-code">{selectedDept.code}</span>
                <h2 className="dept-modal-title">{selectedDept.title}</h2>
              </div>
            </div>
            
            <div className="dept-modal-body">
              <div className="dept-modal-hod-card">
                <div className="dept-modal-hod-avatar" style={{ backgroundColor: `${selectedDept.color}15`, color: selectedDept.color }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div>
                  <div className="dept-modal-hod-label">Head of Department</div>
                  <div className="dept-modal-hod-name">{selectedDept.hod}</div>
                </div>
              </div>
              
              <div className="dept-modal-description">
                <h3 className="dept-modal-section-title">About Department</h3>
                <p className="dept-modal-text">{selectedDept.description || 'No description available for this department.'}</p>
              </div>
              
              <div className="dept-modal-stats-grid">
                <div className="dept-modal-stat-box">
                  <span className="dept-modal-stat-val" style={{ color: selectedDept.color }}>{selectedDept.students}</span>
                  <span className="dept-modal-stat-lbl">Students</span>
                </div>
                <div className="dept-modal-stat-box">
                  <span className="dept-modal-stat-val" style={{ color: selectedDept.color }}>{selectedDept.faculty}</span>
                  <span className="dept-modal-stat-lbl">Faculty</span>
                </div>
                <div className="dept-modal-stat-box">
                  <span className="dept-modal-stat-val" style={{ color: selectedDept.color }}>{selectedDept.labs}</span>
                  <span className="dept-modal-stat-lbl">Laboratories</span>
                </div>
                <div className="dept-modal-stat-box">
                  <span className="dept-modal-stat-val" style={{ color: selectedDept.color }}>{selectedDept.placement}%</span>
                  <span className="dept-modal-stat-lbl">Placement Rate</span>
                </div>
              </div>
              
              {selectedDept.programs && selectedDept.programs.length > 0 && (
                <div className="dept-modal-programs">
                  <h3 className="dept-modal-section-title">Programs Offered</h3>
                  <div className="dept-modal-program-badges">
                    {selectedDept.programs.map(prog => (
                      <span key={prog} className="dept-modal-badge" style={{ '--dept-color': selectedDept.color }}>
                        {prog}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Add Department Modal ── */}
      {isAddModalOpen && (
        <div className="dept-modal-overlay" onClick={() => setIsAddModalOpen(false)}>
          <div className="dept-modal-content dept-modal-add" onClick={e => e.stopPropagation()}>
            <button className="dept-modal-close" onClick={() => setIsAddModalOpen(false)}>&times;</button>
            
            <div className="dept-modal-header-simple">
              <h2 className="dept-modal-title">Add New Department</h2>
              <p className="dept-modal-sub">Create a new academic department dynamic entity</p>
            </div>
            
            <form onSubmit={handleAddDept} className="dept-add-form">
              <div className="form-group">
                <label className="form-label" htmlFor="dept-name">Department Name</label>
                <input
                  id="dept-name"
                  type="text"
                  className="form-input"
                  placeholder="e.g. Chemical Engineering"
                  value={newDeptName}
                  onChange={e => setNewDeptName(e.target.value)}
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="dept-icon">Department Logo / Icon</label>
                <select
                  id="dept-icon"
                  className="form-input form-select"
                  value={newDeptIcon}
                  onChange={e => setNewDeptIcon(e.target.value)}
                  required
                >
                  <option value="computer">💻 Computer / Code</option>
                  <option value="network">🌐 Network / Globe</option>
                  <option value="ai">🤖 AI / Robot</option>
                  <option value="communication">📡 Communication / Signal</option>
                  <option value="electricity">⚡ Electric / Lightning</option>
                  <option value="gear">⚙️ Gear</option>
                  <option value="construction">🏗️ Construction / Building</option>
                  <option value="business">💼 Business / Chart</option>
                  <option value="shield">🔐 Shield / Security</option>
                  <option value="microscope">🔬 Microscope / DNA</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="dept-hod">HOD Name</label>
                <input
                  id="dept-hod"
                  type="text"
                  className="form-input"
                  placeholder="e.g. Dr. Arthur Dent"
                  value={newDeptHod}
                  onChange={e => setNewDeptHod(e.target.value)}
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="dept-desc">Description</label>
                <textarea
                  id="dept-desc"
                  className="form-input form-textarea"
                  placeholder="Describe the department curriculum, vision, and objectives..."
                  value={newDeptDesc}
                  onChange={e => setNewDeptDesc(e.target.value)}
                  rows="4"
                  required
                />
              </div>
              
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setIsAddModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Department
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
