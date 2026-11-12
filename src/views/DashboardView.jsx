import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ROLE_INFO, CATEGORIES, STATUS_LABEL } from '../data/mockData';
import { aggregateSLAStats } from '../utils/sla';
import { SLABadge } from '../components/SLAComponents';
import './DashboardView.css';

function DashboardAvatar({ name, avatarUrl }) {
  const [imageError, setImageError] = useState(false);

  const initials = name ? name.trim().charAt(0).toUpperCase() : 'U';
  const avatarSrc = avatarUrl || '/profile.jpg';

  return (
    <div
      style={{
        width: 22,
        height: 22,
        borderRadius: '50%',
        background: !imageError ? 'transparent' : 'var(--primary)',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 9.5,
        fontWeight: 700,
        overflow: 'hidden',
        flexShrink: 0,
        border: '1px solid var(--border-light)'
      }}
    >
      {!imageError ? (
        <img
          src={avatarSrc}
          alt="avatar"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={() => setImageError(true)}
        />
      ) : (
        initials
      )}
    </div>
  );
}

export default function DashboardView() {
  const { role, tickets, currentUser, setActiveNav, openTicketDetail, setShowCreateModal } = useApp();
  const info = ROLE_INFO[role];
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Stats calculation
  const totalTickets = tickets.length;
  const newTickets = tickets.filter(
    (t) => t.status === 'new' || t.status === 'pending' || t.status === 'wait-approve' || t.status === 'forwarded'
  ).length;
  const inProgressTickets = tickets.filter(
    (t) => t.status === 'in-progress' || t.status === 'progress' || t.status === 'wait-parts'
  ).length;
  const resolvedTickets = tickets.filter((t) => t.status === 'resolved' || t.status === 'closed').length;

  const ourDept =
    currentUser?.department?.name ||
    currentUser?.departmentName ||
    (typeof currentUser?.department === 'string' ? currentUser.department : null) ||
    null;

  const deptTickets = tickets.filter((t) => {
    const isActive = !['resolved', 'closed', 'cancelled'].includes(t.status);
    if (!isActive) return false;
    if (role === 'admin') return true;
    return ourDept && t.targetDepartment === ourDept && t.department !== ourDept;
  });

  const recentTickets = (role === 'admin' ? [...tickets] : [...deptTickets])
    .sort((a, b) => new Date(b.rawCreatedAt) - new Date(a.rawCreatedAt))
    .slice(0, 5);

  const pendingApprovalsCount = tickets.filter(
    (t) => t.status === 'wait-approve' && t.assignedTo && t.assignedTo !== 'รอมอบหมาย'
  ).length;

  const urgentActiveCount = tickets.filter(
    (t) => ['high', 'critical'].includes(t.urgency) && !['resolved', 'closed', 'cancelled'].includes(t.status)
  ).length;

  // SLA Telemetry for current scope
  const slaScopeTickets = role === 'admin' ? tickets : deptTickets.length > 0 ? deptTickets : tickets;
  const slaStats = aggregateSLAStats(slaScopeTickets);
  const resolutionRate = totalTickets > 0 ? Math.round((resolvedTickets / totalTickets) * 100) : 0;

  // Category distribution for operational pulse
  const catCounts = Object.entries(CATEGORIES).map(([key, cfg]) => {
    const count = tickets.filter((t) => t.category === key).length;
    return {
      key,
      label: cfg.label,
      icon: cfg.icon,
      count,
      pct: totalTickets > 0 ? Math.round((count / totalTickets) * 100) : 0
    };
  });

  const getUrgencyPill = (urgency) => {
    const map = {
      low: { label: 'ต่ำ', color: '#059669', bg: 'rgba(16,185,129,0.1)' },
      medium: { label: 'ปานกลาง', color: '#b45309', bg: 'rgba(245,158,11,0.1)' },
      high: { label: 'สูง', color: '#dc2626', bg: 'rgba(239,68,68,0.1)' },
      critical: { label: 'วิกฤต', color: '#7c3aed', bg: 'rgba(124,58,237,0.12)' }
    };
    const cfg = map[urgency] || map.medium;
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4,
          padding: '2px 7px',
          borderRadius: 5,
          background: cfg.bg,
          color: cfg.color,
          fontSize: 10.5,
          fontWeight: 600,
          whiteSpace: 'nowrap'
        }}
      >
        <span style={{ width: 5, height: 5, borderRadius: '50%', background: cfg.color }} />
        {cfg.label}
      </span>
    );
  };

  return (
    <div className="view-container">
      {/* 1. Unified Enterprise Page Header Bar */}
      <div className="page-header-bar">
        <div className="page-header-main">
          <div className="page-header-icon">
            <i className="fa-solid fa-table-columns" aria-hidden="true" />
          </div>
          <div className="page-header-copy">
            <div className="page-header-title-row">
              <h1 className="page-header-title">ภาพรวมระบบแจ้งปัญหา</h1>
              <span
                style={{
                  background: 'var(--primary-pale)',
                  color: 'var(--primary)',
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 11,
                  fontWeight: 600,
                  border: '1px solid rgba(37, 99, 235, 0.16)'
                }}
              >
                {info.label}
              </span>
              {ourDept && (
                <span
                  style={{
                    background: 'var(--bg-main)',
                    color: 'var(--text-secondary)',
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: 11,
                    fontWeight: 500,
                    border: '1px solid var(--border)'
                  }}
                >
                  <i className="fa-solid fa-building" style={{ fontSize: 10, marginRight: 4, color: 'var(--text-muted)' }} />
                  {ourDept}
                </span>
              )}
            </div>
            <p className="page-header-subtitle">
              สรุปรายการแจ้งปัญหา งานที่กำลังดำเนินการ และเวลาทำงานของ {currentUser?.name || info.name}
            </p>
          </div>
        </div>

        <div className="page-header-actions">
          {(role === 'manager' || role === 'admin') && (
            <button
              type="button"
              onClick={() => setActiveNav('approval')}
              className="btn"
              style={{
                height: 36,
                background: pendingApprovalsCount > 0 ? 'var(--warning-pale)' : 'var(--bg-main)',
                color: pendingApprovalsCount > 0 ? '#b45309' : 'var(--text-secondary)',
                fontWeight: 600,
                border: pendingApprovalsCount > 0 ? '1px solid rgba(217, 119, 6, 0.35)' : '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                padding: '0 13px',
                fontSize: 12.5,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7
              }}
            >
              <i
                className="fa-solid fa-clipboard-check"
                style={{ fontSize: 13, color: pendingApprovalsCount > 0 ? 'var(--warning)' : 'var(--text-muted)' }}
              />
              <span>
                {pendingApprovalsCount > 0 ? `รายการรออนุมัติ (${pendingApprovalsCount})` : 'รายการรออนุมัติ'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="btn btn-primary"
            style={{
              height: 36,
              padding: '0 14px',
              fontSize: 12.5,
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7
            }}
          >
            <i className="fa-solid fa-plus" style={{ fontSize: 11.5 }} />
            <span>แจ้งปัญหา / ขอรับบริการ</span>
          </button>
        </div>
      </div>

      {/* 2. Enriched 4-Card KPI Strip */}
      <div className="enterprise-kpi-grid">
        {/* KPI 1: Total */}
        <div className="enterprise-kpi-card" onClick={() => setActiveNav(role === 'admin' ? 'all-tickets' : 'track')} style={{ cursor: 'pointer' }}>
          <div className="enterprise-kpi-top">
            <span className="enterprise-kpi-label">รายการแจ้งปัญหาทั้งหมด</span>
            <div
              className="enterprise-kpi-icon kpi-icon-box"
              style={{ background: 'var(--bg-main)', color: 'var(--text-secondary)', border: '1px solid var(--border-light)' }}
            >
              <i className="fa-solid fa-ticket" />
            </div>
          </div>
          <div>
            <div className="enterprise-kpi-value-row">
              <span className="enterprise-kpi-value">{totalTickets}</span>
              <span className="enterprise-kpi-unit">รายการ</span>
            </div>
            <div className="enterprise-kpi-bar">
              <div className="enterprise-kpi-bar-fill" style={{ width: '100%', background: 'var(--text-muted)' }} />
            </div>
          </div>
          <div className="enterprise-kpi-footer">
            <span>งานของแผนกที่กำลังทำ</span>
            <strong style={{ color: 'var(--text-primary)' }}>{deptTickets.length} รายการ</strong>
          </div>
        </div>

        {/* KPI 2: New / Pending */}
        <div className="enterprise-kpi-card">
          <div className="enterprise-kpi-top">
            <span className="enterprise-kpi-label">{isMobile ? 'รอดำเนินการ' : 'รายการใหม่ / รอดำเนินการ'}</span>
            <div className="enterprise-kpi-icon kpi-icon-box" style={{ background: 'var(--primary-pale)', color: 'var(--primary)' }}>
              <i className="fa-solid fa-square-plus" />
            </div>
          </div>
          <div>
            <div className="enterprise-kpi-value-row">
              <span className="enterprise-kpi-value" style={{ color: 'var(--primary)' }}>{newTickets}</span>
              <span className="enterprise-kpi-unit">รายการ</span>
            </div>
            <div className="enterprise-kpi-bar">
              <div
                className="enterprise-kpi-bar-fill"
                style={{ width: `${totalTickets > 0 ? Math.round((newTickets / totalTickets) * 100) : 0}%`, background: 'var(--primary)' }}
              />
            </div>
          </div>
          <div className="enterprise-kpi-footer">
            <span>สัดส่วนงานรอดำเนินการ</span>
            <strong style={{ color: 'var(--primary)' }}>
              {totalTickets > 0 ? Math.round((newTickets / totalTickets) * 100) : 0}%
            </strong>
          </div>
        </div>

        {/* KPI 3: In Progress */}
        <div className="enterprise-kpi-card">
          <div className="enterprise-kpi-top">
            <span className="enterprise-kpi-label">กำลังดำเนินการ</span>
            <div className="enterprise-kpi-icon kpi-icon-box" style={{ background: 'var(--warning-pale)', color: 'var(--warning)' }}>
              <i className="fa-solid fa-screwdriver-wrench" />
            </div>
          </div>
          <div>
            <div className="enterprise-kpi-value-row">
              <span className="enterprise-kpi-value" style={{ color: 'var(--warning)' }}>{inProgressTickets}</span>
              <span className="enterprise-kpi-unit">รายการ</span>
            </div>
            <div className="enterprise-kpi-bar">
              <div
                className="enterprise-kpi-bar-fill"
                style={{
                  width: `${totalTickets > 0 ? Math.round((inProgressTickets / totalTickets) * 100) : 0}%`,
                  background: 'var(--warning)'
                }}
              />
            </div>
          </div>
          <div className="enterprise-kpi-footer">
            <span>งานด่วน / วิกฤต</span>
            <strong style={{ color: urgentActiveCount > 0 ? 'var(--danger)' : 'var(--text-secondary)' }}>
              {urgentActiveCount} รายการ
            </strong>
          </div>
        </div>

        {/* KPI 4: Resolved */}
        <div className="enterprise-kpi-card">
          <div className="enterprise-kpi-top">
            <span className="enterprise-kpi-label">แก้ไขแล้ว</span>
            <div className="enterprise-kpi-icon kpi-icon-box" style={{ background: 'var(--success-pale)', color: 'var(--success)' }}>
              <i className="fa-solid fa-circle-check" />
            </div>
          </div>
          <div>
            <div className="enterprise-kpi-value-row">
              <span className="enterprise-kpi-value" style={{ color: 'var(--success)' }}>{resolvedTickets}</span>
              <span className="enterprise-kpi-unit">รายการ</span>
            </div>
            <div className="enterprise-kpi-bar">
              <div className="enterprise-kpi-bar-fill" style={{ width: `${resolutionRate}%`, background: 'var(--success)' }} />
            </div>
          </div>
          <div className="enterprise-kpi-footer">
            <span>อัตราการแก้ไขสำเร็จ</span>
            <strong style={{ color: 'var(--success)' }}>{resolutionRate}%</strong>
          </div>
        </div>
      </div>

      {/* 3. Main Operational Grid (2 Columns on Desktop) */}
      <div className="dashboard-main-grid">
        {/* Left Column: Active Department Queue + Category Distribution */}
        <div className="dashboard-left-stack" style={{ minWidth: 0 }}>
          <div className="dashboard-card" style={{ flex: 1 }}>
            <div className="dashboard-card-header">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <h2 style={{ fontSize: 15, display: 'flex', alignItems: 'center', gap: 8, margin: 0, fontWeight: 700, color: 'var(--text-primary)' }}>
                  <i className="fa-solid fa-building-user" style={{ color: 'var(--primary)', fontSize: 14 }} />
                  <span>งานของแผนกที่กำลังดำเนินการ</span>
                </h2>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  รายการที่ส่งเข้ามาให้แผนกดูแลและยังดำเนินการไม่เสร็จ
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    fontSize: 11.5,
                    fontVariantNumeric: 'tabular-nums',
                    background: 'var(--primary-pale)',
                    color: 'var(--primary)',
                    padding: '3px 9px',
                    borderRadius: 6,
                    fontWeight: 600,
                    whiteSpace: 'nowrap'
                  }}
                >
                  {deptTickets.length} รายการ
                </span>
                <button
                  type="button"
                  onClick={() => setActiveNav(role === 'admin' ? 'all-tickets' : role === 'manager' ? 'dept-tickets' : 'all-dept-tickets')}
                  className="btn btn-ghost btn-xs"
                  style={{ fontSize: 11.5, padding: '4px 10px' }}
                >
                  ดูทั้งหมด <i className="fa-solid fa-arrow-right" style={{ fontSize: 10, marginLeft: 3 }} />
                </button>
              </div>
            </div>

            {/* Desktop Table */}
            <div className="table-responsive-wrapper desktop-only">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th className="id-col">รหัสอ้างอิง</th>
                    <th>เรื่องที่แจ้ง / หมวดหมู่</th>
                    <th>ความสำคัญ</th>
                    <th className="reporter-col">ผู้แจ้ง</th>
                    <th>เวลาทำงาน</th>
                    <th className="status-col">สถานะ</th>
                  </tr>
                </thead>
                <tbody>
                  {deptTickets.length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', padding: '52px 20px', color: 'var(--text-muted)' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                          <i className="fa-solid fa-circle-check" style={{ fontSize: 26, color: 'var(--success)', opacity: 0.65 }} />
                          <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-secondary)' }}>ไม่มีงานค้างในแผนกขณะนี้</span>
                          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>คำขอที่เข้ามาใหม่จะแสดงในตารางนี้โดยอัตโนมัติ</span>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    deptTickets.slice(0, 6).map((t, idx, arr) => {
                      const statusInfo = STATUS_LABEL[t.status] || { label: t.status, cls: 'status-pending' };
                      const catInfo = CATEGORIES[t.category];
                      const isLast = idx === arr.length - 1;
                      return (
                        <tr
                          key={t.id}
                          style={{
                            borderBottom: isLast ? 'none' : '1px solid var(--border-light)',
                            cursor: 'pointer'
                          }}
                          onClick={() => openTicketDetail(t.id)}
                        >
                          <td className="id-col" style={{ whiteSpace: 'nowrap' }}>
                            <span className="ticket-id">#{t.id.substring(0, 8)}</span>
                          </td>
                          <td style={{ maxWidth: 230 }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                              <div
                                style={{
                                  fontWeight: 600,
                                  color: 'var(--text-primary)',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap'
                                }}
                                title={t.subject}
                              >
                                {t.subject}
                              </div>
                              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                                {catInfo?.label || t.category} {t.department ? `· จาก ${t.department}` : ''}
                              </span>
                            </div>
                          </td>
                          <td>{getUrgencyPill(t.urgency)}</td>
                          <td className="reporter-col" style={{ color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                              <DashboardAvatar name={t.createdBy} avatarUrl={t.creatorAvatar} />
                              <span style={{ fontSize: 12.5, fontWeight: 500 }}>{t.createdBy}</span>
                            </div>
                          </td>
                          <td>
                            <SLABadge ticket={t} />
                          </td>
                          <td className="status-col">
                            <span className={`status-tag ${statusInfo.cls}`} style={{ fontSize: 11, padding: '2px 8px' }}>
                              {statusInfo.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Mobile Feed */}
            <div className="dashboard-feed-wrapper mobile-only" style={{ display: 'flex', flexDirection: 'column' }}>
              {deptTickets.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '44px 16px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                  <i className="fa-solid fa-circle-check" style={{ fontSize: 26, color: 'var(--success)', opacity: 0.65 }} />
                  <span style={{ fontSize: 13, fontWeight: 600 }}>ไม่มีงานค้างในแผนก</span>
                </div>
              ) : (
                deptTickets.slice(0, 5).map((t) => {
                  const statusInfo = STATUS_LABEL[t.status] || { label: t.status, cls: 'status-pending' };
                  const catInfo = CATEGORIES[t.category];
                  return (
                    <div
                      key={t.id}
                      className="feed-item-row"
                      onClick={() => openTicketDetail(t.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div
                        className="feed-icon-box"
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 8,
                          background: 'var(--bg-main)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--primary)',
                          flexShrink: 0
                        }}
                      >
                        <i className={`fa-solid fa-${catInfo?.icon || 'ticket'}`} style={{ fontSize: 14 }} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0, paddingRight: 4 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                          <span className="feed-ticket-id">#{t.id.substring(0, 8)}</span>
                          <span style={{ fontSize: 11, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            • {t.createdBy}
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {t.subject}
                        </div>
                      </div>
                      <div style={{ flexShrink: 0 }}>
                        <span className={`status-tag ${statusInfo.cls}`} style={{ fontSize: 10.5, padding: '2px 8px', whiteSpace: 'nowrap' }}>
                          {statusInfo.label}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Category Breakdown Strip */}
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <h2 style={{ fontSize: 14.5, display: 'flex', alignItems: 'center', gap: 8, margin: 0, fontWeight: 700, color: 'var(--text-primary)' }}>
                  <i className="fa-solid fa-layer-group" style={{ color: 'var(--accent)', fontSize: 13.5 }} />
                  <span>สัดส่วนงานแยกตามหมวดหมู่</span>
                </h2>
              </div>
              <span style={{ fontSize: 11.5, color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>
                ทั้งหมด {totalTickets} รายการ
              </span>
            </div>
            <div style={{ padding: '16px 20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12 }}>
              {catCounts.map((c) => (
                <div
                  key={c.key}
                  style={{
                    background: 'var(--bg-main)',
                    border: '1px solid var(--border-light)',
                    borderRadius: 10,
                    padding: '12px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>
                      <i className={`fa-solid fa-${c.icon}`} style={{ color: 'var(--primary)', fontSize: 12 }} />
                      {c.label}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>
                      {c.count}
                    </span>
                  </div>
                  <div style={{ height: 4, background: 'var(--border-light)', borderRadius: 999, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${c.pct}%`, background: 'var(--primary)', borderRadius: 999 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column Stack: SLA Telemetry Summary + Recent Tickets Feed */}
        <div className="dashboard-right-stack">
          {/* SLA Health & Urgent Pulse Card */}
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <h2 style={{ fontSize: 14.5, display: 'flex', alignItems: 'center', gap: 8, margin: 0, fontWeight: 700, color: 'var(--text-primary)' }}>
                  <i className="fa-solid fa-gauge-high" style={{ color: 'var(--success)', fontSize: 14 }} />
                  <span>การทำงานตามเวลาที่กำหนด</span>
                </h2>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>ภาพรวมการรับเรื่องและแก้ไขปัญหาตามเวลามาตรฐาน</span>
              </div>
              {(role === 'admin' || role === 'manager') && (
                <button
                  type="button"
                  onClick={() => setActiveNav('sla')}
                  className="btn btn-ghost btn-xs"
                  style={{ fontSize: 11.5, padding: '4px 10px' }}
                >
                  ดูรายละเอียดเวลาทำงาน
                </button>
              )}
            </div>

            <div className="dashboard-sla-mini-grid" style={{ padding: '16px 20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 10 }}>
              <div
                style={{
                  background: 'rgba(37, 99, 235, 0.06)',
                  border: '1px solid rgba(37, 99, 235, 0.16)',
                  borderRadius: 10,
                  padding: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4
                }}
              >
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>อยู่ในเวลาที่กำหนด</span>
                <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--primary)', fontVariantNumeric: 'tabular-nums', lineHeight: 1.1 }}>
                  {slaStats.onTrack + slaStats.met}
                </span>
                <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>ทันตามเป้าหมาย</span>
              </div>

              <div
                style={{
                  background: 'rgba(245, 158, 11, 0.08)',
                  border: '1px solid rgba(245, 158, 11, 0.22)',
                  borderRadius: 10,
                  padding: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4
                }}
              >
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>ใกล้ครบกำหนด</span>
                <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--warning)', fontVariantNumeric: 'tabular-nums', lineHeight: 1.1 }}>
                  {slaStats.atRisk}
                </span>
                <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>ใช้เวลาเกิน 75%</span>
              </div>

              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.08)',
                  border: '1px solid rgba(239, 68, 68, 0.22)',
                  borderRadius: 10,
                  padding: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4
                }}
              >
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>เกินเวลาที่กำหนด</span>
                <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--danger)', fontVariantNumeric: 'tabular-nums', lineHeight: 1.1 }}>
                  {slaStats.breached}
                </span>
                <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>ต้องเร่งติดตาม</span>
              </div>
            </div>
          </div>

          {/* Recent Tickets Feed */}
          <div className="dashboard-card" style={{ flex: 1 }}>
            <div className="dashboard-card-header">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <h2 style={{ fontSize: 14.5, display: 'flex', alignItems: 'center', gap: 8, margin: 0, fontWeight: 700, color: 'var(--text-primary)' }}>
                  <i className="fa-solid fa-clock-rotate-left" style={{ color: 'var(--warning)', fontSize: 13.5 }} />
                  <span>รายการแจ้งปัญหาล่าสุด</span>
                </h2>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>5 รายการล่าสุดที่แจ้งเข้ามาในระบบ</span>
              </div>
              <span
                style={{
                  fontSize: 11.5,
                  fontVariantNumeric: 'tabular-nums',
                  background: 'var(--warning-pale)',
                  color: 'var(--warning)',
                  padding: '2px 8px',
                  borderRadius: 6,
                  fontWeight: 600
                }}
              >
                {recentTickets.length} รายการ
              </span>
            </div>

            <div className="dashboard-feed-wrapper" style={{ display: 'flex', flexDirection: 'column' }}>
              {recentTickets.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '44px 16px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                  <i className="fa-regular fa-folder-open" style={{ fontSize: 26, opacity: 0.5 }} />
                  <span style={{ fontSize: 13 }}>ยังไม่มีรายการอัปเดตล่าสุด</span>
                </div>
              ) : (
                recentTickets.slice(0, 5).map((t) => {
                  const statusInfo = STATUS_LABEL[t.status] || { label: t.status, cls: 'status-pending' };
                  const catInfo = CATEGORIES[t.category];
                  return (
                    <div
                      key={t.id}
                      className="feed-item-row"
                      onClick={() => openTicketDetail(t.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div
                        className="feed-icon-box"
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 8,
                          background: 'var(--bg-main)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--text-secondary)',
                          flexShrink: 0
                        }}
                      >
                        <i className={`fa-solid fa-${catInfo?.icon || 'ticket'}`} style={{ fontSize: 13.5 }} />
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 3, gap: 6 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                            <span className="feed-ticket-id">#{t.id.substring(0, 8)}</span>
                            <span style={{ fontSize: 11, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              • {catInfo?.label || t.category}
                            </span>
                          </div>
                          <span style={{ fontSize: 11, color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums', flexShrink: 0 }}>
                            {t.createdAt.split(',')[0]}
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}
                          title={t.subject}
                        >
                          {t.subject}
                        </div>
                      </div>

                      <div style={{ flexShrink: 0 }}>
                        <span className={`status-tag ${statusInfo.cls}`} style={{ fontSize: 10.5, padding: '2px 7px' }}>
                          {statusInfo.label}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
