import React from 'react';

// Color theme details:
// Primary: #2563EB (Blue)
// Secondary: #14B8A6 (Teal)

export function StaffShieldLogo({ size = 100, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Shield Background */}
      <path d="M100 20C130 20 170 30 170 70C170 120 135 165 100 180C65 165 30 120 30 70C30 30 70 20 100 20Z" fill="url(#shield_grad)" stroke="#2563EB" strokeWidth="4" strokeLinejoin="round"/>
      
      {/* User Icon inside Shield */}
      <circle cx="100" cy="85" r="24" fill="#ffffff" stroke="#14B8A6" strokeWidth="4" />
      <path d="M60 140C60 120 75 110 100 110C125 110 140 120 140 140" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      
      {/* Checkmark */}
      <circle cx="135" cy="135" r="16" fill="#22C55E" />
      <path d="M127 135L132 140L143 129" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <defs>
        <linearGradient id="shield_grad" x1="100" y1="20" x2="100" y2="180" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AcademicStaffLogo({ size = 100, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Background circle */}
      <circle cx="100" cy="100" r="80" fill="url(#acad_grad)" />
      
      {/* People Group */}
      <circle cx="70" cy="115" r="14" fill="#ffffff" />
      <path d="M46 150C46 135 56 128 70 128C84 128 94 135 94 150" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />

      <circle cx="130" cy="115" r="14" fill="#ffffff" />
      <path d="M106 150C106 135 116 128 130 128C144 128 154 135 154 150" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />

      {/* Center teacher with graduation cap */}
      <circle cx="100" cy="90" r="18" fill="#14B8A6" stroke="#ffffff" strokeWidth="3" />
      <path d="M70 135C70 118 82 110 100 110C118 110 130 118 130 135" fill="#14B8A6" stroke="#ffffff" strokeWidth="3" />
      
      {/* Cap */}
      <path d="M100 55L125 65L100 75L75 65L100 55Z" fill="#1E293B" stroke="#ffffff" strokeWidth="2" />
      <path d="M85 69V82" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
      <circle cx="85" cy="83" r="2" fill="#F59E0B" />

      <defs>
        <linearGradient id="acad_grad" x1="100" y1="20" x2="100" y2="180" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1E293B" />
          <stop offset="1" stopColor="#0F172A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function DepartmentManagementLogo({ size = 100, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="200" height="200" rx="36" fill="url(#dept_grad)" />
      
      {/* Org chart links */}
      <path d="M100 70V100M100 100H55V120M100 100H145V120M100 45V55" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" />
      
      {/* Head Node (HOD) */}
      <rect x="75" y="35" width="50" height="30" rx="6" fill="#2563EB" stroke="#ffffff" strokeWidth="2" />
      <circle cx="100" cy="50" r="6" fill="#ffffff" />
      
      {/* Sub Nodes */}
      <rect x="30" y="120" width="50" height="30" rx="6" fill="#1E293B" stroke="#14B8A6" strokeWidth="2" />
      <circle cx="55" cy="135" r="5" fill="#14B8A6" />

      <rect x="120" y="120" width="50" height="30" rx="6" fill="#1E293B" stroke="#14B8A6" strokeWidth="2" />
      <circle cx="145" cy="135" r="5" fill="#14B8A6" />

      {/* Decorative connection dots */}
      <circle cx="100" cy="100" r="4" fill="#14B8A6" />

      <defs>
        <linearGradient id="dept_grad" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0F172A" />
          <stop offset="1" stopColor="#1E293B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AttendanceTrackerLogo({ size = 100, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Calendar frame */}
      <rect x="35" y="45" width="130" height="120" rx="16" fill="#ffffff" stroke="#2563EB" strokeWidth="6" />
      
      {/* Calendar top binder */}
      <rect x="35" y="45" width="130" height="30" rx="6" fill="#2563EB" />
      <circle cx="65" cy="45" r="6" fill="#0F172A" />
      <circle cx="135" cy="45" r="6" fill="#0F172A" />
      
      {/* Grid cells represented */}
      <rect x="55" y="90" width="20" height="20" rx="4" fill="#ede9ff" />
      <rect x="90" y="90" width="20" height="20" rx="4" fill="#ede9ff" />
      <rect x="125" y="90" width="20" height="20" rx="4" fill="#ede9ff" />
      <rect x="55" y="125" width="20" height="20" rx="4" fill="#ede9ff" />

      {/* Large checkmark for active status */}
      <circle cx="120" cy="130" r="30" fill="#14B8A6" stroke="#ffffff" strokeWidth="4" />
      <path d="M108 130L116 138L132 122" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

      {/* User overlay badge */}
      <circle cx="170" cy="45" r="22" fill="#22C55E" stroke="#ffffff" strokeWidth="3" />
      <path d="M158 55C158 50 163 47 170 47C177 47 182 50 182 55" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="170" cy="39" r="5" fill="#ffffff" />
    </svg>
  );
}

export function SmartFacultyManagementLogo({ size = 100, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="100" cy="100" r="90" fill="url(#smart_grad)" stroke="#14B8A6" strokeWidth="2" />
      
      {/* Analytics Graph Lines */}
      <path d="M40 140L75 110L115 125L160 75" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 140H160" stroke="#475569" strokeWidth="2" strokeDasharray="4 4" />
      
      {/* Analytics Nodes */}
      <circle cx="75" cy="110" r="5" fill="#ffffff" stroke="#14B8A6" strokeWidth="2" />
      <circle cx="115" cy="125" r="5" fill="#ffffff" stroke="#14B8A6" strokeWidth="2" />
      <circle cx="160" cy="75" r="6" fill="#22C55E" />

      {/* Modern Human Icon Overlay */}
      <g transform="translate(10, -5)">
        <circle cx="85" cy="70" r="18" fill="#2563EB" stroke="#ffffff" strokeWidth="3" />
        <path d="M55 115C55 98 68 92 85 92C102 92 115 98 115 115" fill="#2563EB" stroke="#ffffff" strokeWidth="3" />
      </g>

      <defs>
        <linearGradient id="smart_grad" x1="100" y1="10" x2="100" y2="190" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0F172A" />
          <stop offset="1" stopColor="#1E293B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const logoList = [
  {
    id: 'shield',
    name: 'Staff Shield Logo',
    description: 'Represents protection, validation, and check-in success. Suitable for general staff administration and authentication portals.',
    component: StaffShieldLogo,
    svgString: `<svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M100 20C130 20 170 30 170 70C170 120 135 165 100 180C65 165 30 120 30 70C30 30 70 20 100 20Z" fill="url(#shield_grad)" stroke="#2563EB" strokeWidth="4" strokeLinejoin="round"/>
  <circle cx="100" cy="85" r="24" fill="#ffffff" stroke="#14B8A6" strokeWidth="4" />
  <path d="M60 140C60 120 75 110 100 110C125 110 140 120 140 140" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
  <circle cx="135" cy="135" r="16" fill="#22C55E" />
  <path d="M127 135L132 140L143 129" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  <defs>
    <linearGradient id="shield_grad" x1="100" y1="20" x2="100" y2="180" gradientUnits="userSpaceOnUse">
      <stop stopColor="#2563EB" />
      <stop offset="1" stopColor="#1D4ED8" />
    </linearGradient>
  </defs>
</svg>`
  },
  {
    id: 'academic',
    name: 'Academic Staff Logo',
    description: 'Focuses on the core academic and faculty groups. Combines a group of people with a central lecturer wearing a graduation cap.',
    component: AcademicStaffLogo,
    svgString: `<svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="100" cy="100" r="80" fill="url(#acad_grad)" />
  <circle cx="70" cy="115" r="14" fill="#ffffff" />
  <path d="M46 150C46 135 56 128 70 128C84 128 94 135 94 150" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
  <circle cx="130" cy="115" r="14" fill="#ffffff" />
  <path d="M106 150C106 135 116 128 130 128C144 128 154 135 154 150" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
  <circle cx="100" cy="90" r="18" fill="#14B8A6" stroke="#ffffff" strokeWidth="3" />
  <path d="M70 135C70 118 82 110 100 110C118 110 130 118 130 135" fill="#14B8A6" stroke="#ffffff" strokeWidth="3" />
  <path d="M100 55L125 65L100 75L75 65L100 55Z" fill="#1E293B" stroke="#ffffff" strokeWidth="2" />
  <path d="M85 69V82" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
  <circle cx="85" cy="83" r="2" fill="#F59E0B" />
  <defs>
    <linearGradient id="acad_grad" x1="100" y1="20" x2="100" y2="180" gradientUnits="userSpaceOnUse">
      <stop stopColor="#1E293B" />
      <stop offset="1" stopColor="#0F172A" />
    </linearGradient>
  </defs>
</svg>`
  },
  {
    id: 'department',
    name: 'Department Management Logo',
    description: 'Reflects organization charts, hierarchy, and department head assignments. Ideal for administrative structures and planning.',
    component: DepartmentManagementLogo,
    svgString: `<svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="200" height="200" rx="36" fill="url(#dept_grad)" />
  <path d="M100 70V100M100 100H55V120M100 100H145V120M100 45V55" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" />
  <rect x="75" y="35" width="50" height="30" rx="6" fill="#2563EB" stroke="#ffffff" strokeWidth="2" />
  <circle cx="100" cy="50" r="6" fill="#ffffff" />
  <rect x="30" y="120" width="50" height="30" rx="6" fill="#1E293B" stroke="#14B8A6" strokeWidth="2" />
  <circle cx="55" cy="135" r="5" fill="#14B8A6" />
  <rect x="120" y="120" width="50" height="30" rx="6" fill="#1E293B" stroke="#14B8A6" strokeWidth="2" />
  <circle cx="145" cy="135" r="5" fill="#14B8A6" />
  <circle cx="100" cy="100" r="4" fill="#14B8A6" />
  <defs>
    <linearGradient id="dept_grad" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
      <stop stopColor="#0F172A" />
      <stop offset="1" stopColor="#1E293B" />
    </linearGradient>
  </defs>
</svg>`
  },
  {
    id: 'attendance',
    name: 'Attendance Tracker Logo',
    description: 'Direct symbol of schedules, calendars, check-ins, and timelines. Features a grid frame and verified badge overlay.',
    component: AttendanceTrackerLogo,
    svgString: `<svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="35" y="45" width="130" height="120" rx="16" fill="#ffffff" stroke="#2563EB" strokeWidth="6" />
  <rect x="35" y="45" width="130" height="30" rx="6" fill="#2563EB" />
  <circle cx="65" cy="45" r="6" fill="#0F172A" />
  <circle cx="135" cy="45" r="6" fill="#0F172A" />
  <rect x="55" y="90" width="20" height="20" rx="4" fill="#ede9ff" />
  <rect x="90" y="90" width="20" height="20" rx="4" fill="#ede9ff" />
  <rect x="125" y="90" width="20" height="20" rx="4" fill="#ede9ff" />
  <rect x="55" y="125" width="20" height="20" rx="4" fill="#ede9ff" />
  <circle cx="120" cy="130" r="30" fill="#14B8A6" stroke="#ffffff" strokeWidth="4" />
  <path d="M108 130L116 138L132 122" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  <circle cx="170" cy="45" r="22" fill="#22C55E" stroke="#ffffff" strokeWidth="3" />
  <path d="M158 55C158 50 163 47 170 47C177 47 182 50 182 55" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
  <circle cx="170" cy="39" r="5" fill="#ffffff" />
</svg>`
  },
  {
    id: 'smart',
    name: 'Smart Faculty Management Logo',
    description: 'Modern human icon coupled with analytics graph lines. Communicates data-driven personnel appraisals and performance tracking.',
    component: SmartFacultyManagementLogo,
    svgString: `<svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="100" cy="100" r="90" fill="url(#smart_grad)" stroke="#14B8A6" strokeWidth="2" />
  <path d="M40 140L75 110L115 125L160 75" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  <path d="M40 140H160" stroke="#475569" strokeWidth="2" strokeDasharray="4 4" />
  <circle cx="75" cy="110" r="5" fill="#ffffff" stroke="#14B8A6" strokeWidth="2" />
  <circle cx="115" cy="125" r="5" fill="#ffffff" stroke="#14B8A6" strokeWidth="2" />
  <circle cx="160" cy="75" r="6" fill="#22C55E" />
  <g transform="translate(10, -5)">
    <circle cx="85" cy="70" r="18" fill="#2563EB" stroke="#ffffff" strokeWidth="3" />
    <path d="M55 115C55 98 68 92 85 92C102 92 115 98 115 115" fill="#2563EB" stroke="#ffffff" strokeWidth="3" />
  </g>
  <defs>
    <linearGradient id="smart_grad" x1="100" y1="10" x2="100" y2="190" gradientUnits="userSpaceOnUse">
      <stop stopColor="#0F172A" />
      <stop offset="1" stopColor="#1E293B" />
    </linearGradient>
  </defs>
</svg>`
  }
];

export function LogoBrandingPanel() {
  const handleCopy = (svgText, name) => {
    navigator.clipboard.writeText(svgText)
      .then(() => alert(`${name} SVG markup copied to clipboard!`))
      .catch(() => alert('Failed to copy to clipboard.'));
  };

  return (
    <div className="branding-panel-container animate-fade-in">
      <div className="branding-header">
        <h2 className="branding-title">ERP Brand Identity Showcase</h2>
        <p className="branding-subtitle">Explore, test, and extract the 5 official SVG logo concepts designed in Flat modern style matching the college colors (#2563EB, #14B8A6).</p>
      </div>

      <div className="logo-variations-grid">
        {logoList.map(logo => {
          const LogoComp = logo.component;
          return (
            <div key={logo.id} className="logo-card">
              <div className="logo-preview-box">
                <LogoComp size={130} />
              </div>
              <div className="logo-card-info">
                <h3>{logo.name}</h3>
                <p>{logo.description}</p>
                <div className="logo-card-actions">
                  <button 
                    className="copy-btn" 
                    onClick={() => handleCopy(logo.svgString, logo.name)}
                  >
                    📋 Copy SVG Code
                  </button>
                  <a 
                    className="download-btn-link"
                    href={`data:image/svg+xml;utf8,${encodeURIComponent(logo.svgString)}`}
                    download={`${logo.id}_logo.svg`}
                  >
                    💾 Download SVG
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
