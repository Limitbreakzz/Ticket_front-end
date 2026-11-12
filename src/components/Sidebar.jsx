import { createPortal } from 'react-dom';
import { useApp } from '../context/AppContext';
import { ROLES, ROLE_INFO, NAV_CONFIG } from '../data/mockData';
import HelpModal from './HelpModal';

export default function Sidebar() {
  const { role, activeNav, setActiveNav, currentUser, tickets, showMobileSidebar, setShowMobileSidebar, showHelp, setShowHelp } = useApp();
  const info = ROLE_INFO[role];
  const sections = NAV_CONFIG[role] || [];

  const userDeptName =
    currentUser?.department?.name ||
    currentUser?.departmentName ||
    (typeof currentUser?.department === 'string' ? currentUser.department : null) ||
    currentUser?.dept?.name ||
    (typeof currentUser?.dept === 'string' ? currentUser.dept : null) ||
    currentUser?.departmentCode ||
    currentUser?.deptName ||
    info?.department ||
    'ส่วนกลาง';

  const getBadgeValue = (item) => {
    switch (item.id) {
      case 'all-tickets':
        return tickets.length;
      case 'approval':
        return tickets.filter(t => t.status === 'wait-approve' && t.assignedTo && t.assignedTo !== 'รอมอบหมาย').length;
      case 'escalated':
        return tickets.filter(t => ['high', 'critical'].includes(t.urgency) && !['closed', 'resolved', 'cancelled'].includes(t.status)).length;
      default:
        return item.badge || null;
    }
  };

  return (
    <>
      {showMobileSidebar && (
        <div
          className="sidebar-backdrop"
          onClick={() => setShowMobileSidebar(false)}
        />
      )}
      <aside className={`sidebar ${showMobileSidebar ? 'mobile-open' : ''}`}>
        {/* Brand Header */}
        <div
          className="sidebar-logo"
          onClick={() => { setActiveNav('dashboard'); setShowMobileSidebar(false); }}
          style={{ cursor: 'pointer', padding: '16px 18px 15px' }}
        >
          <div className="sidebar-logo-icon" style={{ width: 36, height: 36, borderRadius: 9 }}>
            <i className="fa-solid fa-ticket" style={{ color: '#fff', fontSize: 16 }} aria-hidden="true"></i>
          </div>
          <div className="sidebar-logo-text" style={{ gap: 1 }}>
            <span className="sidebar-logo-title" style={{ fontSize: 15.5, fontWeight: 700, letterSpacing: '-0.015em' }}>
              Ticket Hub
            </span>
            <span className="sidebar-logo-sub" style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500 }}>
              ระบบแจ้งปัญหาและประสานงาน
            </span>
          </div>
        </div>

        {/* Navigation Sections */}
        <nav className="sidebar-nav" style={{ padding: '10px 12px', flex: 1 }}>
          {sections.map(sec => {
            const filteredItems = sec.items.filter(item => {
              const isMobile = window.innerWidth <= 768;
              if (isMobile) {
                const bottomNavItems = {
                  [ROLES.EMPLOYEE]: ['dashboard', 'my-own-tickets', 'create-ticket', 'track', 'profile'],
                  [ROLES.MANAGER]: ['dashboard', 'dept-tickets', 'create-ticket', 'reports', 'profile'],
                  [ROLES.ADMIN]: ['dashboard', 'all-tickets', 'create-ticket', 'settings', 'profile']
                }[role] || [];
                if (bottomNavItems.includes(item.id)) return false;
              }
              return true;
            });

            if (filteredItems.length === 0) return null;

            return (
              <div key={sec.section} style={{ marginBottom: 6 }}>
                <div className="nav-section-label" style={{ padding: '12px 12px 6px', fontSize: 11, fontWeight: 600, color: '#64748b' }}>
                  {sec.section}
                </div>
                {filteredItems.map(item => {
                  const badgeVal = getBadgeValue(item);

                  if (['reports', 'sla'].includes(item.id)) {
                    return (
                      <div
                        key={item.id}
                        className={`nav-item desktop-only${activeNav === item.id ? ' active' : ''}`}
                        onClick={() => { setActiveNav(item.id); setShowMobileSidebar(false); }}
                        id={`nav-${item.id}`}
                      >
                        <span className="nav-icon">
                          <i className={`fa-solid fa-${item.icon}`} aria-hidden="true"></i>
                        </span>
                        <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</span>
                        {badgeVal > 0 && (
                          <span className={`nav-badge ${item.id === 'approval' ? 'orange' : item.id === 'escalated' ? '' : item.badgeColor || 'blue'}`}>
                            {badgeVal > 99 ? '99+' : badgeVal}
                          </span>
                        )}
                      </div>
                    );
                  }

                  if (item.id === 'settings') {
                    return (
                      <div key={item.id}>
                        <div
                          className={`nav-item mobile-only${activeNav === item.id || ['reports', 'sla'].includes(activeNav) ? ' active' : ''}`}
                          onClick={() => { setActiveNav(item.id); setShowMobileSidebar(false); }}
                          id={`nav-${item.id}-mobile`}
                        >
                          <span className="nav-icon">
                            <i className="fa-solid fa-gear" aria-hidden="true"></i>
                          </span>
                          <span>ควบคุมระบบ</span>
                        </div>
                        <div
                          className={`nav-item desktop-only${activeNav === item.id ? ' active' : ''}`}
                          onClick={() => { setActiveNav(item.id); setShowMobileSidebar(false); }}
                          id={`nav-${item.id}`}
                        >
                          <span className="nav-icon">
                            <i className={`fa-solid fa-${item.icon}`} aria-hidden="true"></i>
                          </span>
                          <span>{item.label}</span>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={item.id}
                      className={`nav-item${activeNav === item.id ? ' active' : ''}`}
                      onClick={() => { setActiveNav(item.id); setShowMobileSidebar(false); }}
                      id={`nav-${item.id}`}
                    >
                      <span className="nav-icon">
                        <i className={`fa-solid fa-${item.icon}`} aria-hidden="true"></i>
                      </span>
                      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</span>
                      {badgeVal > 0 && (
                        <span className={`nav-badge ${item.id === 'approval' ? 'orange' : item.id === 'escalated' ? '' : item.badgeColor || 'blue'}`}>
                          {badgeVal > 99 ? '99+' : badgeVal}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer: User Context & Help */}
        <div className="sidebar-footer" style={{ padding: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.06)', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div
            onClick={() => { setActiveNav('profile'); setShowMobileSidebar(false); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '9px 10px',
              borderRadius: 'var(--radius-md)',
              background: activeNav === 'profile' ? 'rgba(37, 99, 235, 0.2)' : 'rgba(255, 255, 255, 0.03)',
              border: `1px solid ${activeNav === 'profile' ? 'rgba(59, 130, 246, 0.4)' : 'rgba(255, 255, 255, 0.06)'}`,
              cursor: 'pointer',
              transition: 'var(--transition)'
            }}
            title="ตั้งค่าโปรไฟล์และบัญชี"
          >
            <div style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              overflow: 'hidden',
              background: info?.color || '#2563eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: 12,
              fontWeight: 700,
              flexShrink: 0,
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}>
              <img
                src={currentUser?.avatarUrl || '/profile.jpg'}
                alt="avatar"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {currentUser?.name || info?.name}
              </span>
              <span style={{ fontSize: 10.5, color: '#94a3b8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {info?.label} · {userDeptName}
              </span>
            </div>
            <i className="fa-solid fa-chevron-right" style={{ fontSize: 10, color: '#64748b' }} />
          </div>

          <button
            type="button"
            className="sidebar-footer-btn"
            onClick={() => setShowHelp(true)}
            style={{ width: '100%', background: 'transparent', border: 'none', textAlign: 'left', padding: '7px 10px', fontSize: 12 }}
          >
            <i className="fa-regular fa-circle-question" style={{ fontSize: 13.5, width: 18, textAlign: 'center' }} />
            <span>คู่มือการใช้งานระบบ</span>
          </button>
        </div>

        {showHelp && createPortal(
          <HelpModal onClose={() => setShowHelp(false)} />,
          document.body
        )}
      </aside>
    </>
  );
}
