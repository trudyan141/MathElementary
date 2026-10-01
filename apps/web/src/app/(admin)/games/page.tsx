'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface GameItem {
  blueprintId: string;
  regionId: string;
  regionNameVi: string;
  mechanicType: string;
  status: 'published' | 'hidden' | 'draft' | 'deleted';
  sourceType: string;
  nameVi: string;
  cognitiveLevel: number;
  cognitiveLabelVi: string;
  symbol: string;
  topic: string;
  pathOrder?: number;
  isBoss?: boolean;
  updatedAt: string;
}

const REGIONS = [
  { id: '', name: 'Tất cả 6 Vùng Đất' },
  { id: 'number_forest', name: '🌲 Rừng Số Học' },
  { id: 'addition_village', name: '🏡 Làng Phép Cộng' },
  { id: 'subtraction_river', name: '🌊 Dòng Sông Phép Trừ' },
  { id: 'shape_city', name: '🏛️ Thành Phố Hình Khối' },
  { id: 'measurement_mountain', name: '⛰️ Đỉnh Núi Đo Lường' },
  { id: 'time_castle', name: '🏰 Lâu Đài Thời Gian' },
];

export default function GameBankPage() {
  const [games, setGames] = useState<GameItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const fetchGames = () => {
    setLoading(true);
    let url = '/api/admin/games?';
    if (selectedRegion) url += `regionId=${selectedRegion}&`;
    if (selectedStatus) url += `status=${selectedStatus}&`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.games) setGames(data.games);
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch games error:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchGames();
  }, [selectedRegion, selectedStatus]);

  const toggleVisibility = async (blueprintId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'published' ? 'hidden' : 'published';
    setActionMessage(`Đang chuyển trạng thái sang "${newStatus === 'published' ? 'Xuất bản' : 'Tạm ẩn'}"...`);

    try {
      const res = await fetch(`/api/admin/games/${blueprintId}/visibility`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (res.ok) {
        setActionMessage(`Đã cập nhật: ${blueprintId} hiện là [${newStatus.toUpperCase()}]`);
        fetchGames();
      } else {
        setActionMessage(`Lỗi: ${data.error}`);
      }
    } catch (err: any) {
      setActionMessage(`Lỗi cập nhật: ${err.message}`);
    }

    setTimeout(() => setActionMessage(null), 4000);
  };

  const deleteGame = async (blueprintId: string, nameVi: string) => {
    if (!confirm(`Bạn có chắc chắn muốn xóa bài học "${nameVi}"? Thao tác này sẽ xóa mềm và ẩn khỏi Level Path.`)) return;

    try {
      const res = await fetch(`/api/admin/games/${blueprintId}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok) {
        setActionMessage(`Đã xóa bài học: ${nameVi}`);
        fetchGames();
      } else {
        setActionMessage(`Lỗi: ${data.error}`);
      }
    } catch (err: any) {
      setActionMessage(`Lỗi xóa: ${err.message}`);
    }

    setTimeout(() => setActionMessage(null), 4000);
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: '#111827', margin: 0 }}>
            🎮 Quản Lý Kho Game Lớp 1 (Game Bank)
          </h2>
          <p style={{ fontSize: 14, color: '#6B7280', margin: '4px 0 0 0' }}>
            Kho lưu trữ các bài học, cơ chế mini-game và cấu hình đường đi Level Path của 6 vùng đất.
          </p>
        </div>
        <Link
          href="/admin/games/new"
          style={{
            backgroundColor: '#FF9F1C',
            color: '#FFFFFF',
            padding: '10px 18px',
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 600,
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
          }}
        >
          <span>➕</span> Tạo Game Thủ Công
        </Link>
      </div>

      {/* Action Notification Banner */}
      {actionMessage && (
        <div style={{ padding: '12px 16px', borderRadius: 8, backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE', color: '#1E40AF', fontSize: 14, marginBottom: 20 }}>
          ℹ️ {actionMessage}
        </div>
      )}

      {/* Filter Toolbar */}
      <div style={{ backgroundColor: '#FFFFFF', padding: 16, borderRadius: 12, border: '1px solid #E5E7EB', display: 'flex', gap: 16, marginBottom: 20 }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#4B5563', marginBottom: 4 }}>
            Lọc Theo Vùng Đất:
          </label>
          <select
            value={selectedRegion}
            onChange={e => setSelectedRegion(e.target.value)}
            style={{ width: '100%', padding: '8px 12px', borderRadius: 6, border: '1px solid #D1D5DB', fontSize: 14 }}
          >
            {REGIONS.map(r => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>

        <div style={{ width: 220 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#4B5563', marginBottom: 4 }}>
            Trạng Thái Xuất Bản:
          </label>
          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
            style={{ width: '100%', padding: '8px 12px', borderRadius: 6, border: '1px solid #D1D5DB', fontSize: 14 }}
          >
            <option value="">Tất cả trạng thái</option>
            <option value="published">🟢 Đã xuất bản (Published)</option>
            <option value="hidden">🟡 Tạm ẩn (Hidden)</option>
            <option value="draft">⚪ Bản nháp (Draft)</option>
          </select>
        </div>
      </div>

      {/* Games Table */}
      <div style={{ backgroundColor: '#FFFFFF', borderRadius: 12, border: '1px solid #E5E7EB', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 14 }}>
          <thead>
            <tr style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid #E5E7EB', color: '#4B5563', fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>
              <th style={{ padding: '14px 16px', width: 80 }}>Thứ Tự</th>
              <th style={{ padding: '14px 16px' }}>Tên Màn Chơi & Kỹ Năng</th>
              <th style={{ padding: '14px 16px', width: 140 }}>Dạng Game</th>
              <th style={{ padding: '14px 16px', width: 120 }}>Mức Độ</th>
              <th style={{ padding: '14px 16px', width: 130 }}>Trạng Thái</th>
              <th style={{ padding: '14px 16px', width: 200, textAlign: 'center' }}>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} style={{ padding: 40, textAlign: 'center', color: '#9CA3AF' }}>
                  Đang tải dữ liệu từ CSDL Postgres...
                </td>
              </tr>
            ) : games.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: 40, textAlign: 'center', color: '#9CA3AF' }}>
                  Chưa có màn chơi nào trong bộ lọc này. Hãy bấm "Tạo Game Thủ Công" hoặc chạy seed!
                </td>
              </tr>
            ) : (
              games.map(g => (
                <tr key={g.blueprintId} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 600, color: '#374151' }}>
                    {g.pathOrder ? `#${g.pathOrder}` : '—'}
                    {g.isBoss && <span style={{ marginLeft: 4, color: '#DC2626' }}>👑</span>}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 600, color: '#111827' }}>{g.nameVi || g.blueprintId}</div>
                    <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{g.topic}</div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ fontSize: 12, padding: '3px 8px', borderRadius: 4, backgroundColor: '#FEF3C7', color: '#92400E', fontWeight: 500 }}>
                      {g.mechanicType}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: g.cognitiveLevel === 3 ? '#B45309' : g.cognitiveLevel === 2 ? '#047857' : '#2563EB' }}>
                      {g.symbol === 'star' ? '⭐ Mức 3' : g.symbol === 'branch' ? '🪵 Mức 2' : '🍃 Mức 1'}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <button
                      onClick={() => toggleVisibility(g.blueprintId, g.status)}
                      title="Click để chuyển đổi Bật/Tắt Ẩn"
                      style={{
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: 'pointer',
                        border: 'none',
                        backgroundColor: g.status === 'published' ? '#DEF7EC' : '#FEF3C7',
                        color: g.status === 'published' ? '#03543F' : '#92400E',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4
                      }}
                    >
                      <span>{g.status === 'published' ? '🟢 Xuất bản' : '🟡 Tạm ẩn'}</span>
                    </button>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                    <div style={{ display: 'inline-flex', gap: 8 }}>
                      <Link
                        href={`/admin/games/${g.blueprintId}/preview`}
                        style={{
                          padding: '6px 12px',
                          borderRadius: 6,
                          fontSize: 12,
                          fontWeight: 600,
                          backgroundColor: '#EEF2FF',
                          color: '#4338CA',
                          textDecoration: 'none',
                          border: '1px solid #C7D2FE'
                        }}
                      >
                        Chơi Thử Canvas
                      </Link>
                      <button
                        onClick={() => deleteGame(g.blueprintId, g.nameVi)}
                        style={{
                          padding: '6px 10px',
                          borderRadius: 6,
                          fontSize: 12,
                          fontWeight: 500,
                          backgroundColor: '#FEE2E2',
                          color: '#991B1B',
                          border: 'none',
                          cursor: 'pointer'
                        }}
                      >
                        Xóa
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
