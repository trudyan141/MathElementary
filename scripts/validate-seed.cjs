#!/usr/bin/env node

/**
 * MATH FOR KIDS — PHASE 0 SEED DATA VALIDATION ENGINE
 *
 * Kiểm tra 3 tầng độc lập:
 * 1. Schema & Cấu trúc metadata (đối chiếu PrebuiltLevelBlueprint & Quyết định 3588/QĐ-BGDĐT)
 * 2. Kiểm chứng Toán học Thực tế (Deterministic Math & Logic Answer Verification theo từng mechanic)
 * 3. Phân bổ Chuẩn 3 Mức độ Nhận thức Bộ GD&ĐT (4 Mức 1 - 4 Mức 2 - 2 Mức 3)
 *
 * Lưu ý: Kiểm thử đồ họa & tương tác runtime trên Canvas Phaser 4.2.1 thuộc phạm vi Phase 1 test suite.
 */

const fs = require('fs');
const path = require('path');

const assert = require('node:assert/strict');
const vm = require('node:vm');
const ts = require('../apps/web/node_modules/typescript');
const modules = new Map();
function loadShared(file) {
  if (modules.has(file)) return modules.get(file);
  if (file.endsWith('.json')) return JSON.parse(fs.readFileSync(file, 'utf8'));
  const module = {exports: {}};
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), {compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true}}).outputText;
  vm.runInNewContext(source, {module, exports: module.exports, require: id => {
    const target = path.resolve(path.dirname(file), id);
    return loadShared(target.endsWith('.json') ? target : target + '.ts');
  }, console, Math, Set, Map}, {filename: file});
  modules.set(file, module.exports);return module.exports;
}
const {compileContent, scoreContent} = loadShared(path.resolve(__dirname, '../packages/shared-types/src/content-runtime.ts'));
const LEGACY_IDS = new Set(Array.from({length:10}, (_,i) => 'nf_' + String(i+1).padStart(3,'0')));
const SEED_PATH = path.join(__dirname, '..', 'docs', 'seed-levels-phase1.json');

console.log('====================================================');
console.log('   MATH FOR KIDS — PHASE 0 SEED DATA VALIDATOR      ');
console.log('====================================================');
console.log(`Kiểm tra tệp dữ liệu: ${SEED_PATH}\n`);

if (!fs.existsSync(SEED_PATH)) {
  console.error(`❌ LỖI: Không tìm thấy tệp seed tại ${SEED_PATH}`);
  process.exit(1);
}

const rawData = fs.readFileSync(SEED_PATH, 'utf-8');
let seedData;
try {
  seedData = JSON.parse(rawData);
} catch (e) {
  console.error('❌ LỖI: Tệp JSON bị lỗi cú pháp:', e.message);
  process.exit(1);
}

// ----------------------------------------------------
// TẦNG 1: KIỂM TRA SCHEMA & CĂN CỨ PHÁP LÝ TỔNG THỂ
// ----------------------------------------------------
console.log('--- [TẦNG 1] KIỂM TRA SCHEMA & CĂN CỨ PHÁP LÝ ---');
const { curriculumSource, worldId, totalLevels, levels } = seedData;

if (!curriculumSource || !curriculumSource.legalBasis || !curriculumSource.legalBasis.includes('3588/QĐ-BGDĐT')) {
  console.error('❌ LỖI: curriculumSource bắt buộc phải trích dẫn Quyết định 3588/QĐ-BGDĐT');
  process.exit(1);
}
console.log(`  ✓ Căn cứ SGK: ${curriculumSource.name}`);
console.log(`  ✓ Pháp lý: ${curriculumSource.legalBasis}`);

if (worldId !== 'number_forest') {
  console.error(`❌ LỖI: worldId phải là "number_forest", nhận được "${worldId}"`);
  process.exit(1);
}

if (!Array.isArray(levels) || !Number.isInteger(totalLevels) || totalLevels !== levels.length || totalLevels < LEGACY_IDS.size) {
  console.error(`❌ LỖI: totalLevels phải khớp số dòng seed và giữ đủ10ID lịch sử, nhận được ${levels ? levels.length : 0}`);
  process.exit(1);
}
assert.equal(new Set(levels.map(l=>l.levelId)).size, levels.length, 'Seed IDs must be unique');
for (const id of LEGACY_IDS) assert(levels.some(l=>l.levelId===id), 'Missing archived seed ' + id);
assert.equal(levels.at(-1).levelId, 'nf_010', 'Forest boss remains at the end of the seed route');
console.log(`  ✓ Tổng số màn seed: ${totalLevels}; catalog client hiện hành vẫn lấy từ Admin`);

const VALID_MECHANICS = [
  'tap_count',
  'drag_drop',
  'number_line',
  'compare_balance',
  'sort',
  'puzzle_gate',
  'boss_review', 'count_by_category', 'count_life_shapes', 'select_extreme', 'match_groups', 'match_picture_sum', 'count_composite', 'bus_trip'
];

const VALID_COGNITIVE_LABELS = {
  1: { label: 'Nhận Biết Nhanh Nhạy', symbol: 'leaf' },
  2: { label: 'Tính Toán Vững Vàng', symbol: 'branch' },
  3: { label: 'Thử Thách Thông Minh', symbol: 'star' }
};

let countLevel1 = 0;
let countLevel2 = 0;
let countLevel3 = 0;

// ----------------------------------------------------
// TẦNG 2: KIỂM CHỨNG TOÁN HỌC & ĐÁP ÁN THỰC TẾ TỪNG MÀN
// ----------------------------------------------------
console.log('\n--- [TẦNG 2] KIỂM CHỨNG ĐÁP ÁN TOÁN HỌC THỰC TẾ TỪNG MÀN ---');

levels.forEach((lvl, idx) => {
  const expectedOrder = idx + 1;
  const prefix = `[Màn ${expectedOrder} - ${lvl.levelId}]`;

  // 1. Kiểm tra trường bắt buộc
  if (lvl.order !== expectedOrder) {
    throw new Error(`${prefix} Sai thứ tự: kỳ vọng ${expectedOrder}, nhận được ${lvl.order}`);
  }
  if (!lvl.levelId || !lvl.levelId.startsWith('nf_')) {
    throw new Error(`${prefix} Sai định dạng levelId: ${lvl.levelId}`);
  }
  if (lvl.worldId !== 'number_forest') {
    throw new Error(`${prefix} worldId phải là number_forest`);
  }
  if (!lvl.nameVi || typeof lvl.nameVi !== 'string') {
    throw new Error(`${prefix} Thiếu nameVi`);
  }
  if (![1, 2, 3].includes(lvl.cognitiveLevel)) {
    throw new Error(`${prefix} cognitiveLevel không hợp lệ: ${lvl.cognitiveLevel}`);
  }

  // 2. Nhãn mức độ nhận thức
  const expectedCog = VALID_COGNITIVE_LABELS[lvl.cognitiveLevel];
  if (lvl.cognitiveLabelVi !== expectedCog.label) {
    throw new Error(`${prefix} Sai cognitiveLabelVi: kỳ vọng "${expectedCog.label}", nhận "${lvl.cognitiveLabelVi}"`);
  }
  if (lvl.symbol !== expectedCog.symbol) {
    throw new Error(`${prefix} Sai symbol: kỳ vọng "${expectedCog.symbol}", nhận "${lvl.symbol}"`);
  }

  // 3. Mechanic
  if (!VALID_MECHANICS.includes(lvl.mechanicType)) {
    throw new Error(`${prefix} Sai mechanicType: ${lvl.mechanicType}`);
  }

  // 4. Topic
  if (!lvl.topic || typeof lvl.topic !== 'string') {
    throw new Error(`${prefix} Thiếu chuỗi topic`);
  }
  if (typeof lvl.topicNumber !== 'number' || lvl.topicNumber < 1 || lvl.topicNumber > 13) {
    throw new Error(`${prefix} Sai topicNumber: ${lvl.topicNumber}`);
  }
  if (!lvl.targetSkillId || typeof lvl.targetSkillId !== 'string') {
    throw new Error(`${prefix} Thiếu targetSkillId`);
  }
  if (!lvl.questionPromptVi || typeof lvl.questionPromptVi !== 'string') {
    throw new Error(`${prefix} Thiếu questionPromptVi`);
  }
  if (!lvl.gameplayData || typeof lvl.gameplayData !== 'object') {
    throw new Error(`${prefix} Thiếu gameplayData`);
  }
  if (!lvl.deterministicValidation || typeof lvl.deterministicValidation !== 'object') {
    throw new Error(`${prefix} Thiếu deterministicValidation`);
  }
  if (lvl.deterministicValidation.isValid !== true) {
    throw new Error(`${prefix} deterministicValidation.isValid phải là true`);
  }

  // 5. KIỂM TRA ĐÁP ÁN TOÁN HỌC ĐẶC THÙ CHO TỪNG MÀN (REAL MATH VERIFICATION)
  const gp = lvl.gameplayData;
  const dv = lvl.deterministicValidation;

  switch (lvl.levelId) {
    case 'nf_001': {
      // Đếm 4 quả táo đỏ
      if (gp.targetCount !== 4) throw new Error(`${prefix} targetCount phải là 4`);
      if (!Array.isArray(gp.spawnPositions) || gp.spawnPositions.length !== 4) {
        throw new Error(`${prefix} spawnPositions phải có đúng 4 vị trí`);
      }
      if (dv.expectedAnswer !== 4) throw new Error(`${prefix} expectedAnswer phải là 4`);
      // Đánh giá phép cộng 1 + 1 + 1 + 1 === 4
      const calculated = 1 + 1 + 1 + 1;
      if (calculated !== dv.expectedAnswer) throw new Error(`${prefix} Tính toán không khớp: 1+1+1+1 !== ${dv.expectedAnswer}`);
      console.log(`  ✓ nf_001: Đếm đúng 4 quả táo đỏ (1+1+1+1 = 4, 4 tọa độ xuất hiện)`);
      break;
    }

    case 'nf_002': {
      // Đếm 7 quả sồi vàng
      if (gp.targetCount !== 7) throw new Error(`${prefix} targetCount phải là 7`);
      if (gp.spawnCount !== 7) throw new Error(`${prefix} spawnCount phải là 7`);
      if (dv.expectedAnswer !== 7) throw new Error(`${prefix} expectedAnswer phải là 7`);
      console.log(`  ✓ nf_002: Đếm đúng 7 quả sồi vàng (target = 7, spawn = 7)`);
      break;
    }

    case 'nf_003': {
      // Ghép hình phẳng vào đúng slot
      if (!Array.isArray(gp.availableShapes) || !gp.availableShapes.includes('circle') || !gp.availableShapes.includes('square')) {
        throw new Error(`${prefix} availableShapes phải chứa circle và square`);
      }
      if (!Array.isArray(gp.targetSlots) || !gp.targetSlots.includes('slot_circle') || !gp.targetSlots.includes('slot_square')) {
        throw new Error(`${prefix} targetSlots phải chứa slot_circle và slot_square`);
      }
      if (!dv.slotsMapping || dv.slotsMapping.slot_circle !== 'shape_circle' || dv.slotsMapping.slot_square !== 'shape_square') {
        throw new Error(`${prefix} slotsMapping không chính xác cho slot_circle hoặc slot_square`);
      }
      console.log(`  ✓ nf_003: Ghép hình chuẩn xác (slot_circle -> shape_circle, slot_square -> shape_square)`);
      break;
    }

    case 'nf_004': {
      // So sánh 5 > 3 và chọn bên trái
      if (gp.leftItemsCount !== 5 || gp.rightItemsCount !== 3) {
        throw new Error(`${prefix} Số lượng 2 đĩa phải là 5 và 3`);
      }
      if (dv.leftValue !== 5 || dv.rightValue !== 3) {
        throw new Error(`${prefix} dv leftValue/rightValue phải là 5 và 3`);
      }
      // Kiểm tra bất đẳng thức thực tế 5 > 3
      const isLeftGreater = dv.leftValue > dv.rightValue;
      if (!isLeftGreater) throw new Error(`${prefix} 5 > 3 bị sai trong logic!`);
      const expectedSide = isLeftGreater ? 'left' : 'right';
      if (dv.correctSide !== expectedSide) {
        throw new Error(`${prefix} correctSide phải là "${expectedSide}", nhận được "${dv.correctSide}"`);
      }
      if (dv.comparisonFormula !== '5 > 3') {
        throw new Error(`${prefix} comparisonFormula phải là "5 > 3"`);
      }
      console.log(`  ✓ nf_004: So sánh chính xác (5 > 3 => Chọn đĩa bên trái "left")`);
      break;
    }

    case 'nf_005': {
      // Phép cộng gộp: 3 + 2 = 5
      if (gp.initialCount !== 3 || gp.addCount !== 2) {
        throw new Error(`${prefix} initialCount phải là 3, addCount phải là 2`);
      }
      const sum = gp.initialCount + gp.addCount;
      if (sum !== 5 || dv.expectedAnswer !== sum) {
        throw new Error(`${prefix} Phép tính cộng 3 + 2 không bằng ${dv.expectedAnswer}`);
      }
      if (dv.operation !== 'addition' || dv.formula !== '3 + 2 = 5') {
        throw new Error(`${prefix} Formula phép cộng không hợp lệ: ${dv.formula}`);
      }
      console.log(`  ✓ nf_005: Phép cộng gộp đúng (3 + 2 = 5)`);
      break;
    }

    case 'nf_006': {
      // Phép trừ bớt đi: 6 - 2 = 4
      if (gp.initialCount !== 6 || gp.removeCount !== 2) {
        throw new Error(`${prefix} initialCount phải là 6, removeCount phải là 2`);
      }
      const diff = gp.initialCount - gp.removeCount;
      if (diff !== 4 || dv.expectedAnswer !== diff) {
        throw new Error(`${prefix} Phép tính trừ 6 - 2 không bằng ${dv.expectedAnswer}`);
      }
      if (dv.operation !== 'subtraction' || dv.formula !== '6 - 2 = 4') {
        throw new Error(`${prefix} Formula phép trừ không hợp lệ: ${dv.formula}`);
      }
      console.log(`  ✓ nf_006: Phép trừ bớt đi đúng (6 - 2 = 4)`);
      break;
    }

    case 'nf_007': {
      // So sánh dấu: 6 < 8
      if (gp.leftValue !== 6 || gp.rightValue !== 8) {
        throw new Error(`${prefix} Giá trị 2 bên bập bênh phải là 6 và 8`);
      }
      const isLess = gp.leftValue < gp.rightValue;
      if (!isLess) throw new Error(`${prefix} 6 < 8 bị sai trong logic!`);
      const sign = gp.leftValue < gp.rightValue ? '<' : (gp.leftValue > gp.rightValue ? '>' : '=');
      if (dv.expectedSign !== sign || sign !== '<') {
        throw new Error(`${prefix} expectedSign phải là "<", nhận được "${dv.expectedSign}"`);
      }
      if (!Array.isArray(gp.availableSigns) || !gp.availableSigns.includes(dv.expectedSign)) {
        throw new Error(`${prefix} availableSigns thiếu dấu "${dv.expectedSign}"`);
      }
      console.log(`  ✓ nf_007: Dấu so sánh bập bênh đúng (6 < 8 => Dấu "<")`);
      break;
    }

    case 'nf_008': {
      // Trục số bước nhảy: 4, 5, [6], 7
      if (!Array.isArray(gp.sequence) || gp.sequence.length !== 4) {
        throw new Error(`${prefix} sequence phải có độ dài 4`);
      }
      const nullIdx = gp.sequence.indexOf(null);
      if (nullIdx !== 2) throw new Error(`${prefix} Vị trí thiếu phải ở index 2 (sau số 5)`);
      // Dãy số tự nhiên liên tiếp tăng 1: sequence[1] + 1 = 5 + 1 = 6
      const missing = gp.sequence[1] + 1;
      if (missing !== 6 || dv.missingNumber !== 6) {
        throw new Error(`${prefix} Số bị thiếu tính toán được là ${missing}, dv ghi ${dv.missingNumber}`);
      }
      if (!Array.isArray(gp.options) || !gp.options.includes(missing)) {
        throw new Error(`${prefix} options phải chứa đáp án đúng 6`);
      }
      console.log(`  ✓ nf_008: Số còn thiếu trên trục số đúng (4, 5, [6], 7 => Số 6)`);
      break;
    }

    case 'nf_009': {
      // Toán đố bác gấu: 4 + 5 = 9
      if (gp.bearPears !== 4 || gp.hedgehogPears !== 5) {
        throw new Error(`${prefix} Số lê phải là 4 (Bác Gấu) và 5 (Nhím)`);
      }
      const totalPears = gp.bearPears + gp.hedgehogPears;
      if (totalPears !== 9 || dv.expectedAnswer !== 9) {
        throw new Error(`${prefix} Tổng số lê tính được là ${totalPears}, dv ghi ${dv.expectedAnswer}`);
      }
      if (dv.formula !== '4 + 5 = 9') {
        throw new Error(`${prefix} formula phải là "4 + 5 = 9"`);
      }
      console.log(`  ✓ nf_009: Toán đố tình huống đúng (4 lê + 5 lê = 9 quả lê)`);
      break;
    }

    case 'nf_010': {
      // Boss Review 3 bước
      if (gp.roundsCount !== 10) throw new Error(`${prefix} Boss hiện hành cần10nguồn;3steps bên dưới là đáp án lịch sử`);
      if (!Array.isArray(dv.steps) || dv.steps.length !== 3) {
        throw new Error(`${prefix} dv.steps phải có đủ 3 bước`);
      }

      // Bước 1: Đếm 8 nấm
      const s1 = dv.steps[0];
      if (s1.step !== 1 || s1.task !== 'count_mushrooms' || s1.answer !== 8) {
        throw new Error(`${prefix} Bước 1 Boss Review phải đếm 8 nấm`);
      }

      // Bước 2: Phép cộng 5 + 3 = 8
      const s2 = dv.steps[1];
      if (s2.step !== 2 || s2.task !== 'addition_puzzle' || (5 + 3 !== 8) || s2.answer !== 8 || s2.formula !== '5 + 3 = 8') {
        throw new Error(`${prefix} Bước 2 Boss Review phải tính 5 + 3 = 8`);
      }

      // Bước 3: So sánh 8 = 8
      const s3 = dv.steps[2];
      if (s3.step !== 3 || s3.task !== 'compare_final' || (8 !== 8) || s3.answer !== '=' || s3.statement !== '8 = 8') {
        throw new Error(`${prefix} Bước 3 Boss Review phải so sánh 8 = 8 với dấu "="`);
      }

      if (dv.allStepsVerified !== true) {
        throw new Error(`${prefix} allStepsVerified phải là true`);
      }
      console.log(`  ✓ nf_010: Đáp án3bước lịch sử; campaign hiện hành dùng10nguồn:`);
      console.log(`      • Bước 1: Đếm 8 cây nấm thần rừng`);
      console.log(`      • Bước 2: Phép tính gộp 5 + 3 = 8`);
      console.log(`      • Bước 3: Dấu so sánh cân bằng 8 = 8 ("=")`);
      break;
    }

    default: {
      const compiled = compileContent(lvl.levelId,lvl.mechanicType,gp,lvl.questionPromptVi,lvl.nameVi);
      const answers = Object.fromEntries(compiled.questions.map(q=>[q.id,q.expected]));
      assert.equal(scoreContent(compiled,answers),true);
      assert.throws(()=>scoreContent(compiled,{}));
      if (dv.answers) assert.deepEqual(JSON.parse(JSON.stringify(answers)),dv.answers);
      if (dv.expectedAnswers) assert.deepEqual(JSON.parse(JSON.stringify(compiled.questions.map(q=>q.expected))),dv.expectedAnswers);
      if ('expectedAnswer' in dv) assert.deepEqual(JSON.parse(JSON.stringify(compiled.questions[0].expected)),dv.expectedAnswer);
      console.log(`  ✓ ${lvl.levelId}: compiler/score và đáp án khai báo khớp`);
      break;
    }
  }

  // Đếm phân bổ mức độ nhận thức
  if (LEGACY_IDS.has(lvl.levelId) && lvl.cognitiveLevel === 1) countLevel1++;
  if (LEGACY_IDS.has(lvl.levelId) && lvl.cognitiveLevel === 2) countLevel2++;
  if (LEGACY_IDS.has(lvl.levelId) && lvl.cognitiveLevel === 3) countLevel3++;
});

// ----------------------------------------------------
// TẦNG 3: PHÂN BỔ 3 MỨC ĐỘ NHẬN THỨC THEO CHUẨN BỘ GD&ĐT
// ----------------------------------------------------
console.log('\n--- [TẦNG 3] PHÂN BỔ MỨC ĐỘ CỦA10SEED LỊCH SỬ ---');
console.log(`  • Mức 1 (Nhận Biết Nhanh Nhạy - Chiếc lá): ${countLevel1}/4`);
console.log(`  • Mức 2 (Tính Toán Vững Vàng - Cành cây):   ${countLevel2}/4`);
console.log(`  • Mức 3 (Thử Thách Thông Minh - Ngôi sao): ${countLevel3}/2`);

if (countLevel1 !== 4 || countLevel2 !== 4 || countLevel3 !== 2) {
  console.error('❌ LỖI: Tỷ lệ phân bổ bắt buộc phải là 4 Mức 1, 4 Mức 2, 2 Mức 3');
  process.exit(1);
}

console.log('\n====================================================');
console.log('✅ SEED HIỆN HÀNH HỢP LỆ; GIỮ10ID/ĐÁP ÁN LỊCH SỬ VÀ KIỂM CẢ PHẦN MỞ RỘNG!');
console.log('   - Schema & Metadata: 100% HỢP LỆ');
console.log('   - Deterministic Math Answers: 100% CHÍNH XÁC');
console.log('   - Cognitive Distribution: 4 Mức 1, 4 Mức 2, 2 Mức 3');
console.log('====================================================\n');
process.exit(0);
