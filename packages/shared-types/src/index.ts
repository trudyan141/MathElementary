/**
 * Math for Kids — Shared Type Definitions
 * Căn cứ: MASTER_PLAN.md & Quyết định 3588/QĐ-BGDĐT (SGK Kết nối tri thức với cuộc sống)
 */

// 1. Ba mức độ nhận thức chuẩn Bộ GD&ĐT (Chuyển hóa dịu êm cho MVP)
export type CognitiveLevel = 1 | 2 | 3;

export interface CognitiveLevelInfo {
  level: CognitiveLevel;
  friendlyName: string;      // "Nhận Biết Nhanh Nhạy" | "Tính Toán Vững Vàng" | "Thử Thách Thông Minh"
  iconSymbol: 'leaf' | 'branch' | 'star'; // Chiếc lá xanh | Cành cây sồi | Ngôi sao vàng
  description: string;
}

export const COGNITIVE_LEVELS: Record<CognitiveLevel, CognitiveLevelInfo> = {
  1: {
    level: 1,
    friendlyName: 'Nhận Biết Nhanh Nhạy',
    iconSymbol: 'leaf',
    description: 'Nhận diện số lượng đồ vật, so sánh trực quan, phân biệt hình phẳng'
  },
  2: {
    level: 2,
    friendlyName: 'Tính Toán Vững Vàng',
    iconSymbol: 'branch',
    description: 'Phép cộng gộp vào, phép trừ bớt đi trong phạm vi 10, trục số bước nhảy'
  },
  3: {
    level: 3,
    friendlyName: 'Thử Thách Thông Minh',
    iconSymbol: 'star',
    description: 'Toán đố tình huống sinh động, bập bênh cân bằng, tư duy quy luật logic'
  }
};

// 2. Hồ sơ người chơi (Child Profile) — Dùng chung cho Bé & Cha Mẹ trong Client Canvas 2D
export interface ChildProfile {
  childId: string;
  parentId: string;
  nickname: string;          // Biệt danh gọi trong game (vd: "Bé Bo", "Bông")
  fullName?: string;         // Tên khai sinh (nếu cha mẹ muốn lưu)
  chosenAvatarId: string;    // 3 MVP selectable, 9 catalog IDs locked; (vd: "chibi_bo_superman")
  currentWorld: string;      // Mặc định: "number_forest"
  currentLevel: string;      // Màn đang chơi (vd: "nf_001")
  completedLevels: string[]; // Danh sách ID màn đã vượt qua
  totalStars: number;        // Tổng số ⭐ sao tích lũy
  totalAcorns: number;       // Tổng số quả sồi tích lũy
  equippedItems?: string[]; // One owned cosmetic per head/back slot
  completedQuestIds?: string[]; // Idempotent accepted-remediation rewards
  inventory: string[];       // Danh sách ID phụ kiện tủ đồ đang sở hữu
  isFastTrackEnabled: boolean; // Công tắc vượt cấp do cha mẹ bật/tắt
  islandEasterEgg?: import('./island-easter-egg').IslandEasterEggState;
  createdAt: string;
  updatedAt: string;
}

// 3. Sự kiện lượt làm bài (Idempotent Attempt Event)
export interface LearningAttemptEvent {
  contentVersionId?: string; // Admin campaign version used when the answer was played.
  practice?: import('./practice').PracticeDescriptor;
  remediationQuestId?: string;
  runId?: string;
  answer?: string | number;
  eventId: string;           // UUIDv4 (Idempotency Key chống trùng lặp khi retry offline)
  childId: string;
  levelId: string;
  questionId: string;
  skillId: string;
  cognitiveLevel: CognitiveLevel; // 1, 2, hoặc 3
  attemptNumber: number;
  isCorrect: boolean;
  timeSpentMs: number;
  hintsUsed: number;
  interactionType: 'tap_count' | 'drag_drop' | 'number_line' | 'compare_balance' | 'sort' | 'puzzle_gate' | 'boss_review' | 'select_extreme' | 'count_composite' | 'count_by_category' | 'count_life_shapes' | 'match_groups' | 'match_picture_sum' | 'place_value' | 'measure_length' | 'clock_hour' | 'calendar_day' | 'spatial_blocks' | 'bus_trip' | 'task_variant' | 'review_manifest';
  errorType?: 'interaction_slip' | 'arithmetic_error' | 'misread_concept';
  timestamp: number;
}

// 4. Báo cáo phiên chơi & Sổ nhật ký thám hiểm (Màn 04B & Màn 07)
export interface SessionSummaryReport {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  level1Stats: { total: number; correct: number }; // Nhận biết nhanh nhạy
  level2Stats: { total: number; correct: number }; // Tính toán vững vàng
  level3Stats: { total: number; correct: number }; // Thử thách thông minh
  wrongQuestions: Array<{
    questionId: string;
    skillName: string;
    cognitiveLevel: CognitiveLevel;
    visualHintKey: string;
    neneEncouragementTextVi: string;
  }>;
  canRetryWrongQuestions: boolean; // Kích hoạt nút "LÀM LẠI CÂU SAI"
}

// 5. Cấu trúc Blueprint 10 Màn Chơi Tạo Sẵn Rừng Số Học (Phase 1 MVP)
export interface PrebuiltLevelBlueprint {
  gradeLevel?: number; // Published Admin grade; historical Grade 1 seeds omit it.
  campaignConfig?: import('./gameplay-policy').GameplayPolicy;
  contentVersionId?: string;
  difficultyRank?: number;
  levelId: string;
  worldId: string;
  order: number;             // Ordered position on the region path.
  nameVi: string;            // Tên tiếng Việt thuần túy
  cognitiveLevel: CognitiveLevel; // 1, 2, hoặc 3
  cognitiveLabelVi: string;  // "Nhận Biết Nhanh Nhạy" | "Tính Toán Vững Vàng" | "Thử Thách Thông Minh"
  symbol: 'leaf' | 'branch' | 'star'; // Biểu tượng trực quan
  mechanicType: 'tap_count' | 'drag_drop' | 'number_line' | 'compare_balance' | 'sort' | 'puzzle_gate' | 'boss_review' | 'select_extreme' | 'count_composite' | 'count_by_category' | 'count_life_shapes' | 'match_groups' | 'match_picture_sum' | 'place_value' | 'measure_length' | 'clock_hour' | 'calendar_day' | 'spatial_blocks' | 'bus_trip' | 'task_variant' | 'review_manifest';
  topic: string;             // Chuỗi tên chủ đề SGK (vd: "Chủ đề 1: Các số từ 0 đến 10")
  topicNumber: number;       // Số thứ tự chủ đề SGK Kết Nối Tri Thức (1, 2, 3, 4, 6)
  targetSkillId: string;     // Mã định danh kỹ năng SGK
  questionPromptVi: string;  // Lời dẫn Nene tiếng Việt
  gameplayData: Record<string, unknown>; // Dữ liệu cấu hình vật thể, số lượng, hình khối của màn chơi
  deterministicValidation: Record<string, unknown>; // Nghiệm toán học kiểm chứng 100% bằng code logic
  starThresholds: { threeStarTimeSec: number; maxMistakesForThreeStars: number };
}

/**
 * Tạo UUID v4 an toàn trên mọi môi trường (Secure Context HTTPS lẫn HTTP qua mạng LAN / Wi-Fi).
 * Khắc phục triệt để lỗi "crypto.randomUUID is not a function" khi test trên điện thoại qua IP local.
 */
export function safeUUID(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    try {
      return crypto.randomUUID();
    } catch {}
  }
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    try {
      const bytes = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      bytes[6] = (bytes[6] & 0x0f) | 0x40; // Version 4
      bytes[8] = (bytes[8] & 0x3f) | 0x80; // Variant RFC4122
      const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
      return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    } catch {}
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
