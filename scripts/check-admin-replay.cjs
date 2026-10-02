const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const { load } = require('./check-counting-loop.cjs');
const { practiceBlueprint, practiceExpected } = load(path.join(root, 'packages/shared-types/src/practice.ts'));

console.log('Testing Universal Practice Generator on Admin-created Levels...');

// 1. Dynamic Number Line Level (like Level 11 created by Admin)
const adminNumberLine = {
  levelId: 'gm_test_number_line_11',
  order: 11,
  nameVi: 'Màn 11 - Tia Số Thử Thách',
  worldId: 'number_forest',
  mechanicType: 'number_line',
  cognitiveLevel: 1,
  cognitiveLabelVi: 'Nhận Biết Nhanh Nhạy',
  symbol: 'leaf',
  topic: 'Tia số mở rộng',
  topicNumber: 1,
  targetSkillId: 'unmapped',
  questionPromptVi: 'Con điền số còn thiếu vào tia số nhé.',
  gameplayData: {
    sequence: [1, 2, 3, null, 5, 6, 7],
    options: [3, 4, 5]
  },
  deterministicValidation: {
    fullSequence: [1, 2, 3, 4, 5, 6, 7],
    missingNumber: 4
  }
};

const seenMissing = new Set();
for (let seed = 1; seed <= 50; seed++) {
  const p = { version: 1, seed, levelId: adminNumberLine.levelId };
  const variant = practiceBlueprint(adminNumberLine.levelId, p, adminNumberLine);
  
  assert.equal(variant.levelId, adminNumberLine.levelId);
  assert.equal(variant.mechanicType, 'number_line');
  assert.ok(variant.gameplayData.sequence.includes(null), 'Must contain missing slot');
  assert.ok(variant.deterministicValidation.missingNumber !== undefined, 'Must have missingNumber in validation');
  assert.ok(variant.gameplayData.options.includes(variant.deterministicValidation.missingNumber), 'Options must include the answer');
  
  const expected = practiceExpected(p, adminNumberLine.levelId + ':answer', adminNumberLine);
  assert.equal(expected, variant.deterministicValidation.missingNumber, 'practiceExpected must match answer');
  
  seenMissing.add(variant.deterministicValidation.missingNumber);
}
assert.ok(seenMissing.size > 1, 'Number line variants must produce different missing answers across seeds');
console.log('PASS: Admin number line generates diverse valid question variants across seeds.');

// 2. Dynamic Tap Count Level
const adminTapCount = {
  levelId: 'gm_test_tap_count',
  mechanicType: 'tap_count',
  gameplayData: { targetCount: 4, objectType: 'apple' },
  deterministicValidation: { expectedAnswer: 4 }
};
const tapAnswer = practiceExpected({ version: 1, seed: 999, levelId: adminTapCount.levelId }, adminTapCount.levelId + ':count', adminTapCount);
assert.ok(typeof tapAnswer === 'number' && tapAnswer >= 1 && tapAnswer <= 10, 'Tap count must yield answer in 1..10');
console.log('PASS: Admin tap count generates valid answers.');

// 3. Dynamic Drag Drop Level
const adminDragDrop = {
  levelId: 'gm_test_drag_drop',
  mechanicType: 'drag_drop',
  gameplayData: { initialCount: 3, addCount: 2 },
  deterministicValidation: { operation: 'addition', expectedAnswer: 5 }
};
const dragDropVariant = practiceBlueprint(adminDragDrop.levelId, { version: 1, seed: 777, levelId: adminDragDrop.levelId }, adminDragDrop);
assert.equal(dragDropVariant.deterministicValidation.expectedAnswer, dragDropVariant.gameplayData.initialCount + dragDropVariant.gameplayData.addCount);
console.log('PASS: Admin drag drop preserves mathematical consistency.');

// 4. Extensible Fallback for Unknown / Future Mechanic
const futureMechanic = {
  levelId: 'gm_future_game',
  mechanicType: 'future_geometry_vr',
  gameplayData: { customField: 123 },
  deterministicValidation: { expectedAnswer: 123 }
};
const fallbackVariant = practiceBlueprint(futureMechanic.levelId, { version: 1, seed: 888, levelId: futureMechanic.levelId }, futureMechanic);
assert.equal(fallbackVariant.mechanicType, 'future_geometry_vr', 'Fallback must return blueprint gracefully without crashing');
console.log('PASS: Extensible fallback handles future mechanics without crashing.');

console.log('ALL UNIVERSAL PRACTICE ENGINE TESTS PASSED 100%!');
