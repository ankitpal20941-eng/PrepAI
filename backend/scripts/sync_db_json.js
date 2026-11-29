const fs = require('fs');
const path = require('path');
const { DEFAULT_EXAMS, DEFAULT_TESTS } = require('../data/defaultMockTests.js');
const { OFFICIAL_EXAM_PATTERNS } = require('../data/examPatterns.js');

const dbPath = path.join(__dirname, '../db.json');
if (fs.existsSync(dbPath)) {
  const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  db.exams = DEFAULT_EXAMS;
  db.tests = DEFAULT_TESTS;
  db.examPatterns = OFFICIAL_EXAM_PATTERNS;
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8');
  console.log(`Successfully synced db.json! Exams=${db.exams.length}, Tests=${db.tests.length}, Patterns=${db.examPatterns.length}`);
}
