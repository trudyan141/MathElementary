'use client';

import React from 'react';
import { AdminQueryProvider, useAdminIdentity } from '@/src/lib/admin-query';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminQueryProvider><AdminShell>{children}</AdminShell></AdminQueryProvider>;
}
function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const adminUser = useAdminIdentity();

  const navItems = [
    { label: '📊 Tổng Quan Dashboard', href: '/dashboard' },
    { label: '🎮 Quản Lý Kho Game', href: '/games' },
    { label: '🌲 Cây Kỹ Năng SGK', href: '/curriculum' },
    { label: '📁 Pipeline Nạp Đề Thi', href: '/documents' },
    { label: '📮 Đề Thi & Hòm Thư', href: '/exams' },
    { label: '👥 Quản Lý Học Viên', href: '/users' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F9FAFB', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Sidebar bên trái */}
      <aside style={{ width: 260, backgroundColor: '#FFFFFF', borderRight: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '24px 20px', borderBottom: '1px solid #F3F4F6' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 28 }}>🌲</span>
            <div>
              <h1 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#5C3D2E' }}>Toán Lớp 1</h1>
              <p style={{ margin: 0, fontSize: 12, color: '#9CA3AF' }}>Cổng Quản Trị Sư Phạm</p>
            </div>
          </div>
        </div>

        <nav style={{ padding: '16px 12px', flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {navItems.map(item => {
            const isActive = pathname === item.href || (item.href !== '/admin/dashboard' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '10px 14px',
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? '#5C3D2E' : '#4B5563',
                  backgroundColor: isActive ? '#FEF3C7' : 'transparent',
                  textDecoration: 'none',
                  transition: 'background-color 0.15s ease'
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User Card ở chân sidebar */}
        <div style={{ padding: 16, borderTop: '1px solid #F3F4F6', backgroundColor: '#FDFBF7' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: '#FF9F1C', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0 }}>
                {adminUser?.name?.charAt(0) || 'A'}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#1F2937', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                  {adminUser?.name || 'Admin'}
                </div>
                <div style={{ fontSize: 11, color: '#9CA3AF' }}>Vai trò: {adminUser?.role || 'admin'}</div>
              </div>
            </div>
            <button
              type="button"
              title="Đăng xuất"
              onClick={async () => {
                await fetch('/api/admin/logout', { method: 'POST' });
                window.location.reload();
              }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: 16,
                padding: '4px 6px',
                borderRadius: 4,
                color: '#9CA3AF'
              }}
            >
              🚪
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header style={{ height: 60, backgroundColor: '#FFFFFF', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px' }}>
          <div style={{ fontSize: 14, color: '#6B7280' }}>
            <span>Phân Hệ Admin CMS</span> / <strong style={{ color: '#111827' }}>Quản Trị Lớp 1</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 12, padding: '4px 10px', borderRadius: 999, backgroundColor: '#ECFDF5', color: '#047857', fontWeight: 600 }}>
              ● CSDL Postgres Sẵn Sàng
            </span>
            <Link
              href="/"
              style={{ fontSize: 13, color: '#4B5563', textDecoration: 'none', padding: '6px 12px', borderRadius: 6, border: '1px solid #D1D5DB' }}
            >
              Về Trang Chủ API
            </Link>
          </div>
        </header>

        <main style={{ flex: 1, padding: 32, overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
