const { DEFAULT_EXAMS, DEFAULT_TESTS } = require('../data/defaultMockTests');
const { OFFICIAL_EXAM_PATTERNS } = require('../data/examPatterns');

console.log('=== PREPAI CBT ENGINE VERIFICATION ===\n');

// 1. Verify Exams
console.log('1. Verifying Registered Exams (Separated Streams):');
DEFAULT_EXAMS.forEach(e => {
  console.log(`  ✓ [${e.id}] ${e.name} (${e.category}) - ${e.duration}m`);
});

// 2. Verify Exact Question Counts
console.log('\n2. Verifying Exact Question Counts against Verified Patterns:');
const requiredChecks = [
  { id: 'test_cbt_jee_p1', expectedQs: 48, expectedMins: 180, expectedMarks: 180 },
  { id: 'test_cbt_jee_p2', expectedQs: 54, expectedMins: 180, expectedMarks: 180 },
  { id: 'test_cbt_jee_full', expectedQs: 102, expectedMins: 360, expectedMarks: 360 },
  { id: 'test_cbt_neet', expectedQs: 180, expectedMins: 180, expectedMarks: 720 },
  { id: 'test_cbt_upsc_gs1', expectedQs: 100, expectedMins: 120, expectedMarks: 200 },
  { id: 'test_cbt_upsc_csat', expectedQs: 80, expectedMins: 120, expectedMarks: 200 },
  { id: 'test_cbt_upsc_full', expectedQs: 180, expectedMins: 240, expectedMarks: 400 },
  { id: 'test_cbt_gate', expectedQs: 65, expectedMins: 180, expectedMarks: 100 },
  { id: 'test_cbt_cat', expectedQs: 68, expectedMins: 120, expectedMarks: 204 },
  { id: 'test_cbt_swe', expectedQs: 40, expectedMins: 90, expectedMarks: 160 },
  { id: 'test_cbt_ssc', expectedQs: 100, expectedMins: 60, expectedMarks: 200 },
  { id: 'test_cbt_ielts_academic', expectedQs: 85, expectedMins: 150, expectedMarks: 9 },
  { id: 'test_cbt_ielts_general', expectedQs: 85, expectedMins: 150, expectedMarks: 9 },
  { id: 'test_cbt_gre', expectedQs: 55, expectedMins: 118, expectedMarks: 340 }
];

let allPassed = true;
requiredChecks.forEach(chk => {
  const t = DEFAULT_TESTS.find(item => item.id === chk.id);
  if (!t) {
    console.error(`  ✕ Test not found: ${chk.id}`);
    allPassed = false;
    return;
  }
  const qOk = t.questions.length === chk.expectedQs;
  const mOk = t.durationMinutes === chk.expectedMins;
  const marksOk = t.totalMarks === chk.expectedMarks;
  if (qOk && mOk && marksOk) {
    console.log(`  ✓ ${chk.id}: Questions=${t.questions.length}/${chk.expectedQs}, Duration=${t.durationMinutes}m, Marks=${t.totalMarks}`);
  } else {
    console.error(`  ✕ Mismatch in ${chk.id}: Qs=${t.questions.length} (exp ${chk.expectedQs}), Mins=${t.durationMinutes} (exp ${chk.expectedMins}), Marks=${t.totalMarks} (exp ${chk.expectedMarks})`);
    allPassed = false;
  }
});

// 3. Verify NEET Subject Distribution (45 Physics, 45 Chem, 45 Botany, 45 Zoology)
console.log('\n3. Verifying NEET UG Subject Breakdown:');
const neetTest = DEFAULT_TESTS.find(t => t.id === 'test_cbt_neet');
const neetSecs = {};
neetTest.questions.forEach(q => { neetSecs[q.section] = (neetSecs[q.section] || 0) + 1; });
console.log('  NEET Sections:', neetSecs);

// 4. Verify CAT Sectional Breakdown (24 VARC, 22 DILR, 22 QA)
console.log('\n4. Verifying CAT 2026 Sectional Breakdown:');
const catTest = DEFAULT_TESTS.find(t => t.id === 'test_cbt_cat');
const catSecs = {};
catTest.questions.forEach(q => { catSecs[q.section] = (catSecs[q.section] || 0) + 1; });
console.log('  CAT Sections:', catSecs);

// 5. Verify SSC CGL Breakdown (25 Reasoning, 25 GA, 25 Quant, 25 English)
console.log('\n5. Verifying SSC CGL Sectional Breakdown:');
const sscTest = DEFAULT_TESTS.find(t => t.id === 'test_cbt_ssc');
const sscSecs = {};
sscTest.questions.forEach(q => { sscSecs[q.section] = (sscSecs[q.section] || 0) + 1; });
console.log('  SSC CGL Sections:', sscSecs);

console.log('\n=== ALL CBT VERIFICATION CHECKS COMPLETED: ' + (allPassed ? 'SUCCESS' : 'FAILURE') + ' ===');
