'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface ChildProfileData {
  childId: string;
  name: string;
  avatarId: string;
  acorns: number;
  stars: number;
  completedLevelsCount: number;
  totalAttempts: number;
  lastPlayedAt: string | null;
  updatedAt: string;
}

interface FamilyAccount {
  parentId: string;
  profiles: ChildProfileData[];
}

const AVATAR_MAP: Record<string, { name: string; icon: string }> = {
  hero_boy_yellow: { name: 'Bé Bo', icon: '👦' },
  hero_girl_orange: { name: 'Bé Miu', icon: '👧' },
  hero_boy_green: { name: 'Bé Dino', icon: '🧒' },
};

export default function LearnersPage() {
  const [families, setFamilies] = useState<FamilyAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchLearners();
  }, []);

  async function fetchLearners() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/users');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setFamilies(data.families || []);
    } catch (err: unknown) {
      console.error(err);
      setError('Không thể nạp dữ liệu danh sách học viên.');
    } finally {
      setLoading(false);
    }
  }

  const filteredFamilies = families.filter((f) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    const matchParent = f.parentId.toLowerCase().includes(term);
    const matchChild = f.profiles.some((p) => p.name.toLowerCase().includes(term) || p.childId.toLowerCase().includes(term));
    return matchParent || matchChild;
  });

  const totalChildren = families.reduce((acc, f) => acc + f.profiles.length, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-amber-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-amber-950 flex items-center gap-2">
            <span>🎓</span> Quản Lý Học Viên & Hồ Sơ Trẻ Em (Screen 18)
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Tra cứu an toàn (Read-only) các tài khoản gia đình, tiến độ học tập và tối đa 3 nhân vật Chibi của bé
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/exams"
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium text-sm rounded-lg shadow transition flex items-center gap-2"
          >
            <span>📮</span> Phát Đề Thi Vào Hòm Thư
          </Link>
        </div>
      </div>

      {/* Overview Cards & Search */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-stone-200 rounded-xl p-4 shadow-sm">
          <div className="text-xs text-stone-500 font-medium">Tài Khoản Phụ Huynh</div>
          <div className="text-2xl font-bold text-stone-900 mt-1">{families.length}</div>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-4 shadow-sm">
          <div className="text-xs text-stone-500 font-medium">Tổng Số Nhân Vật Bé</div>
          <div className="text-2xl font-bold text-amber-800 mt-1">{totalChildren}</div>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-4 shadow-sm flex items-center">
          <input
            type="text"
            placeholder="🔍 Tìm theo ID hoặc tên bé..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center text-stone-500 flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <p>Đang tải danh sách tài khoản gia đình...</p>
        </div>
      ) : error ? (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      ) : filteredFamilies.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-stone-300 space-y-2">
          <div className="text-4xl">👶</div>
          <h3 className="text-base font-bold text-stone-700">Chưa có dữ liệu học viên</h3>
          <p className="text-xs text-stone-500">
            Dữ liệu sẽ hiển thị khi phụ huynh đăng nhập và tạo nhân vật bé trong game.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredFamilies.map((fam) => (
            <div key={fam.parentId} className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🏡</span>
                  <div>
                    <span className="text-xs text-stone-500">Tài khoản Phụ huynh:</span>
                    <div className="text-sm font-bold text-stone-900 font-mono">{fam.parentId}</div>
                  </div>
                </div>
                <div className="text-xs text-stone-500 font-medium">
                  {fam.profiles.length} nhân vật bé (tối đa 3)
                </div>
              </div>

              {/* Danh sách các nhân vật Chibi của bé */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {fam.profiles.map((child) => {
                  const avatarInfo = AVATAR_MAP[child.avatarId] || { name: 'Chibi', icon: '✨' };
                  return (
                    <div
                      key={child.childId}
                      className="bg-amber-50/40 border border-amber-200/80 rounded-xl p-3.5 space-y-2.5 hover:shadow-md transition"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-xl shadow-inner">
                          {avatarInfo.icon}
                        </div>
                        <div>
                          <div className="font-bold text-stone-900 text-sm">{child.name}</div>
                          <div className="text-[11px] text-stone-500 flex items-center gap-1 font-mono">
                            <span>ID: {child.childId}</span>
                            <span>•</span>
                            <span className="text-amber-800">{avatarInfo.name}</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5 text-center bg-white rounded-lg p-2 border border-amber-100 text-xs">
                        <div>
                          <div className="text-[10px] text-stone-500">🌰 Hạt Dẻ</div>
                          <div className="font-bold text-amber-900">{child.acorns}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-stone-500">⭐ Ngôi Sao</div>
                          <div className="font-bold text-amber-600">{child.stars}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-stone-500">🏆 Màn Đã Qua</div>
                          <div className="font-bold text-emerald-700">{child.completedLevelsCount}</div>
                        </div>
                      </div>

                      <div className="text-[11px] text-stone-500 flex items-center justify-between pt-1">
                        <span>Lượt chơi: <b>{child.totalAttempts}</b></span>
                        <span>
                          {child.lastPlayedAt
                            ? `Gần nhất: ${new Date(child.lastPlayedAt).toLocaleDateString('vi-VN')}`
                            : 'Chưa chơi'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
