'use client';
import { useAdminMutation } from '@/src/lib/admin-query';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const REGIONS = [
  { id: 'number_forest', name: '🌲 Rừng Số Học (Number Forest)' },
  { id: 'addition_village', name: '🏡 Làng Phép Cộng (Addition Village)' },
  { id: 'subtraction_river', name: '🌊 Dòng Sông Phép Trừ (Subtraction River)' },
  { id: 'shape_city', name: '🏛️ Thành Phố Hình Khối (Shape City)' },
  { id: 'measurement_mountain', name: '⛰️ Đỉnh Núi Đo Lường (Measurement Mountain)' },
  { id: 'time_castle', name: '🏰 Lâu Đài Thời Gian (Time Castle)' },
];

const MECHANICS = [
  { id: 'tap_count', name: '🍎 Đếm Chạm (Tap Count)', desc: 'Chạm đếm từng đồ vật sinh động trên cây hoặc thảm cỏ' },
  { id: 'compare_balance', name: '⚖️ Cán Cân (Compare Balance)', desc: 'So sánh lớn hơn, bé hơn, bằng nhau bằng bập bênh' },
  { id: 'drag_drop', name: '🧺 Kéo Thả (Drag & Drop)', desc: 'Kéo kết quả hoặc đồ vật thả vào giỏ tương ứng' },
  { id: 'number_line', name: '📏 Trục Số (Number Line)', desc: 'Bước nhảy tìm số còn thiếu trên tia số' },
];

export default function NewGamePage() {
  const write = useAdminMutation();
  const router = useRouter();

  // Form states
  const [regionId, setRegionId] = useState('number_forest');
  const [mechanicType, setMechanicType] = useState('tap_count');
  const [nameVi, setNameVi] = useState('');
  const [cognitiveLevel, setCognitiveLevel] = useState(1);
  const [topic, setTopic] = useState('Chủ đề 1: Các số từ 0 đến 10');
  const [questionPromptVi, setQuestionPromptVi] = useState('');

  // Mechanic specific states
  const [tapTargetCount, setTapTargetCount] = useState(5);
  const [leftValue, setLeftValue] = useState(6);
  const [rightValue, setRightValue] = useState(4);
  const [dragFormula, setDragFormula] = useState('3 + 2');
  const [dragExpected, setDragExpected] = useState(5);

  // Validation & Submit states
  const [validationResult, setValidationResult] = useState<{ isValid: boolean; calculation?: string; error?: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Sinh dữ liệu gameplayData theo mechanic đã chọn
  const buildGameplayData = () => {
    switch (mechanicType) {
      case 'tap_count': {
        const count = Number(tapTargetCount) || 5;
        const positions = [];
        for (let i = 0; i < count; i++) {
          positions.push({
            x: 400 + (i % 4) * 160,
            y: 380 + Math.floor(i / 4) * 80
          });
        }
        return {
          targetCount: count,
          objectType: 'apple_red',
          spawnPositions: positions
        };
      }
      case 'compare_balance': {
        const left = Number(leftValue);
        const right = Number(rightValue);
        return {
          leftValue: left,
          rightValue: right,
          expectedAnswer: left > right ? '>' : left < right ? '<' : '=',
          options: ['>', '<', '=']
        };
      }
      case 'drag_drop': {
        return {
          formula: dragFormula,
          correctNumber: Number(dragExpected),
          distractors: [Number(dragExpected) - 1, Number(dragExpected) + 1, Number(dragExpected) + 2]
        };
      }
      default:
        return { value: 1 };
    }
  };

  const handleValidate = async () => {
    setFormError(null);
    const gameplayData = buildGameplayData();

    try {
      const res = await write.mutateAsync({ url: '/api/admin/games/validate', init: {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mechanicType, gameplayData })
      } });
      const data = await res.json();
      setValidationResult(data);
    } catch (err: any) {
      setFormError(`Lỗi kiểm tra: ${err.message}`);
    }
  };

  const handleSubmit = async (publishImmediately: boolean) => {
    if (!nameVi.trim()) {
      setFormError('Vui lòng nhập tên màn chơi');
      return;
    }

    setIsSubmitting(true);
    setFormError(null);
    const gameplayData = buildGameplayData();

    const payload = {
      regionId,
      mechanicType,
      nameVi: nameVi.trim(),
      cognitiveLevel: Number(cognitiveLevel),
      topic,
      topicNumber: 1,
      targetSkillId: `${mechanicType}_custom`,
      questionPromptVi: questionPromptVi || `Bé hãy cùng Nene hoàn thành thử thách ${nameVi} nhé!`,
      gameplayData,
      deterministicValidation: validationResult || { isValid: true },
      starThresholds: { threeStarTimeSec: 45, maxMistakesForThreeStars: 0 },
      publishImmediately
    };

    try {
      const res = await write.mutateAsync({ url: '/api/admin/games', init: {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      } });
      const data = await res.json();

      if (res.ok) {
        router.push('/admin/games');
      } else {
        setFormError(data.error || 'Tạo game thất bại');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      setFormError(`Lỗi: ${err.message}`);
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: 860, margin: '0 auto' }}>
      <div style={{ marginBottom: 24 }}>
        <Link href="/admin/games" style={{ fontSize: 13, color: '#4B5563', textDecoration: 'none' }}>
          ← Quay lại Kho Game
        </Link>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: '#111827', margin: '8px 0 0 0' }}>
          ➕ Tạo Màn Chơi Thủ Công (Manual Game Builder)
        </h2>
        <p style={{ fontSize: 14, color: '#6B7280', margin: '4px 0 0 0' }}>
          Tạo trực tiếp câu hỏi toán Lớp 1 theo chuẩn SGK Kết nối tri thức mà không cần nạp tệp.
        </p>
      </div>

      {formError && (
        <div style={{ padding: '12px 16px', borderRadius: 8, backgroundColor: '#FEE2E2', border: '1px solid #FCA5A5', color: '#991B1B', fontSize: 14, marginBottom: 20 }}>
          ⚠️ {formError}
        </div>
      )}

      <div style={{ backgroundColor: '#FFFFFF', padding: 28, borderRadius: 12, border: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Bước 1: Vùng đất & Tên */}
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: '#374151', margin: '0 0 12px 0' }}>
            1. Vùng Đất & Định Danh Bài Học
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#4B5563', marginBottom: 4 }}>
                Chọn Vùng Đất:
              </label>
              <select
                value={regionId}
                onChange={e => setRegionId(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: 6, border: '1px solid #D1D5DB', fontSize: 14 }}
              >
                {REGIONS.map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#4B5563', marginBottom: 4 }}>
                Tên Màn Chơi (tiếng Việt):
              </label>
              <input
                type="text"
                placeholder="VD: Thu Hoạch Táo Đỏ Cùng Nene"
                value={nameVi}
                onChange={e => setNameVi(e.target.value)}
                style={{ width: '100%', padding: '10px 12px', borderRadius: 6, border: '1px solid #D1D5DB', fontSize: 14, boxSizing: 'border-box' }}
              />
            </div>
          </div>
        </div>

        {/* Bước 2: Chọn Cơ chế Mini-game */}
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 600, color: '#374151', margin: '0 0 12px 0' }}>
            2. Chọn Dạng Mini-Game Tương Tác
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {MECHANICS.map(m => (
              <div
                key={m.id}
                onClick={() => { setMechanicType(m.id); setValidationResult(null); }}
                style={{
                  padding: 14,
                  borderRadius: 8,
                  border: `2px solid ${mechanicType === m.id ? '#FF9F1C' : '#E5E7EB'}`,
                  backgroundColor: mechanicType === m.id ? '#FFFBEB' : '#FFFFFF',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ fontWeight: 600, fontSize: 14, color: '#111827' }}>{m.name}</div>
                <div style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>{m.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bước 3: Cấu hình thông số toán học */}
        <div style={{ padding: 16, backgroundColor: '#F9FAFB', borderRadius: 8, border: '1px solid #E5E7EB' }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: '#374151', margin: '0 0 12px 0' }}>
            3. Thông Số Bài Toán & Lời Thoại Nene
          </h3>

          {mechanicType === 'tap_count' && (
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#4B5563', marginBottom: 4 }}>
                Số lượng đồ vật cần đếm (1 đến 10):
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={tapTargetCount}
                onChange={e => setTapTargetCount(Number(e.target.value))}
                style={{ width: 140, padding: '8px 12px', borderRadius: 6, border: '1px solid #D1D5DB', fontSize: 14 }}
              />
            </div>
          )}

          {mechanicType === 'compare_balance' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#4B5563', marginBottom: 4 }}>
                  Số Bên Trái:
                </label>
                <input
                  type="number"
                  value={leftValue}
                  onChange={e => setLeftValue(Number(e.target.value))}
                  style={{ width: 100, padding: '8px 12px', borderRadius: 6, border: '1px solid #D1D5DB', fontSize: 14 }}
                />
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#9CA3AF', marginTop: 20 }}>
                {leftValue > rightValue ? '>' : leftValue < rightValue ? '<' : '='}
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#4B5563', marginBottom: 4 }}>
                  Số Bên Phải:
                </label>
                <input
                  type="number"
                  value={rightValue}
                  onChange={e => setRightValue(Number(e.target.value))}
                  style={{ width: 100, padding: '8px 12px', borderRadius: 6, border: '1px solid #D1D5DB', fontSize: 14 }}
                />
              </div>
            </div>
          )}

          {mechanicType === 'drag_drop' && (
            <div style={{ display: 'flex', gap: 16 }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#4B5563', marginBottom: 4 }}>
                  Phép tính (VD: 4 + 3):
                </label>
                <input
                  type="text"
                  value={dragFormula}
                  onChange={e => setDragFormula(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 6, border: '1px solid #D1D5DB', fontSize: 14 }}
                />
              </div>
              <div style={{ width: 140 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#4B5563', marginBottom: 4 }}>
                  Đáp án đúng:
                </label>
                <input
                  type="number"
                  value={dragExpected}
                  onChange={e => setDragExpected(Number(e.target.value))}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 6, border: '1px solid #D1D5DB', fontSize: 14 }}
                />
              </div>
            </div>
          )}

          <div style={{ marginTop: 14 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#4B5563', marginBottom: 4 }}>
              Lời Dẫn Tiếng Việt Của Bạn Sóc Nene (3s voice prompt):
            </label>
            <input
              type="text"
              placeholder="VD: Bé hãy chạm đếm đủ 5 quả táo đỏ trên cành cây nhé!"
              value={questionPromptVi}
              onChange={e => setQuestionPromptVi(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', borderRadius: 6, border: '1px solid #D1D5DB', fontSize: 14, boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 16 }}>
            <button
              type="button"
              onClick={handleValidate}
              style={{
                padding: '8px 14px',
                borderRadius: 6,
                backgroundColor: '#EEF2FF',
                color: '#4338CA',
                border: '1px solid #C7D2FE',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              ⚙️ Kiểm Tra Toán Học Bằng Code
            </button>
            {validationResult && (
              <span style={{ fontSize: 13, fontWeight: 600, color: validationResult.isValid ? '#047857' : '#DC2626' }}>
                {validationResult.isValid ? `✓ Hợp lệ: ${validationResult.calculation}` : `✗ Lỗi: ${validationResult.error}`}
              </span>
            )}
          </div>
        </div>

        {/* Nút hành động */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, paddingTop: 12, borderTop: '1px solid #E5E7EB' }}>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => handleSubmit(false)}
            style={{
              padding: '10px 18px',
              borderRadius: 8,
              backgroundColor: '#FFFFFF',
              color: '#374151',
              border: '1px solid #D1D5DB',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Lưu Bản Nháp (Draft)
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => handleSubmit(true)}
            style={{
              padding: '10px 22px',
              borderRadius: 8,
              backgroundColor: '#FF9F1C',
              color: '#FFFFFF',
              border: 'none',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
            }}
          >
            {isSubmitting ? 'Đang Lưu...' : 'Duyệt & Xuất Bản Ngay'}
          </button>
        </div>
      </div>
    </div>
  );
}
