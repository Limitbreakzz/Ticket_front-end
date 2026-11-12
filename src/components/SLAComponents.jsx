import { calcSLA, calcResponseSLA, SLA_STATUS_CONFIG, formatDuration, formatDeadline } from '../utils/sla';

const RESPONSE_SLA_LABELS = {
  'not-started': 'รอรับเรื่อง',
  'on-track': 'อยู่ในเวลาที่กำหนด',
  'at-risk': 'ใกล้ครบเวลารับเรื่อง',
  'breached': 'เกินเวลารับเรื่อง',
  'met': 'รับเรื่องทันเวลา',
  'missed': 'รับเรื่องช้ากว่ากำหนด',
};

const RESOLUTION_SLA_LABELS = {
  'not-started': 'รอเจ้าหน้าที่รับงาน',
  'on-track': 'อยู่ในเวลาที่กำหนด',
  'at-risk': 'ใกล้ครบกำหนดเวลา',
  'breached': 'เกินเวลาที่กำหนด',
  'met': 'เสร็จทันเวลา',
  'missed': 'เสร็จช้ากว่ากำหนด',
};

// Compact inline SLA badge — used in ticket tables.
export function SLABadge({ ticket }) {
  // A ticket is considered acknowledged if it has an agent assigned or status is not pending/new
  const isAcknowledged = (ticket.assignedTo && ticket.assignedTo !== 'รอมอบหมาย') || !['pending', 'new', 'wait-approve'].includes(ticket.status);

  if (!isAcknowledged) {
    // Show Response SLA status
    const slaResp = calcResponseSLA(ticket);
    if (!slaResp) return null;
    const cfgResp = SLA_STATUS_CONFIG[slaResp.slaStatus];
    const displayLabel = RESPONSE_SLA_LABELS[slaResp.slaStatus] || cfgResp.label;

    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 4,
          padding: '2px 8px',
          borderRadius: 'var(--radius-sm)',
          background: cfgResp.bg,
          color: cfgResp.color,
          fontSize: 11,
          fontWeight: 600,
          whiteSpace: 'nowrap',
        }}>
          <i className={`fa-solid fa-${cfgResp.icon}`} aria-hidden="true"></i> {displayLabel}
        </span>
      </div>
    );
  } else {
    // Show Resolution SLA status
    const sla = calcSLA(ticket);
    if (!sla) return null;
    const cfg = SLA_STATUS_CONFIG[sla.slaStatus];
    const displayLabel = RESOLUTION_SLA_LABELS[sla.slaStatus] || cfg.label;

    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 4,
          padding: '2px 8px',
          borderRadius: 'var(--radius-sm)',
          background: cfg.bg,
          color: cfg.color,
          fontSize: 11,
          fontWeight: 600,
          whiteSpace: 'nowrap',
        }}>
          <i className={`fa-solid fa-${cfg.icon}`} aria-hidden="true"></i> {displayLabel}
        </span>
      </div>
    );
  }
}

// Progress bar strip — shows % of SLA consumed.
export function SLABar({ ticket, showLabel = true, showBottomLabel = true, stackLabel = false }) {
  // A ticket is considered acknowledged if it has an agent assigned or status is not pending/new
  const isAcknowledged = (ticket.assignedTo && ticket.assignedTo !== 'รอมอบหมาย') || !['pending', 'new', 'wait-approve'].includes(ticket.status);

  const sla = isAcknowledged ? calcSLA(ticket) : calcResponseSLA(ticket);
  if (!sla) return null;
  const cfg = SLA_STATUS_CONFIG[sla.slaStatus];
  const displayLabel = isAcknowledged 
    ? (RESOLUTION_SLA_LABELS[sla.slaStatus] || cfg.label)
    : (RESPONSE_SLA_LABELS[sla.slaStatus] || cfg.label);

  const pct = Math.round(sla.pct);
  const remaining = sla.slaStatus === 'not-started'
    ? 'ยังไม่เริ่ม'
    : (sla.remainingH > 0
      ? `เหลืออีก ${formatDuration(sla.remainingH)}`
      : `เกินกำหนด ${formatDuration(Math.abs(sla.remainingH))}`);

  return (
    <div style={{ width: '100%' }}>
      {showLabel && (
        <div style={{
          display: 'flex',
          flexDirection: stackLabel ? 'column' : 'row',
          justifyContent: stackLabel ? 'flex-start' : 'space-between',
          alignItems: stackLabel ? 'flex-start' : 'center',
          marginBottom: 4,
          gap: stackLabel ? 2 : 8
        }}>
          <span style={{ fontSize: 11, color: cfg.color, fontWeight: 700, whiteSpace: 'nowrap' }}>
            <i className={`fa-solid fa-${cfg.icon}`}  aria-hidden="true"></i> {displayLabel}
          </span>
          <span style={{ fontSize: 10.5, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            {sla.isClosed ? (sla.slaStatus === 'met' ? (isAcknowledged ? 'แก้ไขเสร็จทันเวลา' : 'รับเรื่องทันเวลา') : (isAcknowledged ? 'ไม่ทันกำหนดการแก้ไข' : 'ไม่ทันกำหนดการรับเรื่อง')) : remaining}
          </span>
        </div>
      )}
      <div style={{
        height: 6, background: 'var(--bg-main)',
        borderRadius: 'var(--radius-full)', overflow: 'hidden',
      }}>
        <div style={{
          height: '100%', width: '100%',
          transform: `scaleX(${sla.isClosed ? 1 : Math.min(100, Math.max(0, pct)) / 100})`,
          transformOrigin: 'left',
          background: cfg.color,
          borderRadius: 'var(--radius-full)',
          transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        }} />
      </div>
      {showLabel && showBottomLabel && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 3, gap: 8 }}>
          <span style={{ fontSize: 10, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            {formatDuration(sla.elapsedH)} / {sla.policy.label}
          </span>
          <span style={{ fontSize: 10, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            ครบ: {formatDeadline(sla.deadlineDate)}
          </span>
        </div>
      )}
    </div>
  );
}

// Full SLA detail block — used in ticket detail modal.
export function SLADetail({ ticket }) {
  const slaRes = calcSLA(ticket);
  const slaResp = calcResponseSLA(ticket);
  if (!slaRes || !slaResp) return null;

  const cfgRes = SLA_STATUS_CONFIG[slaRes.slaStatus];
  const cfgResp = SLA_STATUS_CONFIG[slaResp.slaStatus];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* 1. Response SLA */}
      <div style={{
        border: `1px solid ${cfgResp.color}35`,
        borderRadius: 'var(--radius-lg)',
        background: cfgResp.bg,
        padding: '14px 16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 10 }}>
          <span style={{ fontSize: 15, color: cfgResp.color, marginTop: 1 }}><i className={`fa-solid fa-${cfgResp.icon}`}  aria-hidden="true"></i></span>
          <span style={{ fontWeight: 600, color: cfgResp.color, fontSize: 13, flex: 1, lineHeight: '1.4' }}>
            ระยะเวลารับเรื่อง — {RESPONSE_SLA_LABELS[slaResp.slaStatus] || cfgResp.label}
          </span>
          <span style={{
            background: cfgResp.color,
            color: '#fff',
            fontSize: 11,
            fontWeight: 600,
            padding: '2px 8px',
            borderRadius: 'var(--radius-sm)',
            flexShrink: 0,
            marginLeft: 8,
            fontVariantNumeric: 'tabular-nums',
          }}>
            {slaResp.isClosed ? (slaResp.slaStatus === 'met' ? 'ทันเวลา' : 'เกินเวลา') : `${Math.round(slaResp.pct)}%`}
          </span>
        </div>

        {/* Progress bar */}
        <div style={{ height: 6, background: 'var(--bg-main)', borderRadius: 'var(--radius-full)', marginBottom: 10, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: '100%',
            transform: `scaleX(${slaResp.isClosed ? 1 : Math.min(100, Math.max(0, slaResp.pct)) / 100})`,
            transformOrigin: 'left',
            background: cfgResp.color,
            borderRadius: 'var(--radius-full)',
            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          }} />
        </div>

        <div className="sla-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 20px' }}>
          <SLARow label="เวลามาตรฐาน" value={slaResp.policy.label} />
          <SLARow label="ต้องรับเรื่องภายใน" value={formatDeadline(slaResp.deadlineDate)} />
          <SLARow label="เวลาที่ใช้ไป" value={formatDuration(slaResp.elapsedH)} />
          {!slaResp.isClosed && slaResp.remainingH > 0 && (
            <SLARow label="เวลาที่เหลือ" value={formatDuration(slaResp.remainingH)} highlight={slaResp.slaStatus === 'at-risk'} />
          )}
          {!slaResp.isClosed && slaResp.remainingH <= 0 && (
            <SLARow label="เกินเวลาไป" value={formatDuration(Math.abs(slaResp.remainingH))} danger />
          )}
          {slaResp.isClosed && (
            <SLARow label="สรุปเวลารับเรื่อง" value={slaResp.slaStatus === 'met' ? 'รับเรื่องทันเวลา' : 'รับเรื่องช้ากว่ากำหนด'} danger={slaResp.slaStatus !== 'met'} />
          )}
        </div>
      </div>

      {/* 2. Resolution SLA */}
      <div style={{
        border: `1px solid ${cfgRes.color}35`,
        borderRadius: 'var(--radius-lg)',
        background: cfgRes.bg,
        padding: '14px 16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 10 }}>
          <span style={{ fontSize: 15, color: cfgRes.color, marginTop: 1 }}><i className={`fa-solid fa-${cfgRes.icon}`}  aria-hidden="true"></i></span>
          <span style={{ fontWeight: 600, color: cfgRes.color, fontSize: 13, flex: 1, lineHeight: '1.4' }}>
            ระยะเวลาแก้ไขปัญหา — {RESOLUTION_SLA_LABELS[slaRes.slaStatus] || cfgRes.label}
          </span>
          <span style={{
            background: cfgRes.color,
            color: '#fff',
            fontSize: 11,
            fontWeight: 600,
            padding: '2px 8px',
            borderRadius: 'var(--radius-sm)',
            flexShrink: 0,
            marginLeft: 8,
            fontVariantNumeric: 'tabular-nums',
          }}>
            {slaRes.isClosed ? (slaRes.slaStatus === 'met' ? 'ทันเวลา' : 'เกินเวลา') : `${Math.round(slaRes.pct)}%`}
          </span>
        </div>

        {/* Progress bar */}
        <div style={{ height: 6, background: 'var(--bg-main)', borderRadius: 'var(--radius-full)', marginBottom: 10, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: '100%',
            transform: `scaleX(${slaRes.isClosed ? 1 : Math.min(100, Math.max(0, slaRes.pct)) / 100})`,
            transformOrigin: 'left',
            background: cfgRes.color,
            borderRadius: 'var(--radius-full)',
            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          }} />
        </div>

        <div className="sla-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 20px' }}>
          <SLARow label="เวลามาตรฐาน" value={slaRes.policy.label} />
          <SLARow label="ต้องแก้ไขเสร็จภายใน" value={formatDeadline(slaRes.deadlineDate)} />
          <SLARow label="เวลาที่ใช้ไป" value={formatDuration(slaRes.elapsedH)} />
          {!slaRes.isClosed && slaRes.remainingH > 0 && (
            <SLARow label="เวลาที่เหลือ" value={formatDuration(slaRes.remainingH)} highlight={slaRes.slaStatus === 'at-risk'} />
          )}
          {!slaRes.isClosed && slaRes.remainingH <= 0 && (
            <SLARow label="เกินเวลาไป" value={formatDuration(Math.abs(slaRes.remainingH))} danger />
          )}
          {slaRes.isClosed && (
            <SLARow label="สรุปเวลาแก้ไข" value={slaRes.slaStatus === 'met' ? 'แก้ไขเสร็จทันเวลา' : 'แก้ไขเสร็จช้ากว่ากำหนด'} danger={slaRes.slaStatus !== 'met'} />
          )}
        </div>
      </div>
    </div>
  );
}

function SLARow({ label, value, highlight, danger }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      <span style={{ fontSize: 10.5, color: 'var(--text-muted)', fontWeight: 500 }}>
        {label}
      </span>
      <span style={{
        fontSize: 12, fontWeight: 600,
        fontVariantNumeric: 'tabular-nums',
        color: danger ? '#ef4444' : highlight ? '#d97706' : 'inherit',
      }}>
        {value}
      </span>
    </div>
  );
}
