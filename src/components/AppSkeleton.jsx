export default function AppSkeleton() {
  return (
    <div className="app-layout" style={{ pointerEvents: 'none', userSelect: 'none' }}>
      {/* Sidebar Skeleton (hidden on mobile automatically by app-layout CSS rules) */}
      <aside className="sidebar">
        {/* Logo Section */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon skeleton-shimmer" style={{ background: 'rgba(255,255,255,0.06)' }}></div>
          <div className="sidebar-logo-text" style={{ gap: '4px' }}>
            <div className="skeleton-shimmer" style={{ width: '80px', height: '14px', borderRadius: '4px', background: 'rgba(255,255,255,0.08)' }} />
          </div>
        </div>

        {/* Navigation Section */}
        <nav className="sidebar-nav" style={{ padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {[1, 2].map(sectionIndex => (
            <div key={sectionIndex} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* Section Header */}
              <div className="skeleton-shimmer" style={{ width: '60px', height: '10px', borderRadius: '3px', background: 'rgba(255,255,255,0.04)', marginBottom: '4px' }} />
              {/* Nav Items */}
              {[1, 2, 3].map(itemIndex => (
                <div key={itemIndex} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 0' }}>
                  <div className="skeleton-shimmer" style={{ width: '18px', height: '18px', borderRadius: '4px', background: 'rgba(255,255,255,0.06)' }} />
                  <div className="skeleton-shimmer" style={{ width: '110px', height: '12px', borderRadius: '3px', background: 'rgba(255,255,255,0.06)' }} />
                </div>
              ))}
            </div>
          ))}
        </nav>

        {/* Footer Section */}
        <div className="sidebar-footer" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="skeleton-shimmer" style={{ width: '16px', height: '16px', borderRadius: '4px', background: 'rgba(255,255,255,0.04)' }} />
            <div className="skeleton-shimmer" style={{ width: '100px', height: '10px', borderRadius: '3px', background: 'rgba(255,255,255,0.04)' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '6px 0' }}>
            <div className="skeleton-shimmer" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
              <div className="skeleton-shimmer" style={{ width: '80px', height: '12px', borderRadius: '3px', background: 'rgba(255,255,255,0.06)' }} />
              <div className="skeleton-shimmer" style={{ width: '120px', height: '10px', borderRadius: '3px', background: 'rgba(255,255,255,0.04)' }} />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Pane */}
      <div className="main-content">
        {/* Topbar Skeleton */}
        <header className="topbar" style={{ justifyContent: 'space-between', display: 'flex', alignItems: 'center' }}>
          {/* Brand Logo (Visible on mobile, hidden on desktop in CSS) */}
          <div className="topbar-brand" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="skeleton-shimmer" style={{ width: '32px', height: '32px', borderRadius: '8px' }} />
            <div className="skeleton-shimmer" style={{ width: '80px', height: '14px', borderRadius: '4px' }} />
          </div>
          <div className="topbar-separator"></div>

          {/* Breadcrumbs Placeholder (Visible on desktop, hidden on mobile in CSS) */}
          <div className="topbar-left" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="skeleton-shimmer" style={{ width: '60px', height: '12px', borderRadius: '3px' }} />
            <span className="topbar-separator" style={{ color: 'var(--text-muted)', fontSize: '12px' }}>/</span>
            <div className="skeleton-shimmer" style={{ width: '80px', height: '12px', borderRadius: '3px' }} />
          </div>

          {/* Topbar Actions */}
          <div className="topbar-actions" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Create Ticket Button placeholder (Visible on desktop, hidden on mobile in CSS) */}
            <div className="skeleton-shimmer topbar-create-btn" style={{ width: '90px', height: '32px', borderRadius: 'var(--radius-md)' }} />
            {/* Bell Notification Icon placeholder */}
            <div className="skeleton-shimmer icon-btn" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
            {/* User Profile block placeholder */}
            <div className="topbar-profile-box" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--primary-bg)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-lg)', padding: '6px 12px' }}>
              <div className="skeleton-shimmer topbar-profile-avatar-container" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
              <div className="topbar-profile-info" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div className="skeleton-shimmer topbar-profile-name" style={{ width: '70px', height: '11px', borderRadius: '3px' }} />
                <div className="topbar-profile-badges" style={{ display: 'flex', gap: '3px' }}>
                  <div className="skeleton-shimmer topbar-profile-role-badge" style={{ width: '40px', height: '9px', borderRadius: '3px' }} />
                  <div className="skeleton-shimmer topbar-profile-dept-badge" style={{ width: '45px', height: '9px', borderRadius: '3px' }} />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content View Skeleton */}
        <main className="page-content" style={{ position: 'relative' }}>
          {/* Subtle Watermark Branding Identity Layer (Matching Login View & App.jsx) */}
          <div className="app-watermark-container" aria-hidden="true" style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
            <img 
              src="/icon.png" 
              alt="" 
              style={{ 
                position: 'absolute', 
                top: '-80px', 
                right: '-100px', 
                width: 480, 
                height: 480, 
                opacity: 0.045, 
                filter: 'grayscale(100%)',
                transform: 'rotate(15deg)'
              }} 
            />
            <img 
              src="/icon.png" 
              alt="" 
              style={{ 
                position: 'absolute', 
                bottom: '-120px', 
                left: '-80px', 
                width: 540, 
                height: 540, 
                opacity: 0.04, 
                filter: 'grayscale(100%)',
                transform: 'rotate(-10deg)'
              }} 
            />
            <img 
              src="/icon.png" 
              alt="" 
              style={{ 
                position: 'absolute', 
                top: '45%', 
                right: '8%', 
                width: 320, 
                height: 320, 
                opacity: 0.03, 
                filter: 'grayscale(100%)',
                transform: 'rotate(-25deg)'
              }} 
            />
          </div>

          <div style={{ position: 'relative', zIndex: 1, minHeight: '100%' }}>
            <div className="view-container" aria-busy="true" aria-label="กำลังโหลดข้อมูลระบบ">
            
            {/* Unified Enterprise Page Header Bar Skeleton */}
            <div className="page-header-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0 }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 170, height: 20, borderRadius: 4 }} />
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 64, height: 18, borderRadius: 4 }} />
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 90, height: 18, borderRadius: 4 }} />
                  </div>
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 280, height: 12, borderRadius: 4 }} />
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 120, height: 36, borderRadius: 8 }} />
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 150, height: 36, borderRadius: 8 }} />
              </div>
            </div>

            {/* 4-Card Enterprise KPI Grid Skeleton */}
            <div className="enterprise-kpi-grid">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="enterprise-kpi-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 124 }}>
                  <div className="enterprise-kpi-top">
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '55%', height: 13, borderRadius: 4 }} />
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 34, height: 34, borderRadius: 10 }} />
                  </div>
                  <div style={{ margin: '10px 0' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
                      <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 50, height: 26, borderRadius: 4 }} />
                      <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 35, height: 12, borderRadius: 3 }} />
                    </div>
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '100%', height: 4, borderRadius: 999 }} />
                  </div>
                  <div className="enterprise-kpi-footer" style={{ borderTop: '1px solid var(--border-light)', paddingTop: 8, marginTop: 4 }}>
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '45%', height: 11, borderRadius: 3 }} />
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '30%', height: 11, borderRadius: 3 }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Main Split Layout Section Skeleton */}
            <div className="dashboard-main-grid" style={{ gap: 20 }}>
              {/* Left Column Stack */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {/* Left Side: Department Tickets Table */}
                <div className="dashboard-card">
                  <div className="dashboard-card-header" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 22, height: 22, borderRadius: 6 }} />
                      <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 140, height: 16, borderRadius: 4 }} />
                    </div>
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 75, height: 24, borderRadius: 6 }} />
                  </div>

                  {/* Table for Desktop */}
                  <div className="table-responsive-wrapper desktop-only">
                    <table className="dashboard-table" style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
                      <colgroup>
                        <col style={{ width: 90 }} />
                        <col style={{ width: 'auto' }} />
                        <col style={{ width: 85 }} />
                        <col style={{ width: 130 }} />
                        <col style={{ width: 105 }} />
                        <col style={{ width: 105 }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th style={{ padding: '12px 16px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: 45, height: 12, borderRadius: 3 }} /></th>
                          <th style={{ padding: '12px 16px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: 120, height: 12, borderRadius: 3 }} /></th>
                          <th style={{ padding: '12px 16px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: 60, height: 12, borderRadius: 3 }} /></th>
                          <th style={{ padding: '12px 16px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: 70, height: 12, borderRadius: 3 }} /></th>
                          <th style={{ padding: '12px 16px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: 80, height: 12, borderRadius: 3 }} /></th>
                          <th style={{ padding: '12px 16px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: 55, height: 12, borderRadius: 3 }} /></th>
                        </tr>
                      </thead>
                      <tbody>
                        {[1, 2, 3, 4, 5].map(i => (
                          <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                            <td style={{ padding: '14px 16px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: 65, height: 13, borderRadius: 3 }} /></td>
                            <td style={{ padding: '14px 16px' }}>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '85%', height: 14, borderRadius: 3 }} />
                                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '50%', height: 11, borderRadius: 3 }} />
                              </div>
                            </td>
                            <td style={{ padding: '14px 16px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: 50, height: 18, borderRadius: 5 }} /></td>
                            <td style={{ padding: '14px 16px' }}>
                              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 22, height: 22, borderRadius: '50%' }} />
                                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 70, height: 12, borderRadius: 3 }} />
                              </div>
                            </td>
                            <td style={{ padding: '14px 16px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: 70, height: 18, borderRadius: 6 }} /></td>
                            <td style={{ padding: '14px 16px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: 65, height: 18, borderRadius: 6 }} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Feed rows for Mobile */}
                  <div className="dashboard-feed-wrapper mobile-only" style={{ display: 'flex', flexDirection: 'column' }}>
                    {[1, 2, 3].map(i => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: '1px solid var(--border-light)' }}>
                        <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 34, height: 34, borderRadius: 8, flexShrink: 0 }} />
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                          <div style={{ display: 'flex', gap: 8 }}>
                            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 50, height: 11, borderRadius: 3 }} />
                            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 80, height: 11, borderRadius: 3 }} />
                          </div>
                          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '80%', height: 13, borderRadius: 3 }} />
                        </div>
                        <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 50, height: 18, borderRadius: 6 }} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Category Breakdown Strip Skeleton */}
                <div className="dashboard-card">
                  <div className="dashboard-card-header" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="skeleton-shimmer" style={{ width: 160, height: 16, borderRadius: 4 }} />
                    <div className="skeleton-shimmer" style={{ width: 90, height: 12, borderRadius: 3 }} />
                  </div>
                  <div style={{ padding: '16px 20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
                    {[1, 2, 3, 4, 5, 6].map(i => (
                      <div key={i} style={{ background: 'var(--bg-main)', border: '1px solid var(--border-light)', borderRadius: 10, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div className="skeleton-shimmer" style={{ width: 70, height: 12, borderRadius: 3 }} />
                          <div className="skeleton-shimmer" style={{ width: 24, height: 12, borderRadius: 3 }} />
                        </div>
                        <div className="skeleton-shimmer" style={{ width: '100%', height: 4, borderRadius: 999 }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column Stack: SLA Health + Recent Tickets */}
              <div className="dashboard-right-stack" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {/* SLA Health Mini Grid Skeleton */}
                <div className="dashboard-card">
                  <div className="dashboard-card-header" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="skeleton-shimmer" style={{ width: 150, height: 16, borderRadius: 4 }} />
                    <div className="skeleton-shimmer" style={{ width: 80, height: 22, borderRadius: 6 }} />
                  </div>
                  <div style={{ padding: '16px 20px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                    {[1, 2, 3].map(i => (
                      <div key={i} style={{ borderRadius: 10, border: '1px solid var(--border-light)', padding: 12, display: 'flex', flexDirection: 'column', gap: 6, background: 'var(--bg-main)' }}>
                        <div className="skeleton-shimmer" style={{ width: '80%', height: 11, borderRadius: 3 }} />
                        <div className="skeleton-shimmer" style={{ width: 35, height: 22, borderRadius: 4 }} />
                        <div className="skeleton-shimmer" style={{ width: '60%', height: 10, borderRadius: 3 }} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Tickets Feed Skeleton */}
                <div className="dashboard-card">
                  <div className="dashboard-card-header" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="skeleton-shimmer" style={{ width: 140, height: 16, borderRadius: 4 }} />
                    <div className="skeleton-shimmer" style={{ width: 60, height: 18, borderRadius: 6 }} />
                  </div>

                  <div className="dashboard-feed-wrapper" style={{ display: 'flex', flexDirection: 'column' }}>
                    {[1, 2, 3, 4, 5].map(i => (
                      <div key={i} className="feed-item-row" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 18px', borderBottom: '1px solid var(--border-light)' }}>
                        <div className="skeleton-shimmer" style={{ width: 34, height: 34, borderRadius: 8, flexShrink: 0 }} />
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div className="skeleton-shimmer" style={{ width: 75, height: 11, borderRadius: 3 }} />
                            <div className="skeleton-shimmer" style={{ width: 45, height: 11, borderRadius: 3 }} />
                          </div>
                          <div className="skeleton-shimmer" style={{ width: '85%', height: 13, borderRadius: 3 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
      </div>

      {/* Bottom Navigation Skeleton (hidden on desktop via css) */}
      <nav className="bottom-nav">
        {[1, 2, 3, 4, 5].map(i => {
          const isPrimary = i === 3;
          if (isPrimary) {
            return (
              <div key={i} className="bottom-nav-item primary" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div className="icon-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(59, 130, 246, 0.15)', width: 44, height: 44, borderRadius: '50%' }}>
                  <div className="skeleton-shimmer" style={{ width: '18px', height: '18px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.2)' }} />
                </div>
                <div className="skeleton-shimmer" style={{ width: '26px', height: '7px', borderRadius: '2px', marginTop: '2px' }} />
              </div>
            );
          }
          return (
            <div key={i} className="bottom-nav-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
              <div className="skeleton-shimmer" style={{ width: '20px', height: '20px', borderRadius: '4px' }} />
              <div className="skeleton-shimmer" style={{ width: '32px', height: '8px', borderRadius: '2px' }} />
            </div>
          );
        })}
      </nav>
    </div>
  );
}
