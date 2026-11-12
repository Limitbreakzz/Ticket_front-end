// ============================================================================
// TICKET HUB — MASTER ENTERPRISE SKELETON UI SYSTEM
// High-fidelity loading states matching actual page layouts 1:1
// Eliminates Cumulative Layout Shift (CLS) with consistent spacing and geometry
// ============================================================================

// 1. Dashboard Skeleton (Matches DashboardView.jsx 1:1)
export function DashboardSkeleton() {
  return (
    <div className="view-container" aria-busy="true" aria-label="กำลังโหลดแดชบอร์ด">
      {/* 1. Unified Enterprise Page Header Bar Skeleton */}
      <div className="page-header-bar">
        <div className="page-header-main" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="skeleton-shimmer page-header-icon" aria-hidden="true" style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0 }} />
          <div className="page-header-copy" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div className="page-header-title-row" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 150, height: 20, borderRadius: 4 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 64, height: 18, borderRadius: 4 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 90, height: 18, borderRadius: 4 }} />
            </div>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 280, height: 12, borderRadius: 4 }} />
          </div>
        </div>

        <div className="page-header-actions" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 130, height: 36, borderRadius: 'var(--radius-md)' }} />
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 160, height: 36, borderRadius: 'var(--radius-md)' }} />
        </div>
      </div>

      {/* 2. 4-Card Enterprise KPI Grid Skeleton */}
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

      {/* 3. Main Split Layout Section Skeleton */}
      <div className="dashboard-main-grid" style={{ gap: 20 }}>
        {/* Left Column Stack */}
        <div className="dashboard-left-stack" style={{ display: 'flex', flexDirection: 'column', gap: 20, minWidth: 0 }}>
          {/* Department Tickets Table */}
          <div className="dashboard-card" style={{ flex: 1 }}>
            <div className="dashboard-card-header" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 22, height: 22, borderRadius: 6 }} />
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 170, height: 16, borderRadius: 4 }} />
                </div>
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 220, height: 11, borderRadius: 3 }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 68, height: 24, borderRadius: 6 }} />
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 70, height: 24, borderRadius: 6 }} />
              </div>
            </div>

            {/* Desktop Table (Fixed Layout matching Department In-Progress Tasks) */}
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
                  {[1, 2, 3, 4, 5, 6].map(i => (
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

            {/* Mobile Feed */}
            <div className="dashboard-feed-wrapper mobile-only" style={{ display: 'flex', flexDirection: 'column' }}>
              {[1, 2, 3, 4].map(i => (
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

          {/* Category Breakdown Strip */}
          <div className="dashboard-card">
            <div className="dashboard-card-header" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 160, height: 16, borderRadius: 4 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 90, height: 12, borderRadius: 3 }} />
            </div>
            <div style={{ padding: '16px 20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} style={{ background: 'var(--bg-main)', border: '1px solid var(--border-light)', borderRadius: 10, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 70, height: 12, borderRadius: 3 }} />
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 24, height: 12, borderRadius: 3 }} />
                  </div>
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '100%', height: 4, borderRadius: 999 }} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column Stack: SLA Telemetry + Recent Tickets */}
        <div className="dashboard-right-stack" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* SLA Health Mini Grid */}
          <div className="dashboard-card">
            <div className="dashboard-card-header" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 150, height: 16, borderRadius: 4 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 80, height: 22, borderRadius: 6 }} />
            </div>
            <div style={{ padding: '16px 20px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {[1, 2, 3].map(i => (
                <div key={i} style={{ borderRadius: 10, border: '1px solid var(--border-light)', padding: 12, display: 'flex', flexDirection: 'column', gap: 6, background: 'var(--bg-main)' }}>
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '80%', height: 11, borderRadius: 3 }} />
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 35, height: 22, borderRadius: 4 }} />
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '60%', height: 10, borderRadius: 3 }} />
                </div>
              ))}
            </div>
          </div>

          {/* Recent Tickets Feed */}
          <div className="dashboard-card">
            <div className="dashboard-card-header" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 140, height: 16, borderRadius: 4 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 60, height: 18, borderRadius: 6 }} />
            </div>

            <div className="dashboard-feed-wrapper" style={{ display: 'flex', flexDirection: 'column' }}>
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="feed-item-row" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 18px', borderBottom: '1px solid var(--border-light)' }}>
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 34, height: 34, borderRadius: 8, flexShrink: 0 }} />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 75, height: 11, borderRadius: 3 }} />
                      <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 45, height: 11, borderRadius: 3 }} />
                    </div>
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '85%', height: 13, borderRadius: 3 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. Tickets List Skeleton (Matches MyTicketsView.jsx 1:1)
export function TicketsSkeleton() {
  return (
    <div className="view-container" aria-busy="true" aria-label="กำลังโหลดรายการปัญหา">
      {/* 1. Unified Enterprise Page Header Bar Skeleton */}
      <div className="page-header-bar">
        <div className="page-header-main" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="skeleton-shimmer page-header-icon" aria-hidden="true" style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0 }} />
          <div className="page-header-copy" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div className="page-header-title-row" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 140, height: 20, borderRadius: 4 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 68, height: 18, borderRadius: 'var(--radius-sm)' }} />
            </div>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 260, height: 12, borderRadius: 3 }} />
          </div>
        </div>

        <div className="page-header-actions" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 210, height: 36, borderRadius: 'var(--radius-md)' }} />
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 110, height: 36, borderRadius: 'var(--radius-md)' }} />
        </div>
      </div>

      {/* 2. 4-Card Enterprise KPI Grid Skeleton */}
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

      {/* 3. Desktop Ticket Table Card (Matches TicketTable.jsx 1:1) */}
      <div className="desktop-only-layout">
        <div className="table-card" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
          {/* Table Toolbar matching 2-row layout */}
          <div className="table-toolbar" style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '16px 20px', borderBottom: '1px solid var(--border-light)', background: 'var(--bg-subtle, var(--bg-card))' }}>
            {/* Row 1: Left Scope Title + Badge, Right Toggles */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 140, height: 18, borderRadius: 4 }} />
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 55, height: 18, borderRadius: 'var(--radius-sm)' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 38, height: 20, borderRadius: 20 }} />
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 110, height: 13, borderRadius: 3 }} />
                </div>
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 100, height: 32, borderRadius: 'var(--radius-md)' }} />
              </div>
            </div>

            {/* Row 2: Search Input + 3 CustomDropdowns + Clear Button */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 1.4fr) repeat(3, minmax(160px, 1fr)) 120px', gap: 10, width: '100%', alignItems: 'center' }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ height: 38, borderRadius: 'var(--radius-md)' }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ height: 38, borderRadius: 'var(--radius-md)' }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ height: 38, borderRadius: 'var(--radius-md)' }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ height: 38, borderRadius: 'var(--radius-md)' }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ height: 38, borderRadius: 'var(--radius-md)' }} />
            </div>
          </div>

          {/* Table Rows (7 columns matching TicketTable) */}
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--bg-main)', borderBottom: '1px solid var(--border-light)' }}>
                {['รหัส / วันที่', 'ผู้แจ้ง / แผนก', 'หัวข้อ / หมวดหมู่', 'ความเร่งด่วน', 'สถานะ', 'สถานะและเวลา SLA', 'ผู้รับผิดชอบ'].map((_, i) => (
                  <th key={i} style={{ padding: '14px 20px', textAlign: 'left' }}>
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '60px', height: '12px', borderRadius: '3px' }} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '16px 20px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: '80px', height: '12px', borderRadius: '3px' }} /></td>
                  <td style={{ padding: '16px 20px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: '120px', height: '12px', borderRadius: '3px' }} /></td>
                  <td style={{ padding: '16px 20px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: '220px', height: '12px', borderRadius: '3px' }} /></td>
                  <td style={{ padding: '16px 20px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: '60px', height: '18px', borderRadius: '10px' }} /></td>
                  <td style={{ padding: '16px 20px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: '70px', height: '18px', borderRadius: '10px' }} /></td>
                  <td style={{ padding: '16px 20px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: '85px', height: '12px', borderRadius: '3px' }} /></td>
                  <td style={{ padding: '16px 20px' }}><div className="skeleton-shimmer" aria-hidden="true" style={{ width: '100px', height: '12px', borderRadius: '3px' }} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Mobile Tickets Layout */}
      <div className="mobile-only-layout" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-lg)', padding: '16px', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '180px', height: '16px', borderRadius: '4px' }} />
          <div style={{ height: '1px', background: 'var(--border-light)' }} />
          <div style={{ display: 'flex', gap: 8 }}>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ flex: 1, height: '40px', borderRadius: 'var(--radius-md)' }} />
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '80px', height: '40px', borderRadius: 'var(--radius-md)' }} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', padding: '16px', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '80px', height: '14px', borderRadius: '3px' }} />
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '70px', height: '10px', borderRadius: '3px' }} />
              </div>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '70%', height: '16px', borderRadius: '4px' }} />
              <div style={{ display: 'flex', gap: 8 }}>
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '70px', height: '18px', borderRadius: 'var(--radius-sm)' }} />
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '50px', height: '18px', borderRadius: 'var(--radius-sm)' }} />
              </div>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '100%', height: '44px', borderRadius: 'var(--radius-md)' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 3. Approval View Skeleton (Matches ApprovalView.jsx 1:1)
export function ApprovalSkeleton() {
  return (
    <div className="view-container" aria-busy="true" aria-label="กำลังโหลดรายการรออนุมัติ">
      {/* 1. Unified Enterprise Page Header Bar */}
      <div className="page-header-bar">
        <div className="page-header-main" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="skeleton-shimmer page-header-icon" aria-hidden="true" style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0 }} />
          <div className="page-header-copy" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div className="page-header-title-row" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 140, height: 20, borderRadius: 4 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 90, height: 18, borderRadius: 'var(--radius-sm)' }} />
            </div>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 340, height: 12, borderRadius: 3 }} />
          </div>
        </div>
      </div>

      {/* 2. 4-Card Enterprise KPI Grid */}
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

      {/* 3. Filter Toolbar & Approval Cards (Matches ApprovalView.jsx toolbar) */}
      <div className="table-toolbar" style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-light)',
        borderRadius: 'var(--radius-lg)',
        padding: '20px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        marginBottom: '24px',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        {/* Header Row */}
        <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 140, height: 18, borderRadius: 4 }} />
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 65, height: 15, borderRadius: 3, marginLeft: 8 }} />
        </div>

        {/* Desktop Search & Category Filter Dropdown + Integrated Clear Action */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(260px, 1.8fr) minmax(180px, 1fr) 120px',
          gap: 10,
          width: '100%',
          alignItems: 'center'
        }}>
          <div className="skeleton-shimmer" aria-hidden="true" style={{ height: 38, borderRadius: 'var(--radius-md)' }} />
          <div className="skeleton-shimmer" aria-hidden="true" style={{ height: 38, borderRadius: 'var(--radius-md)' }} />
          <div className="skeleton-shimmer" aria-hidden="true" style={{ height: 38, borderRadius: 'var(--radius-md)' }} />
        </div>

        {/* Toggle Row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 38, height: 20, borderRadius: 20 }} />
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 180, height: 13, borderRadius: 3 }} />
        </div>
      </div>

      {/* Approval Items Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
        {[1, 2, 3].map(i => (
          <div key={i} style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-lg)',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 42, height: 42, borderRadius: 8, flexShrink: 0 }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 80, height: 14, borderRadius: 3 }} />
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 120, height: 12, borderRadius: 3 }} />
                </div>
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '70%', height: 15, borderRadius: 4 }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 80, height: 34, borderRadius: 'var(--radius-md)' }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 80, height: 34, borderRadius: 'var(--radius-md)' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 4. SLA View Skeleton (Matches SLAView.jsx 1:1)
export function SLASkeleton() {
  return (
    <div className="view-container" aria-busy="true" aria-label="กำลังโหลดข้อมูล SLA">
      {/* 1. Unified Enterprise Page Header Bar */}
      <div className="page-header-bar">
        <div className="page-header-main" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="skeleton-shimmer page-header-icon" aria-hidden="true" style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0 }} />
          <div className="page-header-copy" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div className="page-header-title-row" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 170, height: 20, borderRadius: 4 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 80, height: 18, borderRadius: 4 }} />
            </div>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 320, height: 12, borderRadius: 3 }} />
          </div>
        </div>
      </div>

      {/* 2. SLA Policy Reference Cards Strip */}
      <div className="dashboard-card" style={{ padding: '20px 24px' }}>
        <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '220px', height: '15px', borderRadius: '4px', marginBottom: '16px' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
          {[1, 2, 3, 4].map(i => (
            <div key={i} style={{ background: 'var(--bg-main)', border: '1px solid var(--border-light)', borderRadius: '10px', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '40px', height: '10px', borderRadius: '2px' }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '80px', height: '22px', borderRadius: '4px' }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '100px', height: '10px', borderRadius: '2px' }} />
            </div>
          ))}
        </div>
      </div>

      {/* 3. SLA Stats & Gauge Row */}
      <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
        {/* Left Side: Circular Gauge */}
        <div className="dashboard-card" style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '20px 24px', flex: '0 0 280px', minHeight: 140 }}>
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '90px', height: '90px', borderRadius: '50%', flexShrink: 0 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '110px', height: '14px', borderRadius: '3px' }} />
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '70px', height: '10px', borderRadius: '3px' }} />
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '90px', height: '10px', borderRadius: '3px' }} />
          </div>
        </div>

        {/* Right Side: 6 KPI Cards in 3x2 Grid */}
        <div style={{ flex: '1 1 500px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="dashboard-card" style={{ padding: '14px 18px', minHeight: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '70px', height: '12px', borderRadius: '3px' }} />
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '28px', height: '28px', borderRadius: '8px' }} />
              </div>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '45px', height: '22px', borderRadius: '4px', marginTop: 8 }} />
            </div>
          ))}
        </div>
      </div>

      {/* 4. SLA Data Table (Matches SLAView.jsx desktop layout) */}
      <div className="table-card" style={{ overflow: 'hidden', borderRadius: 'var(--radius-lg)' }}>
        <div className="table-toolbar" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, padding: '20px 24px', borderBottom: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 160, height: 18, borderRadius: 4 }} />
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 60, height: 15, borderRadius: 3, marginLeft: 8 }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 1.8fr) minmax(200px, 1fr) 120px', gap: 10, width: '100%', alignItems: 'center' }}>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ height: 38, borderRadius: 'var(--radius-md)' }} />
            <div className="skeleton-shimmer" aria-hidden="true" style={{ height: 38, borderRadius: 'var(--radius-md)' }} />
            <div className="skeleton-shimmer" aria-hidden="true" style={{ height: 38, borderRadius: 'var(--radius-md)' }} />
          </div>
        </div>
        <TableSkeleton cols={7} rows={5} />
      </div>
    </div>
  );
}

// 5. Reports & Statistics Skeleton (Matches redesigned ReportsView.jsx 1:1)
export function ReportsSkeleton() {
  return (
    <div className="view-container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }} aria-busy="true" aria-label="กำลังโหลดรายงานและสถิติ">
      {/* 1. Unified Enterprise Page Header Bar */}
      <div className="page-header-bar">
        <div className="page-header-main" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="skeleton-shimmer page-header-icon" aria-hidden="true" style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0 }} />
          <div className="page-header-copy" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div className="page-header-title-row" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 220, height: 20, borderRadius: 4 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 110, height: 18, borderRadius: 4 }} />
            </div>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 380, height: 12, borderRadius: 3 }} />
          </div>
        </div>

        <div className="page-header-actions">
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 150, height: 38, borderRadius: 'var(--radius-md)' }} />
        </div>
      </div>

      {/* 2. Asymmetric Executive KPI Section (Hero Metric Card + 2 Supporting Cards - Exactly 3 Cards) */}
      <div className="reports-kpi-grid">
        {/* Card 1: คำขอแจ้งปัญหาทั้งหมดในระบบ */}
        <div className="dashboard-card" style={{ padding: '24px 26px', borderRadius: 'var(--radius-xl)', minHeight: 180, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 150, height: 13, borderRadius: 4 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 180, height: 11, borderRadius: 3 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 80, height: 34, borderRadius: 6, marginTop: 4 }} />
            </div>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 44, height: 44, borderRadius: 12 }} />
          </div>
          <div style={{ background: 'var(--bg-main)', borderRadius: 'var(--radius-md)', padding: '10px 14px', border: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between' }}>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 90, height: 12, borderRadius: 3 }} />
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 100, height: 12, borderRadius: 3 }} />
          </div>
        </div>

        {/* Card 2: กำลังดำเนินการแก้ไข */}
        <div className="dashboard-card" style={{ padding: '24px 26px', borderRadius: 'var(--radius-xl)', minHeight: 180, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 140, height: 13, borderRadius: 4 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 170, height: 11, borderRadius: 3 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 70, height: 34, borderRadius: 6, marginTop: 4 }} />
            </div>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 44, height: 44, borderRadius: 12 }} />
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 110, height: 11, borderRadius: 3 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 35, height: 11, borderRadius: 3 }} />
            </div>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '100%', height: 6, borderRadius: 999 }} />
          </div>
        </div>

        {/* Card 3: อัตราความสำเร็จ (Resolution Rate) */}
        <div className="dashboard-card" style={{ padding: '24px 26px', borderRadius: 'var(--radius-xl)', minHeight: 180, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 160, height: 13, borderRadius: 4 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 190, height: 11, borderRadius: 3 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 85, height: 34, borderRadius: 6, marginTop: 4 }} />
            </div>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 44, height: 44, borderRadius: 12 }} />
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 120, height: 11, borderRadius: 3 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 40, height: 11, borderRadius: 3 }} />
            </div>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '100%', height: 6, borderRadius: 999 }} />
          </div>
        </div>
      </div>

      {/* 3. Analytics Charts 2x2 Grid */}
      <div className="reports-charts-grid">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="dashboard-card" style={{ padding: '24px', borderRadius: 'var(--radius-xl)', minHeight: 380, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 180, height: 16, borderRadius: 4 }} />
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 220, height: 11, borderRadius: 3 }} />
              </div>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 60, height: 20, borderRadius: 'var(--radius-sm)' }} />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}>
              {[1, 2, 3, 4].map(row => (
                <div key={row} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 100, height: 12, borderRadius: 3 }} />
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 40, height: 12, borderRadius: 3 }} />
                  </div>
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: `${85 - row * 15}%`, height: 8, borderRadius: 4 }} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 6. Profile View Skeleton (Matches ProfileView.jsx 1:1)
export function ProfileSkeleton() {
  return (
    <div className="view-container" aria-busy="true" aria-label="กำลังโหลดข้อมูลผู้ใช้">
      {/* 1. Unified Enterprise Page Header Bar */}
      <div className="page-header-bar">
        <div className="page-header-main" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="page-header-copy" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div className="page-header-title-row" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 260, height: 22, borderRadius: 4 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 85, height: 20, borderRadius: 'var(--radius-sm)' }} />
            </div>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 340, height: 12, borderRadius: 3 }} />
          </div>
        </div>
        <div className="page-header-actions" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 130, height: 32, borderRadius: 'var(--radius-md)' }} />
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 100, height: 32, borderRadius: 'var(--radius-md)' }} />
        </div>
      </div>

      {/* 2. Balanced 2-Column Enterprise Account Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(300px, 360px) 1fr',
        gap: 20,
        alignItems: 'start'
      }}>
        {/* Left Column: Profile Identity Card */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '28px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 108, height: 108, borderRadius: '50%' }} />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: '100%' }}>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 160, height: 22, borderRadius: 4 }} />
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 80, height: 20, borderRadius: 6 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 100, height: 20, borderRadius: 6 }} />
            </div>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 140, height: 14, borderRadius: 3, marginTop: 4 }} />
          </div>
          <div style={{ width: '100%', padding: '12px 14px', borderRadius: 'var(--radius-md)', background: 'var(--bg-subtle)', border: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between' }}>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 70, height: 12, borderRadius: 3 }} />
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 110, height: 12, borderRadius: 3 }} />
          </div>
          <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '100%', height: 38, borderRadius: 'var(--radius-md)' }} />
        </div>

        {/* Right Column: Account Details & Permissions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Card 1: Account Information */}
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 32, height: 32, borderRadius: 8 }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 160, height: 16, borderRadius: 4 }} />
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 220, height: 11, borderRadius: 3 }} />
                </div>
              </div>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 70, height: 14, borderRadius: 3 }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 80, height: 12, borderRadius: 3 }} />
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '100%', height: 38, borderRadius: 8 }} />
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Permissions List */}
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 200, height: 16, borderRadius: 4 }} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{ background: 'var(--bg-main)', border: '1px solid var(--border-light)', borderRadius: 10, padding: '16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '70%', height: 14, borderRadius: 3 }} />
                  <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '90%', height: 11, borderRadius: 3 }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 7. Generic Table Skeleton (Reusable utility for SLA, Logs, Users)
export function TableSkeleton({ cols = 5, rows = 5 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }} aria-busy="true" aria-label="กำลังโหลดตารางข้อมูล">
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: 'var(--bg-main)', borderBottom: '1px solid var(--border-light)' }}>
            {Array.from({ length: cols }).map((_, i) => (
              <th key={i} style={{ padding: '14px 20px', textAlign: 'left' }}>
                <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '70px', height: '12px', borderRadius: '3px' }} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
              {Array.from({ length: cols }).map((_, j) => (
                <td key={j} style={{ padding: '16px 20px' }}>
                  {j === 0 ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '26px', height: '26px', borderRadius: '50%' }} />
                      <div className="skeleton-shimmer" aria-hidden="true" style={{ width: '90px', height: '12px', borderRadius: '3px' }} />
                    </div>
                  ) : (
                    <div className="skeleton-shimmer" aria-hidden="true" style={{ width: j === 1 ? '140px' : '75px', height: '12px', borderRadius: '3px' }} />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 8. Settings & Webhook List Skeleton
export function WebhookListSkeleton({ count = 3 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }} aria-busy="true" aria-label="กำลังโหลดการตั้งค่า">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="dashboard-card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 40, height: 40, borderRadius: 10, flexShrink: 0 }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 140, height: 14, borderRadius: 3 }} />
              <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 220, height: 11, borderRadius: 3 }} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 36, height: 20, borderRadius: 20 }} />
            <div className="skeleton-shimmer" aria-hidden="true" style={{ width: 60, height: 32, borderRadius: 8 }} />
          </div>
        </div>
      ))}
    </div>
  );
}
