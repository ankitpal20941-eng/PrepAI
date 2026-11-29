const express = require('express');
const router = express.Router();
const {
  getExams,
  getTests,
  getTestById,
  startTestAttempt,
  saveTestProgress,
  submitTestAttempt,
  getUserTestHistory,
  getUserAnalyticsOverview,
  aiTutorChat,
  evaluateInterviewTurn,
  getInterviewTracks,
  runCodingSandbox,
  analyzeResume,
  getAdminMetrics,
  addQuestionToBank,
  createExam
} = require('../controllers/prepAIController');
const auth = require('../middleware/auth');

// Public or Protected Exam & Test Routes
router.get('/exams', getExams);
router.post('/exams', auth, createExam);

router.get('/tests', getTests);
router.get('/tests/history', auth, getUserTestHistory);
router.get('/analytics/overview', auth, getUserAnalyticsOverview);
router.get('/tests/:id', getTestById);

// Attempt lifecycle routes (Strict daily quota enforcement)
router.post('/tests/:id/start', auth, startTestAttempt);
router.post('/tests/start', auth, startTestAttempt);
router.post('/tests/attempts/:attemptId/save-progress', auth, saveTestProgress);
router.post('/tests/submit', auth, submitTestAttempt);

// AI & Learning Tools
router.post('/tutor/chat', auth, aiTutorChat);
router.get('/interview/tracks', getInterviewTracks);
router.post('/interview/evaluate', auth, evaluateInterviewTurn);
router.post('/coding/run', auth, runCodingSandbox);
router.post('/resume/analyze', auth, analyzeResume);

// Admin & Content Reviewer Tools
router.get('/admin/metrics', auth, getAdminMetrics);
router.post('/content/question', auth, addQuestionToBank);

module.exports = router;
