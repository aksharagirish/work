import assert from 'node:assert/strict';
import {
  calculateRegistrationFee,
  mapCategoryToDay3SubCategory,
  type Day3SubCategory,
  type ParticipantCategory,
  type RegistrationType,
} from './src/lib/registrationConfig';

// Verification test suite for all exact brochure fee combinations
const REGULAR_CASES: Array<[ParticipantCategory, RegistrationType, number]> = [
  ['Faculty / Industrialists', 'Workshop Only', 1500],
  ['Faculty / Industrialists', 'Conference Only', 3500],
  ['Faculty / Industrialists', 'Both Workshop and Conference', 4500],
  ['Full Time Research Scholars', 'Workshop Only', 1000],
  ['Full Time Research Scholars', 'Conference Only', 2500],
  ['Full Time Research Scholars', 'Both Workshop and Conference', 3000],
  ['Part Time Research Scholars', 'Workshop Only', 1250],
  ['Part Time Research Scholars', 'Conference Only', 3000],
  ['Part Time Research Scholars', 'Both Workshop and Conference', 3750],
  ['Students', 'Workshop Only', 500],
  ['Students', 'Conference Only', 1500],
  ['Students', 'Both Workshop and Conference', 1500],
];

for (const [category, type, expected] of REGULAR_CASES) {
  const actual = calculateRegistrationFee(category, type);
  assert.equal(actual, expected, `${category} | ${type} expected ${expected}, got ${actual}`);
}

const DAY3_CASES: Array<[Day3SubCategory, number]> = [
  ['Students', 500],
  ['Researchers (PhD / Post-Doctoral Scholars)', 750],
  ['Faculty / Industry Delegates', 1000],
];

for (const [sub, expected] of DAY3_CASES) {
  const actual = calculateRegistrationFee(
    'Students',
    'Day 3 Exclusive Industry Session Pass',
    sub
  );
  assert.equal(actual, expected, `Day 3 | ${sub} expected ${expected}, got ${actual}`);
}

assert.equal(mapCategoryToDay3SubCategory('Students'), 'Students');
assert.equal(
  mapCategoryToDay3SubCategory('Full Time Research Scholars'),
  'Researchers (PhD / Post-Doctoral Scholars)'
);
assert.equal(
  mapCategoryToDay3SubCategory('Part Time Research Scholars'),
  'Researchers (PhD / Post-Doctoral Scholars)'
);
assert.equal(
  mapCategoryToDay3SubCategory('Faculty / Industrialists'),
  'Faculty / Industry Delegates'
);

console.log(`PASS: All ${REGULAR_CASES.length + DAY3_CASES.length} brochure fee combinations verified.`);
