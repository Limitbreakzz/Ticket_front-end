import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useApp } from '../context/AppContext';
import { ROLE_INFO, ROLES } from '../data/mockData';
import * as api from '../utils/api';

export default function ProfileView() {
  const { currentUser, role, updateProfile, addToast, logoutUser } = useApp();
  const info = ROLE_INFO[role];
  const fileInputRef = useRef(null);

  // Form states
  const [name, setName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [saving, setSaving] = useState(false);
  const [avatarHovered, setAvatarHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 900);

  // Cropper states
  const [cropSrc, setCropSrc] = useState('');
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [imgDimensions, setImgDimensions] = useState({ width: 0, height: 0, naturalWidth: 0, naturalHeight: 0 });

  const cropperImgRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (currentUser) {
      Promise.resolve().then(() => {
        setName(currentUser.name || '');
        setAvatarUrl(currentUser.avatarUrl || '/profile.jpg');
        setAvatarPreview(currentUser.avatarUrl || '/profile.jpg');
      });
    }
  }, [currentUser]);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      addToast('กรุณาเลือกไฟล์รูปภาพเท่านั้น', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setCropSrc(reader.result);
      setZoom(1);
      setOffset({ x: 0, y: 0 });
      e.target.value = '';
    };
    reader.readAsDataURL(file);
  };

  const handleImageLoaded = (e) => {
    const img = e.target;
    const aspect = img.naturalWidth / img.naturalHeight;
    let renderWidth, renderHeight;
    if (aspect >= 1) {
      renderHeight = 220;
      renderWidth = 220 * aspect;
    } else {
      renderWidth = 220;
      renderHeight = 220 / aspect;
    }
    setImgDimensions({
      width: renderWidth,
      height: renderHeight,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
    });
  };

  const handleStart = (clientX, clientY) => {
    setIsDragging(true);
    setDragStart({ x: clientX - offset.x, y: clientY - offset.y });
  };

  const handleMove = (clientX, clientY) => {
    if (!isDragging) return;
    setOffset({
      x: clientX - dragStart.x,
      y: clientY - dragStart.y,
    });
  };

  const handleEnd = () => {
    setIsDragging(false);
  };

  const handleMouseDown = (e) => handleStart(e.clientX, e.clientY);
  const handleMouseMove = (e) => handleMove(e.clientX, e.clientY);
  const handleMouseUp = () => handleEnd();

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      handleStart(e.touches[0].clientX, e.touches[0].clientY);
    }
  };
  const handleTouchMove = (e) => {
    if (e.touches.length === 1) {
      handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  };
  const handleTouchEnd = () => handleEnd();

  const handleCropSave = () => {
    if (!cropperImgRef.current) return;

    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 256, 256);

    ctx.translate(128, 128);
    const ratio = 256 / 220;
    ctx.scale(ratio * zoom, ratio * zoom);
    ctx.translate(offset.x, offset.y);

    ctx.drawImage(
      cropperImgRef.current,
      -imgDimensions.width / 2,
      -imgDimensions.height / 2,
      imgDimensions.width,
      imgDimensions.height
    );

    canvas.toBlob((blob) => {
      if (!blob) return;
      const croppedFile = new File([blob], 'cropped-avatar.jpg', { type: 'image/jpeg' });
      setAvatarFile(croppedFile);
      setAvatarPreview(URL.createObjectURL(croppedFile));
      setCropSrc('');
    }, 'image/jpeg', 0.95);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      addToast('กรุณาระบุชื่อ-นามสกุล', 'error');
      return;
    }

    setSaving(true);
    try {
      let finalAvatarUrl = avatarUrl;
      if (avatarFile) {
        finalAvatarUrl = await api.uploadFile(avatarFile);
        setAvatarUrl(finalAvatarUrl);
      }

      const payload = {
        name,
        avatarUrl: finalAvatarUrl,
      };

      await updateProfile(payload);
      setAvatarFile(null);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const displayDept =
    currentUser?.department?.name ||
    currentUser?.departmentName ||
    (typeof currentUser?.department === 'string' ? currentUser.department : null) ||
    currentUser?.dept?.name ||
    (typeof currentUser?.dept === 'string' ? currentUser.dept : null) ||
    currentUser?.departmentCode ||
    currentUser?.deptName ||
    (role === ROLES.ADMIN
      ? 'ส่วนกลาง (Administration)'
      : currentUser?.name?.toUpperCase().includes('_IT') || currentUser?.username?.toUpperCase().includes('_IT')
      ? 'ไอที (IT Support)'
      : currentUser?.name?.toUpperCase().includes('_HR') || currentUser?.username?.toUpperCase().includes('_HR')
      ? 'ทรัพยากรบุคคล (HR)'
      : 'ไม่มีแผนก');

  const roleBadgeColor =
    role === ROLES.ADMIN
      ? { bg: 'var(--critical-pale)', color: 'var(--critical)', border: 'rgba(124,58,237,0.3)' }
      : role === ROLES.MANAGER
      ? { bg: 'var(--success-pale)', color: '#059669', border: 'rgba(16,185,129,0.3)' }
      : { bg: 'var(--primary-pale)', color: 'var(--primary)', border: 'rgba(37,99,235,0.3)' };

  const permissionsList = [
    {
      title: 'การสร้างและติดตาม Ticket แจ้งซ่อม / บริการ',
      desc: 'สร้างรายการแจ้งปัญหา แนบไฟล์ประกอบ และสนทนาโต้ตอบใน Ticket ของตนเองหรือแผนก',
      granted: true,
    },
    {
      title: 'การจัดการคิวงานภายในแผนก (Department Queue)',
      desc: 'รับเรื่อง ดำเนินการ อัปเดตสถานะ และบันทึกวิธีแก้ไขปัญหาสำหรับงานที่ส่งมายังแผนกของตน',
      granted: true,
    },
    {
      title: 'การอนุมัติคำขอและตรวจสอบ SLA เชิงลึก (Manager & Admin)',
      desc: 'อนุมัติหรือปฏิเสธคำขอที่ต้องผ่านหัวหน้างาน พร้อมเข้าถึงแผงควบคุม SLA และรายงานวิเคราะห์ข้อมูล',
      granted: role === ROLES.MANAGER || role === ROLES.ADMIN,
    },
    {
      title: 'การตั้งค่าระบบและการเชื่อมต่อ Discord Webhook (System Admin)',
      desc: 'ดูแลภาพรวมทุกแผนกในองค์กร และจัดการการแจ้งเตือนอัตโนมัติผ่าน Discord Webhook',
      granted: role === ROLES.ADMIN,
    },
  ];

  return (
    <div className="view-container">
      {/* Unified Page Header */}
      <div className="page-header-bar">
        <div className="page-header-main">
          <div className="page-title-row">
            <h1 className="page-heading">ข้อมูลบัญชีผู้ใช้งานและสิทธิ์การเข้าถึง</h1>
            <span
              className="page-count-badge"
              style={{
                background: roleBadgeColor.bg,
                color: roleBadgeColor.color,
                borderColor: roleBadgeColor.border,
              }}
            >
              {info?.label || 'พนักงานทั่วไป'}
            </span>
          </div>
          <p className="page-subheading">
            จัดการรูปโปรไฟล์ ตรวจสอบข้อมูลสังกัดแผนก และขอบเขตสิทธิ์การใช้งานในระบบ Ticket Hub
          </p>
        </div>
        <div className="page-header-actions">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={handleAvatarClick}
          >
            <i className="fa-solid fa-camera"></i>
            <span>เปลี่ยนรูปโปรไฟล์</span>
          </button>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={async () => { await logoutUser(); }}
            style={{ color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.28)' }}
          >
            <i className="fa-solid fa-right-from-bracket"></i>
            <span>ออกจากระบบ</span>
          </button>
        </div>
      </div>

      {/* Balanced 2-Column Enterprise Account Grid */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '360px 1fr',
          gap: 20,
          alignItems: 'start',
        }}
      >
        {/* Left Column: Profile Identity Card */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
            boxShadow: 'var(--shadow-sm)',
            textAlign: 'center',
          }}
        >
          {/* Avatar container with click & hover effect */}
          <div
            onClick={handleAvatarClick}
            onMouseEnter={() => setAvatarHovered(true)}
            onMouseLeave={() => setAvatarHovered(false)}
            style={{
              width: 108,
              height: 108,
              borderRadius: '50%',
              overflow: 'hidden',
              position: 'relative',
              border: '3px solid var(--border)',
              background: 'var(--bg-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              cursor: 'pointer',
              transition: 'all 0.22s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: avatarHovered ? 'scale(1.03)' : 'scale(1)',
              boxShadow: avatarHovered ? 'var(--shadow-md)' : 'var(--shadow-xs)',
            }}
            title="คลิกเพื่อเปลี่ยนรูปภาพ"
          >
            <img
              src={avatarPreview || '/profile.jpg'}
              alt="Avatar"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => { e.currentTarget.src = '/profile.jpg'; }}
            />

            {/* Hover Overlay Camera Icon */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(15, 23, 42, 0.58)',
                backdropFilter: 'blur(2px)',
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: avatarHovered ? 1 : 0,
                transition: 'opacity 0.2s ease',
                gap: 5,
              }}
            >
              <i className="fa-solid fa-camera" style={{ fontSize: 18 }}></i>
              <span style={{ fontSize: 10.5, fontWeight: 700 }}>เปลี่ยนรูปภาพ</span>
            </div>
          </div>

          {/* Hidden File Input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            style={{ display: 'none' }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: '100%' }}>
            <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              {currentUser?.name || 'กำลังโหลด...'}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
              <span
                style={{
                  background: roleBadgeColor.bg,
                  color: roleBadgeColor.color,
                  border: `1px solid ${roleBadgeColor.border}`,
                  borderRadius: 6,
                  padding: '3px 10px',
                  fontSize: 11.5,
                  fontWeight: 700,
                }}
              >
                {info?.label || 'พนักงานทั่วไป'}
              </span>
              <span
                style={{
                  background: 'var(--bg-subtle)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: 6,
                  padding: '3px 10px',
                  fontSize: 11.5,
                  fontWeight: 700,
                }}
              >
                แผนก: {displayDept}
              </span>
            </div>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
              <i className="fa-regular fa-envelope"></i>
              <span>{currentUser?.email || '-'}</span>
            </span>
          </div>

          {/* Quick Account Status Box */}
          <div
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 12.5,
            }}
          >
            <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>สถานะบัญชี</span>
            <span style={{ color: 'var(--success)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--success)' }} />
              ยืนยันตัวตนแล้ว (SSO)
            </span>
          </div>

          {avatarFile && (
            <button
              type="submit"
              disabled={saving}
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', height: 40 }}
            >
              <i className={saving ? 'fa-solid fa-circle-notch fa-spin' : 'fa-solid fa-floppy-disk'}></i>
              <span>{saving ? 'กำลังบันทึกรูปภาพ...' : 'บันทึกรูปโปรไฟล์ใหม่'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleAvatarClick}
            className="btn btn-outline"
            style={{ width: '100%', justifyContent: 'center', height: 38 }}
          >
            <i className="fa-regular fa-image"></i>
            <span>อัปโหลดรูปภาพใหม่</span>
          </button>
        </div>

        {/* Right Column: Account Details & Role Permissions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Card 1: Organization Account Information */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--primary-pale)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>
                  <i className="fa-regular fa-id-badge"></i>
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: 'var(--text-primary)' }}>ข้อมูลบัญชีผู้ใช้งานองค์กร</h3>
                  <p style={{ margin: 0, fontSize: 12, color: 'var(--text-secondary)' }}>ข้อมูลซิงค์จากระบบทะเบียนบุคลากรกลาง (ไม่สามารถแก้ไขด้วยตนเอง)</p>
                </div>
              </div>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <i className="fa-solid fa-lock" style={{ fontSize: 11 }}></i> แก้ไขไม่ได้
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 16 }}>
              {/* Full Name */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)' }}>ชื่อ-นามสกุล</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <input
                    type="text"
                    value={name}
                    disabled
                    style={{
                      width: '100%',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-md)',
                      padding: '10px 36px 10px 14px',
                      color: 'var(--text-primary)',
                      fontSize: 13.5,
                      fontWeight: 600,
                      cursor: 'not-allowed',
                      outline: 'none',
                    }}
                  />
                  <i className="fa-solid fa-lock" style={{ position: 'absolute', right: 12, color: 'var(--text-muted)', fontSize: 12 }}></i>
                </div>
              </div>

              {/* Email */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)' }}>อีเมล</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <input
                    type="text"
                    value={currentUser?.email || '-'}
                    disabled
                    style={{
                      width: '100%',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-md)',
                      padding: '10px 36px 10px 14px',
                      color: 'var(--text-primary)',
                      fontSize: 13.5,
                      fontWeight: 600,
                      cursor: 'not-allowed',
                      outline: 'none',
                    }}
                  />
                  <i className="fa-solid fa-lock" style={{ position: 'absolute', right: 12, color: 'var(--text-muted)', fontSize: 12 }}></i>
                </div>
              </div>

              {/* Department */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)' }}>แผนก / สังกัด</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <input
                    type="text"
                    value={displayDept}
                    disabled
                    style={{
                      width: '100%',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-md)',
                      padding: '10px 36px 10px 14px',
                      color: 'var(--text-primary)',
                      fontSize: 13.5,
                      fontWeight: 600,
                      cursor: 'not-allowed',
                      outline: 'none',
                    }}
                  />
                  <i className="fa-solid fa-lock" style={{ position: 'absolute', right: 12, color: 'var(--text-muted)', fontSize: 12 }}></i>
                </div>
              </div>

              {/* System Role */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)' }}>บทบาทหน้าที่</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <input
                    type="text"
                    value={`${info?.label || 'พนักงานทั่วไป'} (${role?.toUpperCase() || 'EMPLOYEE'})`}
                    disabled
                    style={{
                      width: '100%',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-md)',
                      padding: '10px 36px 10px 14px',
                      color: 'var(--text-primary)',
                      fontSize: 13.5,
                      fontWeight: 600,
                      cursor: 'not-allowed',
                      outline: 'none',
                    }}
                  />
                  <i className="fa-solid fa-shield-halved" style={{ position: 'absolute', right: 12, color: 'var(--primary)', fontSize: 12 }}></i>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Role Permissions & Access Scope */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid var(--border-light)', paddingBottom: 14 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--success-pale)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>
                <i className="fa-solid fa-user-shield"></i>
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: 'var(--text-primary)' }}>ขอบเขตสิทธิ์การใช้งานในระบบ</h3>
                <p style={{ margin: 0, fontSize: 12, color: 'var(--text-secondary)' }}>สิทธิ์การเข้าถึงฟีเจอร์ตามบทบาท {info?.label || 'พนักงานทั่วไป'}</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 12 }}>
              {permissionsList.map((perm) => (
                <div
                  key={perm.title}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    background: perm.granted ? 'var(--bg-subtle)' : 'transparent',
                    border: '1px solid var(--border-light)',
                    opacity: perm.granted ? 1 : 0.58,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                  }}
                >
                  <i
                    className={perm.granted ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-minus'}
                    style={{
                      color: perm.granted ? 'var(--success)' : 'var(--text-muted)',
                      fontSize: 15,
                      marginTop: 2,
                      flexShrink: 0,
                    }}
                  ></i>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 3 }}>
                      {perm.title}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      {perm.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </form>

      {/* Image Cropping Modal (Drag & Zoom) */}
      {cropSrc && createPortal(
        <div
          className="modal-overlay"
          style={{
            zIndex: 11000,
            fontFamily: 'inherit',
          }}
        >
          <div
            style={{
              background: 'var(--bg-card, #ffffff)',
              border: '1px solid var(--border-light, #e2e8f0)',
              borderRadius: 'var(--radius-xl)',
              padding: '24px',
              width: '100%',
              maxWidth: '360px',
              boxShadow: 'var(--shadow-lg)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '20px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'var(--text-primary, #0f172a)', textAlign: 'center' }}>
              ปรับตำแหน่งรูปโปรไฟล์
            </h3>

            {/* Viewport container */}
            <div
              style={{
                position: 'relative',
                width: '280px',
                height: '280px',
                overflow: 'hidden',
                borderRadius: '16px',
                border: '1px solid var(--border-light, #e2e8f0)',
                cursor: 'move',
                userSelect: 'none',
                background: '#0f172a',
                touchAction: 'none',
              }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {imgDimensions.width > 0 && (
                <img
                  ref={cropperImgRef}
                  src={cropSrc}
                  alt="Crop Preview"
                  style={{
                    position: 'absolute',
                    width: imgDimensions.width,
                    height: imgDimensions.height,
                    left: 140 - imgDimensions.width / 2 + offset.x,
                    top: 140 - imgDimensions.height / 2 + offset.y,
                    transform: `scale(${zoom})`,
                    transformOrigin: 'center center',
                    pointerEvents: 'none',
                    userSelect: 'none',
                  }}
                />
              )}
              {/* Semi-transparent mask with circular hole */}
              <div
                style={{
                  position: 'absolute',
                  width: '220px',
                  height: '220px',
                  top: '30px',
                  left: '30px',
                  borderRadius: '50%',
                  border: '3px solid var(--primary, #3b82f6)',
                  boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.65)',
                  pointerEvents: 'none',
                  zIndex: 2,
                }}
              />

              {/* Invisible loader to calculate sizes */}
              <img
                src={cropSrc}
                alt="Invisible Loader"
                style={{ display: 'none' }}
                onLoad={handleImageLoaded}
              />
            </div>

            <p style={{ fontSize: '12px', color: 'var(--text-secondary, #64748b)', margin: 0, textAlign: 'center', lineHeight: 1.4 }}>
              คลิกค้างแล้วลากรูปภาพเพื่อปรับตำแหน่ง <br />
              ส่วนที่อยู่นอกวงกลมสีฟ้าจะถูกตัดออก
            </p>

            {/* Zoom Slider Control */}
            <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <i className="fa-solid fa-magnifying-glass-minus" style={{ color: 'var(--text-secondary, #64748b)', fontSize: '14px' }}></i>
              <input
                type="range"
                min="1"
                max="3"
                step="0.05"
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                style={{
                  flex: 1,
                  height: '6px',
                  borderRadius: '3px',
                  outline: 'none',
                  cursor: 'pointer',
                  accentColor: 'var(--primary, #3b82f6)',
                }}
              />
              <i className="fa-solid fa-magnifying-glass-plus" style={{ color: 'var(--text-secondary, #64748b)', fontSize: '14px' }}></i>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', width: '100%', gap: '12px' }}>
              <button
                type="button"
                onClick={() => setCropSrc('')}
                className="btn btn-outline"
                style={{ flex: 1, justifyContent: 'center' }}
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleCropSave}
                className="btn btn-primary"
                style={{ flex: 1, justifyContent: 'center' }}
              >
                ยืนยันการตัดรูป
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
