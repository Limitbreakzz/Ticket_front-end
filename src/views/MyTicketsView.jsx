import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ROLES } from '../data/mockData';
import TicketTable from '../components/TicketTable';
import TicketFormModal from '../components/TicketFormModal';
import { motion, AnimatePresence } from 'framer-motion';
import ApprovalView from './ApprovalView';

export default function MyTicketsView({ filterOverride, titleOverride, defaultTab }) {
  const { tickets, role, currentUser, activeNav, reloadTickets, setShowCreateModal } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [deptTab, setDeptTab] = useState(() => {
    return window.tempTicketTab || defaultTab || 'my-created';
  });
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    if (reloadTickets && !filterOverride) {
      reloadTickets(false, false);
    }
  }, [reloadTickets, filterOverride]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (window.tempTicketTab) {
      const nextTab = window.tempTicketTab;
      const timer = setTimeout(() => {
        setDeptTab(nextTab);
        window.tempTicketTab = null;
      }, 0);
      return () => clearTimeout(timer);
    } else if (defaultTab) {
      const timer = setTimeout(() => {
        setDeptTab(defaultTab);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [defaultTab]);

  // Department name resolution
  const ourDept =
    currentUser?.department?.name ||
    currentUser?.departmentName ||
    (typeof currentUser?.department === 'string' ? currentUser.department : null) ||
    null;

  const baseTickets = filterOverride ?? tickets;
  const isAdmin = role === ROLES.ADMIN;

  // 1) Ticket ของฉัน (created by me)
  const myCreatedTickets = baseTickets.filter(
    (t) =>
      (currentUser?.id && (t.userId === currentUser.id || t.reporterId === currentUser.id)) ||
      (currentUser?.name && t.createdBy === currentUser.name)
  );

  // 2) งานในการดูแลของฉัน (assigned to me)
  const myAssignedTickets = baseTickets.filter(
    (t) =>
      (currentUser?.name && t.assignedTo === currentUser.name) ||
      (currentUser?.id &&
        (t.agentId === currentUser.id || t.assignedToId === currentUser.id || t.receiverManager?.id === currentUser.id))
  );

  // 3) Ticket ที่แผนกเราส่งออก
  const outboundTickets = isAdmin
    ? baseTickets
    : ourDept
      ? baseTickets.filter((t) => t.department === ourDept)
      : [];

  // 4) Ticket ทั้งหมดของแผนก (หรือทั้งหมดในระบบสำหรับ Admin)
  const inboundTickets = isAdmin
    ? baseTickets
    : ourDept
      ? baseTickets.filter((t) => t.targetDepartment === ourDept)
      : [];

  // 5) Ticket รอการอนุมัติ
  const waitApproveTickets = baseTickets.filter((t) => t.status === 'wait-approve');

  const getTabOptions = () => {
    if (activeNav === 'escalated') {
      return [];
    }
    if (activeNav === 'track') {
      return [
        { value: 'my-created', label: 'รายการที่ฉันแจ้ง', count: myCreatedTickets.length, icon: 'fa-user' },
        { value: 'my-assigned', label: 'งานที่ฉันรับผิดชอบ', count: myAssignedTickets.length, icon: 'fa-user-check' }
      ];
    }
    switch (role) {
      case ROLES.ADMIN:
        return [
          { value: 'my-assigned', label: 'งานที่ฉันรับผิดชอบ', count: myAssignedTickets.length, icon: 'fa-user-check' },
          { value: 'inbound', label: 'รายการทั้งหมด', count: inboundTickets.length, icon: 'fa-layer-group' },
          { value: 'wait-approve', label: 'รออนุมัติ', count: waitApproveTickets.length, icon: 'fa-clipboard-check' }
        ];
      case ROLES.MANAGER:
      case ROLES.EMPLOYEE:
      default:
        return [
          { value: 'my-assigned', label: 'งานที่ฉันรับผิดชอบ', count: myAssignedTickets.length, icon: 'fa-user-check' },
          { value: 'outbound', label: 'ส่งไปแผนกอื่น', count: outboundTickets.length, icon: 'fa-paper-plane' },
          { value: 'inbound', label: 'ทั้งหมดของแผนก', count: inboundTickets.length, icon: 'fa-building-user' }
        ];
    }
  };

  const displayTickets =
    deptTab === 'my-created'
      ? myCreatedTickets
      : deptTab === 'my-assigned'
        ? myAssignedTickets
        : deptTab === 'outbound'
          ? outboundTickets
          : deptTab === 'wait-approve'
            ? waitApproveTickets
            : inboundTickets;

  const getHeaderTitle = () => {
    if (titleOverride && (!defaultTab || deptTab === defaultTab)) return titleOverride;
    if (deptTab === 'my-created') return 'รายการที่ฉันแจ้ง';
    if (deptTab === 'my-assigned') return 'งานที่ฉันรับผิดชอบ';
    if (deptTab === 'outbound') return ourDept ? `รายการที่ ${ourDept} ส่งไปแผนกอื่น` : 'รายการที่ส่งไปแผนกอื่น';
    if (deptTab === 'wait-approve') return 'รายการรออนุมัติ';
    return isAdmin ? 'รายการแจ้งปัญหาทั้งหมด' : ourDept ? `รายการทั้งหมดของ ${ourDept}` : 'รายการทั้งหมดของแผนก';
  };

  const getHeaderSubtitle = () => {
    if (activeNav === 'escalated') return 'รายการที่มีความสำคัญสูงและด่วนมากที่ต้องเร่งดำเนินการช่วยเหลือ';
    if (deptTab === 'my-created') return 'ติดตามสถานะและความคืบหน้าของปัญหาหรือบริการที่คุณแจ้งไว้';
    if (deptTab === 'my-assigned') return 'รายการที่คุณเป็นผู้รับผิดชอบดูแลและแก้ไขปัญหา';
    if (deptTab === 'outbound') return 'ติดตามรายการที่แผนกของคุณส่งเรื่องไปขอรับบริการจากแผนกอื่น';
    if (deptTab === 'wait-approve') return 'ตรวจสอบและพิจารณาอนุมัติคำขอจากพนักงานในแผนก';
    return 'รวมรายการแจ้งปัญหาและขอรับบริการทั้งหมดในส่วนที่คุณดูแล';
  };

  // Stats calculation
  const totalCount = displayTickets.length;
  const newOrPendingCount = displayTickets.filter(
    (t) => t.status === 'pending' || t.status === 'new' || t.status === 'wait-approve'
  ).length;
  const inProgressCount = displayTickets.filter(
    (t) => t.status === 'progress' || t.status === 'in-progress' || t.status === 'wait-parts'
  ).length;
  const resolvedCount = displayTickets.filter((t) => t.status === 'resolved' || t.status === 'closed').length;
  const resolutionPct = totalCount > 0 ? Math.round((resolvedCount / totalCount) * 100) : 0;

  const tabOptions = getTabOptions();

  return (
    <div className="view-container">
      {/* 1. Unified Enterprise Page Header Bar */}
      <div className="page-header-bar">
        <div className="page-header-main">
          <div className="page-header-icon">
            <i
              className={`fa-solid ${
                activeNav === 'escalated'
                  ? 'fa-triangle-exclamation'
                  : deptTab === 'my-assigned'
                    ? 'fa-user-check'
                    : deptTab === 'outbound'
                      ? 'fa-paper-plane'
                      : 'fa-layer-group'
              }`}
              aria-hidden="true"
            />
          </div>
          <div className="page-header-copy">
            <div className="page-header-title-row">
              <h1 className="page-header-title">{getHeaderTitle()}</h1>
              <span
                style={{
                  background: 'var(--bg-main)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border)',
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: 11,
                  fontWeight: 600,
                  fontFamily: 'var(--font-mono)',
                  fontVariantNumeric: 'tabular-nums'
                }}
              >
                {totalCount} รายการ
              </span>
            </div>
            <p className="page-header-subtitle">{getHeaderSubtitle()}</p>
          </div>
        </div>

        <div className="page-header-actions">
          {tabOptions.length > 1 && (
            <div className="segmented-tab-bar">
              {tabOptions.map((tab) => {
                const active = deptTab === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setDeptTab(tab.value)}
                    className={`segmented-tab-btn ${active ? 'active' : ''}`}
                  >
                    {tab.icon && <i className={`fa-solid ${tab.icon}`} style={{ fontSize: 11.5 }} />}
                    <span>{tab.label}</span>
                    <span className="segmented-tab-count">{tab.count}</span>
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="btn btn-primary"
            style={{ height: 36, padding: '0 14px', fontSize: 12.5, fontWeight: 600 }}
          >
            <i className="fa-solid fa-plus" style={{ fontSize: 11 }} />
            <span>แจ้งปัญหา</span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {deptTab === 'wait-approve' ? (
          <motion.div
            key="wait-approve"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <ApprovalView isEmbedded={true} />
          </motion.div>
        ) : (
          <motion.div
            key={deptTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
          >
            {/* 2. Enriched 4-Card KPI Strip */}
            <div className="enterprise-kpi-grid">
              {/* Card 1: Total */}
              <div className="enterprise-kpi-card">
                <div className="enterprise-kpi-top">
                  <span className="enterprise-kpi-label">รายการทั้งหมดในหน้านี้</span>
                  <div
                    className="enterprise-kpi-icon kpi-icon-box"
                    style={{ background: 'var(--bg-main)', color: 'var(--text-secondary)', border: '1px solid var(--border-light)' }}
                  >
                    <i className="fa-solid fa-ticket" />
                  </div>
                </div>
                <div>
                  <div className="enterprise-kpi-value-row">
                    <span className="enterprise-kpi-value">{totalCount}</span>
                    <span className="enterprise-kpi-unit">รายการ</span>
                  </div>
                  <div className="enterprise-kpi-bar">
                    <div className="enterprise-kpi-bar-fill" style={{ width: '100%', background: 'var(--text-muted)' }} />
                  </div>
                </div>
                <div className="enterprise-kpi-footer">
                  <span>งานที่ยังดำเนินการอยู่</span>
                  <strong style={{ color: 'var(--text-primary)' }}>{totalCount - resolvedCount} รายการ</strong>
                </div>
              </div>

              {/* Card 2: New / Pending */}
              <div className="enterprise-kpi-card">
                <div className="enterprise-kpi-top">
                  <span className="enterprise-kpi-label">{isMobile ? 'รอดำเนินการ' : 'รายการใหม่ / รอดำเนินการ'}</span>
                  <div className="enterprise-kpi-icon kpi-icon-box" style={{ background: 'var(--primary-pale)', color: 'var(--primary)' }}>
                    <i className="fa-solid fa-square-plus" />
                  </div>
                </div>
                <div>
                  <div className="enterprise-kpi-value-row">
                    <span className="enterprise-kpi-value" style={{ color: 'var(--primary)' }}>{newOrPendingCount}</span>
                    <span className="enterprise-kpi-unit">รายการ</span>
                  </div>
                  <div className="enterprise-kpi-bar">
                    <div
                      className="enterprise-kpi-bar-fill"
                      style={{
                        width: `${totalCount > 0 ? Math.round((newOrPendingCount / totalCount) * 100) : 0}%`,
                        background: 'var(--primary)'
                      }}
                    />
                  </div>
                </div>
                <div className="enterprise-kpi-footer">
                  <span>สัดส่วนรอดำเนินการ</span>
                  <strong style={{ color: 'var(--primary)' }}>
                    {totalCount > 0 ? Math.round((newOrPendingCount / totalCount) * 100) : 0}%
                  </strong>
                </div>
              </div>

              {/* Card 3: In Progress */}
              <div className="enterprise-kpi-card">
                <div className="enterprise-kpi-top">
                  <span className="enterprise-kpi-label">กำลังดำเนินการ</span>
                  <div className="enterprise-kpi-icon kpi-icon-box" style={{ background: 'var(--warning-pale)', color: 'var(--warning)' }}>
                    <i className="fa-solid fa-screwdriver-wrench" />
                  </div>
                </div>
                <div>
                  <div className="enterprise-kpi-value-row">
                    <span className="enterprise-kpi-value" style={{ color: 'var(--warning)' }}>{inProgressCount}</span>
                    <span className="enterprise-kpi-unit">รายการ</span>
                  </div>
                  <div className="enterprise-kpi-bar">
                    <div
                      className="enterprise-kpi-bar-fill"
                      style={{
                        width: `${totalCount > 0 ? Math.round((inProgressCount / totalCount) * 100) : 0}%`,
                        background: 'var(--warning)'
                      }}
                    />
                  </div>
                </div>
                <div className="enterprise-kpi-footer">
                  <span>กำลังเร่งช่วยเหลือ</span>
                  <strong style={{ color: 'var(--warning)' }}>
                    {totalCount > 0 ? Math.round((inProgressCount / totalCount) * 100) : 0}%
                  </strong>
                </div>
              </div>

              {/* Card 4: Resolved */}
              <div className="enterprise-kpi-card">
                <div className="enterprise-kpi-top">
                  <span className="enterprise-kpi-label">แก้ไขแล้ว</span>
                  <div className="enterprise-kpi-icon kpi-icon-box" style={{ background: 'var(--success-pale)', color: 'var(--success)' }}>
                    <i className="fa-solid fa-circle-check" />
                  </div>
                </div>
                <div>
                  <div className="enterprise-kpi-value-row">
                    <span className="enterprise-kpi-value" style={{ color: 'var(--success)' }}>{resolvedCount}</span>
                    <span className="enterprise-kpi-unit">รายการ</span>
                  </div>
                  <div className="enterprise-kpi-bar">
                    <div className="enterprise-kpi-bar-fill" style={{ width: `${resolutionPct}%`, background: 'var(--success)' }} />
                  </div>
                </div>
                <div className="enterprise-kpi-footer">
                  <span>อัตราความสำเร็จ</span>
                  <strong style={{ color: 'var(--success)' }}>{resolutionPct}%</strong>
                </div>
              </div>
            </div>

            {/* 3. Ticket Table Card */}
            <TicketTable
              tickets={displayTickets}
              title={getHeaderTitle()}
              showPersonalToggle={role === ROLES.MANAGER || role === ROLES.ADMIN}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {showForm && <TicketFormModal onClose={() => setShowForm(false)} />}
    </div>
  );
}
