'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Region {
  region_id: string;
  name_vi: string;
  total_core_levels: number;
  is_active: boolean;
  order_index: number;
}

interface CurriculumNode {
  node_id: string;
  region_id: string;
  grade_level: number;
  topic_number: number;
  topic_name_vi: string;
  target_skill_id: string;
  skill_name_vi: string;
  is_verified: boolean;
}

interface GameStat {
  region_id: string;
  target_skill_id: string;
  total_games: string;
  published_games: string;
}

export default function CurriculumPage() {
  const [regions, setRegions] = useState<Region[]>([]);
  const [nodes, setNodes] = useState<CurriculumNode[]>([]);
  const [gameStats, setGameStats] = useState<GameStat[]>([]);
  const [selectedRegionId, setSelectedRegionId] = useState<string>('number_forest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [formNodeId, setFormNodeId] = useState('');
  const [formTopicNumber, setFormTopicNumber] = useState(1);
  const [formTopicNameVi, setFormTopicNameVi] = useState('');
  const [formTargetSkillId, setFormTargetSkillId] = useState('');
  const [formSkillNameVi, setFormSkillNameVi] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchCurriculum();
  }, []);

  async function fetchCurriculum() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/curriculum');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setRegions(data.regions || []);
      setNodes(data.curriculumNodes || []);
      setGameStats(data.gameStats || []);
      if (data.regions?.length > 0 && !selectedRegionId) {
        setSelectedRegionId(data.regions[0].region_id);
      }
    } catch (err: unknown) {
      console.error(err);
      setError('Không thể tải cây kỹ năng SGK. Vui lòng kiểm tra kết nối API.');
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateNode(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/admin/curriculum', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nodeId: formNodeId.trim(),
          regionId: selectedRegionId,
          gradeLevel: 1,
          topicNumber: Number(formTopicNumber),
          topicNameVi: formTopicNameVi.trim(),
          targetSkillId: formTargetSkillId.trim(),
          skillNameVi: formSkillNameVi.trim(),
          isVerified: true
        })
      });
      if (!res.ok) throw new Error('Failed to save skill node');
      setShowAddModal(false);
      // Reset form
      setFormNodeId('');
      setFormTopicNameVi('');
      setFormTargetSkillId('');
      setFormSkillNameVi('');
      await fetchCurriculum();
    } catch (err: unknown) {
      alert('Lỗi lưu kỹ năng: ' + (err instanceof Error ? err.message : String(err)));
    } finally {
      setSaving(false);
    }
  }

  const selectedRegion = regions.find(r => r.region_id === selectedRegionId);
  const filteredNodes = nodes.filter(n => n.region_id === selectedRegionId);

  // Group nodes by topic
  const topicsMap = new Map<number, { name: string; nodes: CurriculumNode[] }>();
  filteredNodes.forEach(n => {
    if (!topicsMap.has(n.topic_number)) {
      topicsMap.set(n.topic_number, { name: n.topic_name_vi, nodes: [] });
    }
    topicsMap.get(n.topic_number)!.nodes.push(n);
  });
  const groupedTopics = Array.from(topicsMap.entries()).sort(([a], [b]) => a - b);

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-amber-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-amber-950 flex items-center gap-2">
            <span>🌲</span> Cây Kỹ Năng SGK Lớp 1 (Curriculum Skill Tree)
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Chuẩn hóa 100% mục tiêu học tập theo SGK &quot;Kết nối tri thức với cuộc sống&quot; (Quyết định 3588/QĐ-BGDĐT)
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium text-sm rounded-lg shadow transition flex items-center gap-2"
          >
            <span>➕</span> Thêm Kỹ Năng SGK
          </button>
          <Link
            href="/games/new"
            className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 font-medium text-sm rounded-lg border border-stone-300 transition flex items-center gap-2"
          >
            <span>🎮</span> Soạn Game Mới
          </Link>
        </div>
      </div>

      {/* Region Selector Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-2">
        {regions.map((reg) => {
          const isSelected = reg.region_id === selectedRegionId;
          return (
            <button
              key={reg.region_id}
              onClick={() => setSelectedRegionId(reg.region_id)}
              className={`px-4 py-2 text-sm font-semibold rounded-t-lg transition flex items-center gap-2 ${
                isSelected
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-stone-100 text-stone-700 hover:bg-amber-50 hover:text-amber-900'
              }`}
            >
              <span>{reg.region_id === 'number_forest' ? '🌲' : reg.region_id === 'addition_village' ? '🏡' : reg.region_id === 'subtraction_river' ? '🌊' : reg.region_id === 'shape_city' ? '🏰' : reg.region_id === 'measurement_mountain' ? '⛰️' : '⏳'}</span>
              <span>{reg.name_vi}</span>
              {reg.is_active && (
                <span className="ml-1 px-1.5 py-0.5 text-[10px] uppercase font-bold bg-emerald-500 text-white rounded">
                  Live
                </span>
              )}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="py-12 text-center text-stone-500 flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <p>Đang tải cây kỹ năng từ PostgreSQL...</p>
        </div>
      ) : error ? (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Region Overview Banner */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-amber-900 flex items-center gap-2">
                <span>Vùng đất:</span>
                <span className="text-amber-800 underline decoration-amber-400">{selectedRegion?.name_vi}</span>
              </h2>
              <p className="text-xs text-stone-600 mt-0.5">
                Mã vùng: <code className="bg-white px-1.5 py-0.5 rounded border border-amber-200">{selectedRegion?.region_id}</code> • Định mức chuẩn: {selectedRegion?.total_core_levels} màn chơi chính tuyến
              </p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="bg-white px-3 py-1.5 rounded-lg border border-amber-200 shadow-sm text-center">
                <div className="text-xs text-stone-500">Tổng Kỹ Năng</div>
                <div className="text-lg font-bold text-amber-900">{filteredNodes.length}</div>
              </div>
              <div className="bg-white px-3 py-1.5 rounded-lg border border-amber-200 shadow-sm text-center">
                <div className="text-xs text-stone-500">Games Đang Gắn</div>
                <div className="text-lg font-bold text-emerald-700">
                  {gameStats.filter(s => s.region_id === selectedRegionId).reduce((acc, curr) => acc + Number(curr.total_games), 0)}
                </div>
              </div>
            </div>
          </div>

          {/* Grouped Topics & Skill Nodes */}
          {groupedTopics.length === 0 ? (
            <div className="text-center py-10 bg-stone-50 rounded-xl border border-dashed border-stone-300">
              <p className="text-stone-500">Chưa có kỹ năng SGK nào được khai báo cho vùng đất này.</p>
              <button
                onClick={() => {
                  setFormTopicNumber(1);
                  setFormTopicNameVi('Chủ đề 1');
                  setShowAddModal(true);
                }}
                className="mt-3 px-4 py-2 bg-amber-600 text-white text-xs font-semibold rounded-lg hover:bg-amber-700"
              >
                Khai báo kỹ năng đầu tiên
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {groupedTopics.map(([topicNum, topicData]) => (
                <div key={topicNum} className="border border-stone-200 rounded-xl bg-white shadow-sm overflow-hidden">
                  <div className="bg-stone-50 px-4 py-3 border-b border-stone-200 flex items-center justify-between">
                    <h3 className="font-bold text-stone-800 text-sm flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-black">
                        {topicNum}
                      </span>
                      <span>{topicData.name}</span>
                    </h3>
                    <span className="text-xs text-stone-500">{topicData.nodes.length} chuẩn kỹ năng</span>
                  </div>
                  <div className="divide-y divide-stone-100">
                    {topicData.nodes.map((node) => {
                      const stat = gameStats.find(s => s.region_id === selectedRegionId && s.target_skill_id === node.target_skill_id);
                      const totalGames = stat ? Number(stat.total_games) : 0;
                      const pubGames = stat ? Number(stat.published_games) : 0;

                      return (
                        <div key={node.node_id} className="p-4 hover:bg-amber-50/40 transition flex flex-col md:flex-row md:items-center justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-stone-900 text-sm">{node.skill_name_vi}</span>
                              {node.is_verified && (
                                <span className="inline-flex items-center gap-1 text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded font-medium">
                                  ✓ Chuẩn SGK
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3 text-xs text-stone-500">
                              <span>Mã Node: <code className="text-stone-700 font-mono">{node.node_id}</code></span>
                              <span>Target Skill ID: <code className="text-amber-700 font-mono font-semibold">{node.target_skill_id}</code></span>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <div className="text-xs text-stone-500">Games gắn vào</div>
                              <div className="text-sm font-bold text-stone-800">
                                {totalGames > 0 ? (
                                  <span className="text-emerald-600 font-bold">{pubGames} đã publish / {totalGames} games</span>
                                ) : (
                                  <span className="text-stone-400 font-normal">Chưa có game</span>
                                )}
                              </div>
                            </div>

                            <Link
                              href={`/games/new?region=${selectedRegionId}&skill=${node.target_skill_id}`}
                              className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded text-xs font-semibold transition"
                            >
                              ➕ Tạo Game
                            </Link>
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
      )}

      {/* Modal: Thêm Kỹ Năng SGK */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-lg font-bold text-stone-900">Thêm Chuẩn Kỹ Năng SGK</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-stone-400 hover:text-stone-600 text-xl font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateNode} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Vùng đất liên kết</label>
                <input
                  type="text"
                  disabled
                  value={selectedRegion?.name_vi || selectedRegionId}
                  className="w-full px-3 py-2 bg-stone-100 border border-stone-200 rounded-lg text-stone-600 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Mã Node (node_id)</label>
                  <input
                    type="text"
                    required
                    placeholder="ví dụ: curr_nf_11"
                    value={formNodeId}
                    onChange={(e) => setFormNodeId(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Target Skill ID</label>
                  <input
                    type="text"
                    required
                    placeholder="ví dụ: compare_numbers_20"
                    value={formTargetSkillId}
                    onChange={(e) => setFormTargetSkillId(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 font-mono text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Số Thứ Tự Chủ Đề</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    required
                    value={formTopicNumber}
                    onChange={(e) => setFormTopicNumber(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 text-xs"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Tên Chủ Đề SGK</label>
                  <input
                    type="text"
                    required
                    placeholder="ví dụ: Chủ đề 1: Các số từ 0 đến 10"
                    value={formTopicNameVi}
                    onChange={(e) => setFormTopicNameVi(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Tên Kỹ Năng / Mục Tiêu Đạt Được</label>
                <input
                  type="text"
                  required
                  placeholder="ví dụ: Nhận biết thứ tự các số và so sánh trong phạm vi 20"
                  value={formSkillNameVi}
                  onChange={(e) => setFormSkillNameVi(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-amber-500 text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 text-xs font-semibold"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold disabled:opacity-50"
                >
                  {saving ? 'Đang lưu...' : 'Thêm Kỹ Năng'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
