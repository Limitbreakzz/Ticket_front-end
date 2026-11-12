import { useState, useEffect } from 'react';

export default function HelpModal({ onClose }) {
  const [activeTab, setActiveTab] = useState('roles');
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const tabs = [
    { id: 'roles', label: 'บทบาทผู้ใช้งาน', icon: 'fa-user-gear' },
    { id: 'lifecycle', label: 'สถานะการทำงาน', icon: 'fa-list-ol' },
    { id: 'guide', label: 'วิธีใช้งานเบื้องต้น', icon: 'fa-book-open' }
  ];

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 1000, padding: isMobile ? 0 : 16, alignItems: isMobile ? 'flex-end' : 'center' }}>
      <div 
        className="modal help-modal-fixed-container" 
        onClick={e => e.stopPropagation()} 
        style={{ 
          maxWidth: '640px', 
          width: '100%', 
          maxHeight: isMobile ? '85dvh' : '600px',
          height: isMobile ? '85dvh' : '600px', 
          minHeight: isMobile ? '85dvh' : '600px',
          display: 'flex', 
          flexDirection: 'column',
          borderRadius: isMobile ? '20px 20px 0 0' : 'var(--radius-xl)',
          overflow: 'hidden',
          animation: isMobile 
            ? 'iosSlideUp 0.35s cubic-bezier(0.32, 0.72, 0, 1) forwards' 
            : 'iosScaleIn 0.28s cubic-bezier(0.32, 0.72, 0, 1) forwards'
        }}
      >
        {/* Header */}
        <div className="modal-header" style={{ padding: isMobile ? '14px 16px' : '20px 24px' }}>
          <div className="modal-title-wrap">
            <div className="modal-icon-title">
              <div className="modal-header-icon" style={{ width: isMobile ? 28 : 34, height: isMobile ? 28 : 34, fontSize: isMobile ? 14 : 16 }}>
                <i className="fa-solid fa-circle-question" style={{ color: 'var(--primary)' }}></i>
              </div>
              <span className="modal-title" style={{ fontSize: isMobile ? 15 : 17, fontWeight: 600 }}>คู่มือการใช้งานระบบ</span>
            </div>
            <span className="modal-subtitle" style={{ fontSize: isMobile ? 11.5 : 13, marginTop: 2 }}>คำแนะนำการแจ้งปัญหา ติดตามสถานะ และประสานงานระหว่างแผนก</span>
          </div>
          <button className="modal-close" onClick={onClose} id="close-help-modal">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Tab Buttons */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-light)',
          background: 'var(--bg-card)',
          padding: isMobile ? '0 6px' : '0 24px',
          gap: isMobile ? 2 : 16,
          width: '100%',
          boxSizing: 'border-box'
        }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              id={`help-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: isMobile ? 5 : 8,
                padding: isMobile ? '12px 4px' : '14px 12px',
                border: 'none',
                borderBottom: activeTab === tab.id ? '2.5px solid var(--primary)' : '2.5px solid transparent',
                background: 'transparent',
                color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-secondary)',
                fontSize: isMobile ? 12 : 13.5,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'color 0.15s ease, border-color 0.15s ease',
                fontFamily: 'inherit',
                whiteSpace: 'nowrap',
                flex: isMobile ? '1 1 0px' : 'initial',
                minWidth: 0,
                textAlign: 'center'
              }}
            >
              <i className={`fa-solid ${tab.icon}`} style={{ fontSize: isMobile ? 12 : 14, flexShrink: 0 }}></i>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Body content */}
        <div className="modal-body" style={{ background: 'var(--bg-main)', padding: isMobile ? '14px 14px' : '24px 28px', flex: 1, minHeight: 0, overflowY: 'auto' }}>
          <style>{`
            @keyframes iosTabSwitch {
              0% {
                opacity: 0;
                transform: translateY(14px) scale(0.982);
              }
              60% {
                opacity: 0.85;
                transform: translateY(-1px) scale(1.002);
              }
              100% {
                opacity: 1;
                transform: translateY(0) scale(1);
              }
            }
            .help-tab-animated {
              animation: iosTabSwitch 0.32s cubic-bezier(0.32, 0.72, 0, 1) both;
              will-change: transform, opacity;
            }
          `}</style>

          {activeTab === 'roles' && (
            <div key="tab-roles" className="help-tab-animated" style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 12 : 16 }}>
              {/* Introduction */}
              <div style={{ fontSize: isMobile ? 12.5 : 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                ระบบแบ่งสิทธิ์การใช้งานออกเป็น 3 บทบาทหลัก เพื่อให้การแจ้งปัญหาและการช่วยเหลือเป็นไปอย่างรวดเร็วและเป็นระเบียบ:
              </div>

              {/* Roles list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 10 : 12 }}>
                {/* User */}
                <div style={{
                  background: 'var(--bg-card)',
                  border: '1.5px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)',
                  padding: isMobile ? '12px' : '16px',
                  display: 'flex',
                  gap: isMobile ? 10 : 14,
                  alignItems: 'flex-start'
                }}>
                  <div style={{
                    width: isMobile ? 32 : 38, height: isMobile ? 32 : 38, borderRadius: 'var(--radius-md)',
                    background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: isMobile ? 14 : 16, flexShrink: 0
                  }}>
                    <i className="fa-solid fa-user"></i>
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: isMobile ? 13 : 14, color: 'var(--text-primary)', marginBottom: 2 }}>
                      พนักงานทั่วไป
                    </div>
                    <div style={{ fontSize: isMobile ? 12 : 13, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      แจ้งปัญหาหรือขอรับบริการจากแผนกอื่น ติดตามความคืบหน้าของรายการที่แจ้ง พูดคุยส่งรูปภาพกับเจ้าหน้าที่ และสามารถยกเลิกรายการได้หากยังไม่มีเจ้าหน้าที่รับงาน
                    </div>
                  </div>
                </div>

                {/* Manager */}
                <div style={{
                  background: 'var(--bg-card)',
                  border: '1.5px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)',
                  padding: isMobile ? '12px' : '16px',
                  display: 'flex',
                  gap: isMobile ? 10 : 14,
                  alignItems: 'flex-start'
                }}>
                  <div style={{
                    width: isMobile ? 32 : 38, height: isMobile ? 32 : 38, borderRadius: 'var(--radius-md)',
                    background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: isMobile ? 14 : 16, flexShrink: 0
                  }}>
                    <i className="fa-solid fa-user-tie"></i>
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: isMobile ? 13 : 14, color: 'var(--text-primary)', marginBottom: 2 }}>
                      หัวหน้างาน / ผู้จัดการแผนก
                    </div>
                    <div style={{ fontSize: isMobile ? 12 : 13, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      ดูแลรายการแจ้งปัญหาทั้งหมดในแผนก พิจารณาอนุมัติหรือไม่อนุมัติคำขอของทีมงาน ติดตามเวลาทำงานตามกำหนด และดูสรุปผลงานประจำแผนก
                    </div>
                  </div>
                </div>

                {/* Admin */}
                <div style={{
                  background: 'var(--bg-card)',
                  border: '1.5px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)',
                  padding: isMobile ? '12px' : '16px',
                  display: 'flex',
                  gap: isMobile ? 10 : 14,
                  alignItems: 'flex-start'
                }}>
                  <div style={{
                    width: isMobile ? 32 : 38, height: isMobile ? 32 : 38, borderRadius: 'var(--radius-md)',
                    background: 'rgba(124, 58, 237, 0.1)', color: 'rgb(124, 58, 237)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: isMobile ? 14 : 16, flexShrink: 0
                  }}>
                    <i className="fa-solid fa-user-shield"></i>
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: isMobile ? 13 : 14, color: 'var(--text-primary)', marginBottom: 2 }}>
                      ผู้ดูแลระบบ
                    </div>
                    <div style={{ fontSize: isMobile ? 12 : 13, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      ดูแลรายการแจ้งปัญหาทั้งหมดของทุกแผนก ตั้งค่าการแจ้งเตือนผ่าน Discord และดูสรุปผลงานและสถิติภาพรวมทั้งองค์กร
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'lifecycle' && (
            <div key="tab-lifecycle" className="help-tab-animated" style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 12 : 16 }}>
              {/* Introduction */}
              <div style={{ fontSize: isMobile ? 12.5 : 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                เมื่อแจ้งปัญหาแล้ว รายการจะเปลี่ยนสถานะตามลำดับขั้นตอนดังนี้:
              </div>

              {/* Status List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 6 : 8 }}>
                {[
                  { label: 'รอดำเนินการ', desc: 'ส่งเรื่องแจ้งปัญหาเรียบร้อยแล้ว อยู่ระหว่างรอเจ้าหน้าที่ของแผนกที่เกี่ยวข้องเข้ามารับงาน', color: 'rgb(59, 130, 246)', icon: 'fa-clock' },
                  { label: 'กำลังดำเนินการ', desc: 'เจ้าหน้าที่รับผิดชอบงานแล้ว และกำลังตรวจสอบหรือแก้ไขปัญหาให้คุณ', color: 'rgb(245, 158, 11)', icon: 'fa-screwdriver-wrench' },
                  { label: 'รออนุมัติ', desc: 'คำขอที่ต้องให้หัวหน้างานพิจารณาอนุมัติก่อน เช่น การขอสิทธิ์ใช้งานหรือเบิกอุปกรณ์', color: 'rgb(124, 58, 237)', icon: 'fa-hourglass-half' },
                  { label: 'อนุมัติแล้ว', desc: 'หัวหน้างานอนุมัติคำขอเรียบร้อยแล้ว เจ้าหน้าที่พร้อมดำเนินการให้ทันที', color: 'rgb(16, 185, 129)', icon: 'fa-thumbs-up' },
                  { label: 'แก้ไขแล้ว', desc: 'เจ้าหน้าที่แก้ไขปัญหาหรือดำเนินการให้เรียบร้อยแล้ว', color: 'rgb(16, 185, 129)', icon: 'fa-circle-check' },
                  { label: 'ยกเลิกแล้ว', desc: 'รายการถูกยกเลิกโดยผู้แจ้ง (ทำได้เมื่อยังไม่มีผู้รับงาน) หรือยกเลิกเนื่องจากข้อมูลไม่ถูกต้อง', color: 'rgb(239, 68, 68)', icon: 'fa-ban' }
                ].map((s, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: isMobile ? 10 : 12,
                    padding: isMobile ? '10px 12px' : '12px 16px',
                    background: 'var(--bg-card)',
                    border: '1.5px solid var(--border-light)',
                    borderRadius: 'var(--radius-md)'
                  }}>
                    <div style={{
                      width: isMobile ? 24 : 28, height: isMobile ? 24 : 28, borderRadius: '50%',
                      background: `${s.color}18`, color: s.color,
                      fontSize: isMobile ? 11 : 12, flexShrink: 0, fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <i className={`fa-solid ${s.icon}`}></i>
                    </div>
                    <div>
                      <span style={{ fontWeight: 800, fontSize: isMobile ? 12.5 : 13.5, color: 'var(--text-primary)', display: 'block', marginBottom: 2 }}>
                        {s.label}
                      </span>
                      <span style={{ fontSize: isMobile ? 11.5 : 12.5, color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                        {s.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'guide' && (
            <div key="tab-guide" className="help-tab-animated" style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 12 : 16 }}>
              {/* Step By Step Guide */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 10 : 14 }}>
                {/* Step 1 */}
                <div style={{ display: 'flex', gap: isMobile ? 10 : 12, alignItems: 'flex-start' }}>
                  <div style={{ fontSize: isMobile ? 16 : 18, fontWeight: 800, color: 'var(--primary)', width: 22, textAlign: 'center' }}>01</div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: isMobile ? 13 : 13.5, color: 'var(--text-primary)', marginBottom: 2 }}>แจ้งปัญหาหรือขอรับบริการ</div>
                    <div style={{ fontSize: isMobile ? 12 : 12.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      กดปุ่ม "แจ้งปัญหา" แล้วระบุหัวข้อเรื่อง เลือกแผนกที่ต้องการให้ช่วยเหลือ เลือกหมวดหมู่และระดับความเร่งด่วน พร้อมแนบรูปภาพประกอบเพื่อให้เจ้าหน้าที่เข้าใจปัญหาได้เร็วขึ้น
                    </div>
                  </div>
                </div>

                <div style={{ height: 1, background: 'var(--border-light)' }} />

                {/* Step 2 */}
                <div style={{ display: 'flex', gap: isMobile ? 10 : 12, alignItems: 'flex-start' }}>
                  <div style={{ fontSize: isMobile ? 16 : 18, fontWeight: 800, color: 'var(--primary)', width: 22, textAlign: 'center' }}>02</div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: isMobile ? 13 : 13.5, color: 'var(--text-primary)', marginBottom: 2 }}>ติดตามความคืบหน้าและพูดคุยกับเจ้าหน้าที่</div>
                    <div style={{ fontSize: isMobile ? 12 : 12.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      คลิกที่รายการแจ้งปัญหาเพื่อดูความคืบหน้า คุณสามารถพิมพ์ข้อความพูดคุยหรือส่งรูปภาพเพิ่มเติมในแท็บ "แชทสนทนา" และดูบันทึกการทำงานย้อนหลังได้ในแท็บ "ประวัติการดำเนินการ"
                    </div>
                  </div>
                </div>

                <div style={{ height: 1, background: 'var(--border-light)' }} />

                {/* Step 3 */}
                <div style={{ display: 'flex', gap: isMobile ? 10 : 12, alignItems: 'flex-start' }}>
                  <div style={{ fontSize: isMobile ? 16 : 18, fontWeight: 800, color: 'var(--primary)', width: 22, textAlign: 'center' }}>03</div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: isMobile ? 13 : 13.5, color: 'var(--text-primary)', marginBottom: 2 }}>การยกเลิกรายการและการปิดงาน</div>
                    <div style={{ fontSize: isMobile ? 12 : 12.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      หากต้องการยกเลิกรายการที่แจ้ง สามารถกดยกเลิกได้เมื่อยังไม่มีเจ้าหน้าที่กดรับงานเท่านั้น และเมื่อเจ้าหน้าที่ดำเนินการเรียบร้อยแล้ว สถานะจะเปลี่ยนเป็น "แก้ไขแล้ว"
                    </div>
                  </div>
                </div>
              </div>

              {/* Note callout */}
              <div style={{
                background: 'var(--primary-bg)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-md)',
                padding: isMobile ? '10px 12px' : '12px 16px',
                marginTop: 4,
                display: 'flex',
                gap: 10,
                alignItems: 'center'
              }}>
                <i className="fa-solid fa-circle-info" style={{ color: 'var(--primary)', fontSize: 14, flexShrink: 0 }}></i>
                <div style={{ fontSize: isMobile ? 11.5 : 12, color: 'var(--primary)', fontWeight: 600, lineHeight: 1.4 }}>
                  หากมีข้อสงสัยหรือพบปัญหาในการใช้งาน กรุณาติดต่อแผนกไอที โทร. 1234
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
