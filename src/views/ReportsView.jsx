import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import * as api from '../utils/api';
import { ReportsSkeleton } from '../components/PageSkeletons';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

export default function ReportsView() {
  const { tickets, role, currentUser, addToast } = useApp();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Detection for mobile layout
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const loadAnalytics = useCallback(async (active = true, force = false) => {
    const cachedData = sessionStorage.getItem('cached_analytics');
    const cachedTime = sessionStorage.getItem('cached_analytics_time');
    const now = Date.now();

    if (!force && cachedData && cachedTime && (now - Number(cachedTime) < 15000)) {
      if (active) {
        setAnalytics(JSON.parse(cachedData));
        setLoading(false);
        setRefreshing(false);
      }
      return;
    }

    setRefreshing(true);
    const startTime = Date.now();
    try {
      const data = await api.fetchAnalytics();
      if (!active) return;

      if (force) {
        const elapsed = Date.now() - startTime;
        if (elapsed < 300) {
          await new Promise(resolve => setTimeout(resolve, 300 - elapsed));
        }
      }

      setAnalytics(data);
      sessionStorage.setItem('cached_analytics', JSON.stringify(data));
      sessionStorage.setItem('cached_analytics_time', String(Date.now()));
    } catch (err) {
      console.error("Error loading analytics:", err);
      if (active) {
        if (cachedData) {
          setAnalytics(JSON.parse(cachedData));
        }
        addToast("โหลดข้อมูลสถิติล้มเหลว: " + err.message, "error");
      }
    } finally {
      if (active) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, [addToast]);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) loadAnalytics(active, false);
    });
    return () => {
      active = false;
    };
  }, [loadAnalytics]);

  if ((loading && !analytics) || refreshing) {
    return <ReportsSkeleton />;
  }

  const summary = analytics?.summary || { total: 0, active: 0, resolved: 0, cancelled: 0 };
  const statusDataRaw = analytics?.statusData || [];
  const priorityDataRaw = analytics?.priorityData || [];
  const categoryDataRaw = analytics?.categoryData || [];
  const departmentDataRaw = analytics?.departmentData || [];

  // Calculate resolution and active rates
  const resolutionRate = summary.total > 0 ? Math.round((summary.resolved / summary.total) * 100) : 0;
  const activeRate = summary.total > 0 ? Math.round((summary.active / summary.total) * 100) : 0;

  // Helpers to get priority meta
  const getPriorityInfo = (pri) => {
    switch (pri) {
      case 'CRITICAL': return { label: 'วิกฤต', color: 'var(--urgency-critical)' };
      case 'HIGH': return { label: 'สูง', color: 'var(--urgency-high)' };
      case 'MEDIUM': return { label: 'ปานกลาง', color: 'var(--urgency-medium)' };
      case 'LOW': return { label: 'ต่ำ', color: 'var(--urgency-low)' };
      default: return { label: pri, color: 'var(--text-muted)' };
    }
  };

  // Helpers to get category meta
  const getCategoryInfo = (cat) => {
    const key = cat ? cat.toLowerCase() : '';
    switch (key) {
      case 'hardware': return { label: 'ฮาร์ดแวร์ / อุปกรณ์', color: 'var(--cat-hardware)' };
      case 'software': return { label: 'ซอฟต์แวร์ / โปรแกรม', color: 'var(--cat-software)' };
      case 'network':  return { label: 'อินเทอร์เน็ต / Wi-Fi', color: 'var(--cat-network)' };
      case 'access':   return { label: 'สิทธิ์เข้าใช้งาน', color: 'var(--cat-access)' };
      case 'other':    return { label: 'ทั่วไป / บริการอื่นๆ', color: 'var(--cat-other)' };
      default:         return { label: cat, color: 'var(--text-muted)' };
    }
  };

  // Helpers to get status meta
  const getStatusInfo = (st) => {
    switch (st) {
      case 'NEW':
      case 'pending':
        return { label: 'รอดำเนินการ', color: 'var(--status-pending)' };
      case 'IN_PROGRESS':
      case 'progress':
        return { label: 'กำลังดำเนินการ', color: 'var(--status-progress)' };
      case 'PENDING_APPROVAL':
      case 'wait-approve':
        return { label: 'รออนุมัติ', color: 'var(--status-approve)' };
      case 'APPROVED':
      case 'approved':
        return { label: 'อนุมัติแล้ว', color: 'var(--status-approved)' };
      case 'REJECTED':
      case 'rejected':
        return { label: 'ไม่อนุมัติ', color: 'var(--status-rejected)' };
      case 'FORWARDED':
      case 'forwarded':
        return { label: 'ส่งต่อแผนกอื่น', color: 'var(--status-forwarded)' };
      case 'WAITING_PARTS':
      case 'wait-parts':
        return { label: 'รออะไหล่ / อุปกรณ์', color: 'var(--status-parts)' };
      case 'RESOLVED':
      case 'resolved':
        return { label: 'แก้ไขแล้ว', color: 'var(--status-resolved)' };
      case 'CLOSED':
      case 'closed':
        return { label: 'ปิดงานแล้ว', color: 'var(--status-closed)' };
      case 'CANCELLED':
      case 'cancelled':
        return { label: 'ยกเลิกแล้ว', color: 'var(--status-cancelled)' };
      default:
        return { label: st, color: 'var(--text-muted)' };
    }
  };

  // Format Recharts friendly data arrays
  const formattedStatusData = statusDataRaw.map(st => {
    const info = getStatusInfo(st.status);
    return { name: info.label, value: st.count, color: info.color };
  });

  const formattedPriorityData = priorityDataRaw.map(pr => {
    const info = getPriorityInfo(pr.priority);
    return { name: info.label, value: pr.count, color: info.color };
  });

  const formattedCategoryData = categoryDataRaw.map(cat => {
    const info = getCategoryInfo(cat.category || cat.categoryName);
    return { name: info.label, value: cat.count, color: info.color };
  });

  const formattedDepartmentData = departmentDataRaw.map(dept => ({
    name: dept.departmentName || 'ไม่ระบุ',
    value: dept.count || 0
  }));

  // Top agents workload calculation (For Manager view)
  const myDeptName = currentUser?.department?.name || currentUser?.departmentName || (typeof currentUser?.department === 'string' ? currentUser.department : null);
  const agentMap = {};
  (tickets || []).forEach(t => {
    if (t.assignedTo && t.assignedTo !== 'รอมอบหมาย') {
      const inMyTargetDept = myDeptName && (t.targetDepartment === myDeptName);
      if (inMyTargetDept || role === 'admin') {
        agentMap[t.assignedTo] = (agentMap[t.assignedTo] || 0) + 1;
      }
    }
  });

  const formattedAgentData = Object.keys(agentMap)
    .map(name => ({ name, value: agentMap[name] }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="view-container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* 1. Unified Enterprise Page Header Bar */}
      <div className="page-header-bar">
        <div className="page-header-main">
          <div className="page-header-icon">
            <i className="fa-solid fa-chart-line" aria-hidden="true" />
          </div>
          <div className="page-header-copy">
            <div className="page-header-title-row">
              <h1 className="page-header-title">
                {role === 'manager' ? 'สรุปผลงานและการดำเนินงานของแผนก' : 'รายงานและสถิติภาพรวมระบบ'}
              </h1>
              {role === 'manager' && (
                <span style={{
                  fontSize: 11.5,
                  padding: '3px 10px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--primary-pale)',
                  color: 'var(--primary)',
                  fontWeight: 600,
                  border: '1px solid rgba(37,99,235,0.2)'
                }}>
                  <i className="fa-solid fa-building" style={{ marginRight: 5 }} />
                  แผนก {currentUser?.department?.name || currentUser?.departmentName || 'ของท่าน'}
                </span>
              )}
            </div>
            <p className="page-header-subtitle">
              วิเคราะห์ปริมาณงาน สัดส่วนความเร่งด่วน ประสิทธิภาพการแก้ไขปัญหา และภาระงานแบบเรียลไทม์
            </p>
          </div>
        </div>

        <div className="page-header-actions">
          <button
            type="button"
            onClick={() => loadAnalytics(true, true)}
            disabled={loading || refreshing}
            className="btn btn-primary"
            style={{
              height: 38,
              padding: '0 16px',
              borderRadius: 'var(--radius-md)',
              fontSize: 13,
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8
            }}
          >
            <i className={`fa-solid ${refreshing ? 'fa-spinner fa-spin' : 'fa-arrows-rotate'}`} />
            <span>{refreshing ? 'กำลังอัปเดต...' : 'อัปเดตสถิติล่าสุด'}</span>
          </button>
        </div>
      </div>

      {/* 2. Asymmetric Executive KPI Section (Hero Metric + 3 Supporting Cards) */}
      <div className="reports-kpi-grid">
        {/* Hero Card: ภาพรวมและอัตราความสำเร็จ */}
        <div
          className="dashboard-card"
          style={{
            padding: '24px 26px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 16,
            minHeight: 180,
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, width: 4, height: '100%', background: 'linear-gradient(to bottom, #2563eb, #38bdf8)' }} />
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.01em' }}>
                  คำขอแจ้งปัญหาทั้งหมดในระบบ
                </span>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>
                  บันทึกเคสสะสมทั้งหมดตั้งแต่เริ่มระบบ
                </div>
              </div>
              <div style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: 'var(--primary-pale)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                border: '1px solid rgba(37,99,235,0.18)'
              }}>
                <i className="fa-solid fa-ticket" />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span style={{ fontSize: 38, fontWeight: 800, color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.03em', lineHeight: 1 }}>
                {summary.total}
              </span>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>รายการ</span>
            </div>
          </div>

          <div style={{
            background: 'var(--bg-main)',
            borderRadius: 'var(--radius-md)',
            padding: '10px 14px',
            border: '1px solid var(--border-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10
          }}>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              ยกเลิกคำขอ: <strong style={{ color: 'var(--text-primary)' }}>{summary.cancelled || 0} เคส</strong>
            </span>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              สัดส่วนงานคงค้าง: <strong style={{ color: 'var(--warning)' }}>{activeRate}%</strong>
            </span>
          </div>
        </div>

        {/* Card 2: งานที่กำลังดำเนินการ */}
        <div
          className="dashboard-card"
          style={{
            padding: '24px 26px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 16,
            minHeight: 180,
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, width: 4, height: '100%', background: 'var(--warning)' }} />
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.01em' }}>
                  กำลังดำเนินการแก้ไข
                </span>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>
                  เคสที่อยู่ระหว่างช่างตรวจสอบและลงมือแก้ไข
                </div>
              </div>
              <div style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: 'var(--warning-pale)',
                color: 'var(--warning)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                border: '1px solid rgba(217,119,6,0.2)'
              }}>
                <i className="fa-solid fa-screwdriver-wrench" />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span style={{ fontSize: 38, fontWeight: 800, color: 'var(--warning)', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.03em', lineHeight: 1 }}>
                {summary.active}
              </span>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>รายการ</span>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
              <span>ความคืบหน้าของงานทั้งหมด</span>
              <strong style={{ color: 'var(--warning)' }}>{activeRate}%</strong>
            </div>
            <div style={{ height: 6, background: 'var(--bg-main)', borderRadius: 999, overflow: 'hidden', border: '1px solid var(--border-light)' }}>
              <div style={{ height: '100%', width: `${activeRate}%`, background: 'var(--warning)', borderRadius: 999 }} />
            </div>
          </div>
        </div>

        {/* Card 3: อัตราความสำเร็จ (Resolution Rate) */}
        <div
          className="dashboard-card"
          style={{
            padding: '24px 26px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 16,
            minHeight: 180,
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, width: 4, height: '100%', background: 'var(--success)' }} />
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.01em' }}>
                  อัตราความสำเร็จ (Resolution Rate)
                </span>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>
                  สัดส่วนเคสที่แก้ไขสำเร็จสมบูรณ์ (เป้าหมาย ≥90%)
                </div>
              </div>
              <div style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: 'var(--success-pale)',
                color: 'var(--success)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                border: '1px solid rgba(5,150,105,0.2)'
              }}>
                <i className="fa-solid fa-circle-check" />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span style={{ fontSize: 38, fontWeight: 800, color: 'var(--success)', fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.03em', lineHeight: 1 }}>
                {resolutionRate}%
              </span>
              <span style={{ fontSize: 12, fontWeight: 600, color: resolutionRate >= 80 ? 'var(--success)' : 'var(--warning)', background: resolutionRate >= 80 ? 'var(--success-pale)' : 'var(--warning-pale)', padding: '2px 8px', borderRadius: 6 }}>
                {summary.resolved} / {summary.total} เคส
              </span>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
              <span>สถานะประสิทธิภาพการปิดงาน</span>
              <strong style={{ color: resolutionRate >= 80 ? 'var(--success)' : 'var(--warning)' }}>
                {resolutionRate >= 80 ? 'ดีเยี่ยมตามเกณฑ์' : 'ต้องเร่งรัดการปิดงาน'}
              </strong>
            </div>
            <div style={{ height: 6, background: 'var(--bg-main)', borderRadius: 999, overflow: 'hidden', border: '1px solid var(--border-light)' }}>
              <div style={{ height: '100%', width: `${resolutionRate}%`, background: 'var(--success)', borderRadius: 999 }} />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Operational Analytics Visualization Grid (Balanced 2x2 Desktop Grid) */}
      <div className="reports-charts-grid">
        
        {/* Chart 1: Interactive Bar Chart (Status Distribution) */}
        <div className="dashboard-card" style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', minHeight: 380, background: 'var(--bg-card)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: 14, marginBottom: 16 }}>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 9, margin: 0 }}>
                <i className="fa-solid fa-chart-simple" style={{ color: 'var(--primary)', fontSize: 15 }} />
                <span>การกระจายตัวตามสถานะคำขอ</span>
              </h3>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                จำแนกจำนวนเคสตามขั้นตอนการทำงานในปัจจุบัน
              </div>
            </div>
            <span style={{ fontSize: 11.5, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', background: 'var(--bg-main)', padding: '3px 8px', borderRadius: 6, border: '1px solid var(--border-light)' }}>
              {statusDataRaw.length} สถานะ
            </span>
          </div>

          <div style={{ flex: 1, minHeight: 260, width: '100%' }}>
            {formattedStatusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={formattedStatusData} margin={{ top: 16, right: 16, left: -16, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-muted)" tickLine={false} axisLine={false} interval={0} style={{ fontSize: '11px', fontWeight: 500 }} />
                  <YAxis stroke="var(--text-muted)" tickLine={false} axisLine={false} style={{ fontSize: '11px' }} />
                  <Tooltip 
                    contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '10px', boxShadow: 'var(--shadow-md)', fontSize: '12px', padding: '10px 14px' }}
                    labelStyle={{ color: 'var(--text-primary)', fontWeight: 700, marginBottom: 4 }}
                    itemStyle={{ color: 'var(--primary)', fontWeight: 600 }}
                    formatter={(val) => [`${val} รายการ`, 'จำนวนคำขอ']}
                  />
                  <Bar dataKey="value" fill="var(--primary)" radius={[6, 6, 0, 0]} maxBarSize={48}>
                    {formattedStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>ไม่มีข้อมูลสถานะ</div>
            )}
          </div>
        </div>

        {/* Chart 2: Interactive Bar Chart (Urgency Distribution) */}
        <div className="dashboard-card" style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', minHeight: 380, background: 'var(--bg-card)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: 14, marginBottom: 16 }}>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 9, margin: 0 }}>
                <i className="fa-solid fa-gauge-high" style={{ color: 'var(--warning)', fontSize: 15 }} />
                <span>ระดับความเร่งด่วนของปัญหา</span>
              </h3>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                สถิติการจัดลำดับความสำคัญของงาน (Priority Matrix)
              </div>
            </div>
            <span style={{ fontSize: 11.5, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', background: 'var(--bg-main)', padding: '3px 8px', borderRadius: 6, border: '1px solid var(--border-light)' }}>
              4 ระดับ
            </span>
          </div>

          <div style={{ flex: 1, minHeight: 260, width: '100%' }}>
            {formattedPriorityData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={formattedPriorityData} margin={{ top: 16, right: 16, left: -16, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-muted)" tickLine={false} axisLine={false} interval={0} style={{ fontSize: '11.5px', fontWeight: 600 }} />
                  <YAxis stroke="var(--text-muted)" tickLine={false} axisLine={false} style={{ fontSize: '11px' }} />
                  <Tooltip 
                    contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '10px', boxShadow: 'var(--shadow-md)', fontSize: '12px', padding: '10px 14px' }}
                    labelStyle={{ color: 'var(--text-primary)', fontWeight: 700, marginBottom: 4 }}
                    itemStyle={{ color: 'var(--primary)', fontWeight: 600 }}
                    formatter={(val) => [`${val} รายการ`, 'จำนวนเคส']}
                  />
                  <Bar dataKey="value" fill="var(--primary)" radius={[6, 6, 0, 0]} maxBarSize={56}>
                    {formattedPriorityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>ไม่มีข้อมูลความเร่งด่วน</div>
            )}
          </div>
        </div>

        {/* Chart 3: Interactive Donut Chart (Category Distribution) */}
        <div className="dashboard-card" style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', minHeight: 380, background: 'var(--bg-card)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: 14, marginBottom: 16 }}>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 9, margin: 0 }}>
                <i className="fa-solid fa-layer-group" style={{ color: 'var(--success)', fontSize: 15 }} />
                <span>สัดส่วนจำแนกตามประเภทของงาน</span>
              </h3>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                สถิติปัญหาที่พบบ่อยตามหมวดหมู่อุปกรณ์และบริการ
              </div>
            </div>
            <span style={{ fontSize: 11.5, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', background: 'var(--bg-main)', padding: '3px 8px', borderRadius: 6, border: '1px solid var(--border-light)' }}>
              {categoryDataRaw.length} หมวดหมู่
            </span>
          </div>

          <div style={{ flex: 1, minHeight: 260, width: '100%' }}>
            {formattedCategoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={formattedCategoryData}
                    cx="38%"
                    cy="50%"
                    innerRadius={68}
                    outerRadius={105}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {formattedCategoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '10px', boxShadow: 'var(--shadow-md)', fontSize: '12px', padding: '10px 14px' }}
                    labelStyle={{ color: 'var(--text-primary)', fontWeight: 700 }}
                    itemStyle={{ color: 'var(--primary)', fontWeight: 600 }}
                    formatter={(value) => [`${value} เคส`, 'จำนวน']}
                  />
                  <Legend 
                    layout="vertical"
                    align="right"
                    verticalAlign="middle"
                    iconType="circle"
                    iconSize={9}
                    formatter={(value, entry) => {
                      const count = entry?.payload?.value || 0;
                      return (
                        <span style={{ 
                          color: 'var(--text-primary)', 
                          fontWeight: 600, 
                          fontSize: '12.5px',
                          display: 'inline-block',
                          verticalAlign: 'middle',
                          marginLeft: '6px'
                        }}>
                          {value}
                          <span style={{ color: 'var(--text-muted)', fontWeight: 500, fontVariantNumeric: 'tabular-nums', fontSize: '11.5px', marginLeft: '6px' }}>
                            ({count})
                          </span>
                        </span>
                      );
                    }}
                    wrapperStyle={{ 
                      paddingLeft: '20px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>ไม่มีข้อมูลหมวดหมู่</div>
            )}
          </div>
        </div>

        {/* Chart 4: Department / Agent Workload Distribution */}
        <div className="dashboard-card" style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', minHeight: 380, background: 'var(--bg-card)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: 14, marginBottom: 16 }}>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 9, margin: 0 }}>
                <i className={`fa-solid fa-${role === 'manager' ? 'user-gear' : 'building-user'}`} style={{ color: 'var(--primary)', fontSize: 15 }} />
                <span>{role === 'manager' ? 'ภาระงานเจ้าหน้าที่ในแผนก' : 'ปริมาณงานแยกตามแผนกผู้รับผิดชอบ'}</span>
              </h3>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                {role === 'manager' ? 'เปรียบเทียบจำนวนเคสที่พนักงานแต่ละคนรับผิดชอบดูแล' : 'จำนวนเคสที่ถูกส่งเข้าแผนกผู้ให้บริการต่างๆ'}
              </div>
            </div>
            <span style={{ fontSize: 11.5, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', background: 'var(--bg-main)', padding: '3px 8px', borderRadius: 6, border: '1px solid var(--border-light)' }}>
              {role === 'manager' ? `${formattedAgentData.length} ท่าน` : `${departmentDataRaw.length} แผนก`}
            </span>
          </div>

          <div style={{ flex: 1, minHeight: 260, overflowY: 'auto', paddingRight: 4 }}>
            {role === 'manager' ? (
              formattedAgentData.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {formattedAgentData.map((agent, index) => {
                    const maxVal = Math.max(...formattedAgentData.map(a => a.value), 1);
                    const pct = Math.round((agent.value / maxVal) * 100);

                    return (
                      <div 
                        key={index} 
                        style={{ 
                          padding: '12px 14px', 
                          borderRadius: 'var(--radius-md)', 
                          background: 'var(--bg-main)', 
                          border: '1px solid var(--border-light)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 8,
                          transition: 'var(--transition)'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{ 
                              width: 32, 
                              height: 32, 
                              borderRadius: '50%', 
                              background: 'var(--primary-pale)', 
                              color: 'var(--primary)', 
                              fontWeight: 700, 
                              fontSize: 13, 
                              display: 'flex', 
                              alignItems: 'center', 
                              justifyContent: 'center',
                              border: '1px solid rgba(37,99,235,0.18)'
                            }}>
                              {agent.name.charAt(0)}
                            </div>
                            <div>
                              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)' }}>{agent.name}</div>
                              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>เจ้าหน้าที่ปฏิบัติงาน</div>
                            </div>
                          </div>
                          <div style={{ fontSize: 14, fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: 'var(--text-primary)' }}>
                            {agent.value} <span style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--text-muted)' }}>เคส</span>
                          </div>
                        </div>

                        <div style={{ height: 6, width: '100%', background: 'var(--border-light)', borderRadius: 999, overflow: 'hidden' }}>
                          <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, #2563eb, #38bdf8)', borderRadius: 999 }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
                  ไม่มีข้อมูลเจ้าหน้าที่ผู้รับงานในแผนก
                </div>
              )
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '4px 0' }}>
                {formattedDepartmentData.length > 0 ? (
                  formattedDepartmentData.map((dept, index) => {
                    const maxVal = Math.max(...formattedDepartmentData.map(d => d.value), 1);
                    const pct = Math.round((dept.value / maxVal) * 100);
                    return (
                      <div key={index} style={{ padding: '4px 0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, fontWeight: 600, marginBottom: 7 }}>
                          <span style={{ color: 'var(--text-primary)' }}>{dept.name}</span>
                          <span style={{ color: 'var(--text-secondary)', fontVariantNumeric: 'tabular-nums', fontWeight: 700 }}>{dept.value} เคส</span>
                        </div>
                        <div style={{ height: 7, background: 'var(--bg-main)', border: '1px solid var(--border-light)', borderRadius: 999, overflow: 'hidden' }}>
                          <div 
                            style={{ 
                              width: `${pct}%`, 
                              height: '100%', 
                              background: 'linear-gradient(90deg, #2563eb, #38bdf8)', 
                              borderRadius: 999,
                            }} 
                          />
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>ไม่มีข้อมูลแผนกเป้าหมาย</div>
                )}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
