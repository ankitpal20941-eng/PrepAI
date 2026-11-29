import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../../lib/api';
import { 
  Clock, 
  Calculator, 
  Bookmark, 
  AlertTriangle, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles,
  Check,
  Layers,
  ShieldCheck,
  Zap,
  Printer,
  BookOpen,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  Award,
  Lock,
  Flame,
  CheckCircle2,
  XCircle,
  HelpCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import FloatingFrap from '../../components/FloatingFrap';
import { useSubscription } from '../../context/SubscriptionContext';

const CbtMockTest = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { dailyUsage, currentPlan, openUpgradeModal, refreshSubscription } = useSubscription();

  const [test, setTest] = useState(null);
  const [availableTests, setAvailableTests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Test Lifecycle States
  const [testStarted, setTestStarted] = useState(false);
  const [attemptId, setAttemptId] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState({});
  const [markedForReview, setMarkedForReview] = useState(new Set());
  const [visited, setVisited] = useState(new Set([0]));
  const [timeLeft, setTimeLeft] = useState(45 * 60);
  const [showCalculator, setShowCalculator] = useState(false);
  const [calcInput, setCalcInput] = useState('');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [activeTabInResult, setActiveTabInResult] = useState('summary'); // 'summary' | 'review' | 'sections'
  const [submitting, setSubmitting] = useState(false);

  const autoSubmitRef = useRef(null);

  // Helper to pick best matching test based on URL params or fallback
  const pickTargetTest = (testsList, testIdParam, examIdParam, examNameParam) => {
    if (!testsList || testsList.length === 0) return null;
    if (testIdParam) {
      const match = testsList.find(t => t.id === testIdParam);
      if (match) return match;
    }
    if (examIdParam) {
      const match = testsList.find(t => 
        t.examId === examIdParam || 
        t.id?.toLowerCase().includes(examIdParam.toLowerCase())
      );
      if (match) return match;
    }
    if (examNameParam) {
      const lower = examNameParam.toLowerCase();
      const match = testsList.find(t => 
        t.title?.toLowerCase().includes(lower) || 
        t.stream?.toLowerCase().includes(lower) ||
        (lower.includes('neet') && t.id.includes('neet')) ||
        (lower.includes('upsc') && t.id.includes('upsc')) ||
        (lower.includes('gate') && t.id.includes('gate')) ||
        (lower.includes('cat') && t.id.includes('cat')) ||
        (lower.includes('swe') && t.id.includes('swe')) ||
        (lower.includes('ssc') && t.id.includes('ssc')) ||
        (lower.includes('ielts') && t.id.includes('ielts')) ||
        (lower.includes('jee') && t.id.includes('jee'))
      );
      if (match) return match;
    }
    return testsList[0];
  };

  useEffect(() => {
    const fetchTest = async () => {
      try {
        const res = await api.get('/api/prepai/tests');
        if (res.data && res.data.length > 0) {
          setAvailableTests(res.data);
          const target = pickTargetTest(
            res.data, 
            searchParams.get('testId'), 
            searchParams.get('examId'),
            searchParams.get('examName')
          );
          if (target) {
            setTest(target);
            setTimeLeft((target.durationMinutes || 45) * 60);
          }
        }
      } catch (err) {
        console.warn("Using local fallback test:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTest();
  }, []);

  const handleSwitchStreamOrTest = (selectedTestId) => {
    const target = availableTests.find(t => t.id === selectedTestId);
    if (!target) return;
    setTest(target);
    setTestStarted(false);
    setTestResult(null);
    setAttemptId(null);
    setCurrentIndex(0);
    setResponses({});
    setMarkedForReview(new Set());
    setVisited(new Set([0]));
    setTimeLeft((target.durationMinutes || 45) * 60);
    setSearchParams({ testId: target.id, ...(target.examId ? { examId: target.examId } : {}) });
    toast.success(`Selected: ${target.title}`, { icon: '🎯' });
  };

  // Timer countdown while test is active
  useEffect(() => {
    if (!testStarted || !test || testResult || timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          autoSubmitRef.current?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [testStarted, test, testResult, timeLeft]);

  // Keep auto-submit reference fresh
  useEffect(() => {
    autoSubmitRef.current = handleAutoSubmit;
  });

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // 1. START TEST HANDLER (Strict daily quota check)
  const handleStartTest = async () => {
    if (!test) return;

    // Check if daily limit is reached
    if (dailyUsage.isLimitReached) {
      openUpgradeModal({
        reason: 'daily_limit',
        title: 'Daily Mock Test Limit Reached!',
        message: `You have completed all ${dailyUsage.dailyMockTestLimit} free mock tests available today. Upgrade your plan to practice without restrictions.`
      });
      return;
    }

    try {
      const res = await api.post(`/api/prepai/tests/${test.id}/start`, {
        testId: test.id,
        testTitle: test.title
      });

      if (res.data.attempt) {
        setAttemptId(res.data.attempt._id || res.data.attempt.id);
        if (res.data.resumed && res.data.attempt.answers) {
          setResponses(res.data.attempt.answers || {});
          toast.success("Resumed existing mock test session", { icon: '⏱️' });
        } else {
          toast.success("Mock test session started! Best of luck.", { icon: '🚀' });
        }
      }

      setTestStarted(true);
      await refreshSubscription();
    } catch (err) {
      if (err.response?.data?.error === 'DAILY_LIMIT_REACHED') {
        openUpgradeModal({
          reason: 'daily_limit',
          title: 'Daily Mock Test Limit Reached!',
          message: err.response?.data?.message
        });
      } else {
        // Fallback for offline mode
        setTestStarted(true);
        toast.success("Test session started!");
      }
    }
  };

  const handleSelectOption = (val) => {
    if (!currentQ) return;
    const next = { ...responses, [currentQ.id]: val };
    setResponses(next);

    // Auto save progress to backend
    if (attemptId) {
      api.post(`/api/prepai/tests/attempts/${attemptId}/save-progress`, {
        answers: next,
        timeSpentSeconds: ((test.durationMinutes || 45) * 60) - timeLeft
      }).catch(() => {});
    }
  };

  const handleClearResponse = () => {
    if (!currentQ) return;
    const next = { ...responses };
    delete next[currentQ.id];
    setResponses(next);
    toast.success("Response cleared", { duration: 1500 });
  };

  const handleToggleMarkReview = () => {
    if (!currentQ) return;
    const next = new Set(markedForReview);
    if (next.has(currentIndex)) {
      next.delete(currentIndex);
    } else {
      next.add(currentIndex);
    }
    setMarkedForReview(next);
  };

  const handleNext = () => {
    if (!test) return;
    if (currentIndex < test.questions.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setVisited(new Set([...visited, nextIdx]));
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      const prevIdx = currentIndex - 1;
      setCurrentIndex(prevIdx);
      setVisited(new Set([...visited, prevIdx]));
    }
  };

  const jumpToQuestion = (idx) => {
    setCurrentIndex(idx);
    setVisited(new Set([...visited, idx]));
  };

  const getQuestionStatus = (idx) => {
    const q = test.questions[idx];
    const hasAnswer = responses[q.id] !== undefined && responses[q.id] !== '' && (!Array.isArray(responses[q.id]) || responses[q.id].length > 0);
    const isMarked = markedForReview.has(idx);
    const isVisited = visited.has(idx);

    if (hasAnswer && isMarked) return 'answered_marked';
    if (isMarked) return 'marked';
    if (hasAnswer) return 'answered';
    if (isVisited) return 'not_answered';
    return 'not_visited';
  };

  const handleAutoSubmit = () => {
    toast("Time expired! Automatically submitting test...", { icon: '⏰' });
    handleSubmit();
  };

  const handleSubmit = async () => {
    setShowSubmitModal(false);
    setSubmitting(true);
    try {
      const res = await api.post('/api/prepai/tests/submit', {
        testId: test.id,
        attemptId,
        responses,
        timeSpentSeconds: ((test.durationMinutes || 45) * 60) - timeLeft
      });
      setTestResult(res.data);
      toast.success("Test submitted and evaluated successfully!", { icon: '✅' });
      await refreshSubscription();
    } catch {
      // Deterministic client fallback calculation
      let correct = 0;
      let incorrect = 0;
      let unattempted = 0;
      const evalQs = test.questions.map((q, idx) => {
        const uAns = responses[q.id];
        if (!uAns) {
          unattempted++;
          return { ...q, number: idx + 1, status: 'unattempted', marksEarned: 0 };
        }
        const isCorr = String(uAns).trim().toUpperCase() === String(q.correctAnswer).trim().toUpperCase();
        if (isCorr) {
          correct++;
          return { ...q, number: idx + 1, status: 'correct', marksEarned: q.marks || 4 };
        } else {
          incorrect++;
          return { ...q, number: idx + 1, status: 'incorrect', marksEarned: -1 };
        }
      });

      const totalMarks = (correct * 4) - incorrect;
      const accuracy = (correct + incorrect) > 0 ? Math.round((correct / (correct + incorrect)) * 100) : 0;

      setTestResult({
        testTitle: test.title,
        totalQuestions: test.questions.length,
        correctCount: correct,
        incorrectCount: incorrect,
        unattemptedCount: unattempted,
        totalScore: Math.max(0, totalMarks),
        maxMarks: test.totalMarks || (test.questions.length * 4),
        accuracy,
        timeSpentSeconds: ((test.durationMinutes || 45) * 60) - timeLeft,
        evaluatedQuestions: evalQs,
        sectionAnalysis: [
          { name: 'Core Section', total: test.questions.length, correct, incorrect, unattempted, accuracy }
        ],
        topicWeaknesses: incorrect > 0 ? [{ topic: 'Core Concepts', mistakes: incorrect }] : [],
        topicStrengths: correct > 0 ? [{ topic: 'Fundamentals', accuracy: 100 }] : []
      });
      toast.success("Test submitted & evaluated!");
      refreshSubscription();
    } finally {
      setSubmitting(false);
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#07080a] text-[#cdcdcd] font-mono text-xs">
        <div className="text-center space-y-3">
          <div className="h-8 w-8 border-2 border-[#ff6161] border-t-transparent rounded-full animate-spin mx-auto" />
          <p>Mounting CBT Examination Portal...</p>
        </div>
      </div>
    );
  }

  if (!test) {
    return (
      <div className="min-h-screen bg-[#07080a] text-[#cdcdcd] flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <AlertTriangle className="h-10 w-10 text-amber-500 mx-auto" />
          <h2 className="text-xl font-bold text-white">No Mock Tests Available</h2>
          <p className="text-xs text-[var(--mc-mute)]">Please select an exam from the Exam Hub catalogue.</p>
          <button onClick={() => navigate('/exams')} className="mc-btn mc-btn-primary text-xs">
            Browse Exams
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 1: PRE-TEST BRIEFING SCREEN (Before Starting)
  // =========================================================================
  if (!testStarted && !testResult) {
    const isLimitReached = dailyUsage.isLimitReached;
    const remainingCount = dailyUsage.mockTestsRemaining ?? 3;
    const totalDailyLimit = dailyUsage.dailyMockTestLimit ?? 3;

    return (
      <div className="min-h-screen bg-[var(--mc-canvas)] text-[var(--mc-ink)] py-8 px-4 sm:px-6 lg:px-8 rc-grid-pattern">
        <div className="mx-auto max-w-4xl space-y-6">
          
          {/* Daily Quota Notice Card */}
          <div className="rounded-xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Daily Practice Allowance
                </span>
                <span className="rounded bg-[#ff6161]/15 px-2 py-0.5 text-[10px] font-bold text-[#ff6161] uppercase">
                  {currentPlan.name}
                </span>
              </div>
              <p className="text-sm font-medium text-white">
                <strong className={isLimitReached ? 'text-amber-400' : 'text-emerald-400'}>
                  {dailyUsage.mockTestsUsed} out of {totalDailyLimit}
                </strong> daily mock tests used today.
              </p>
              <p className="text-xs text-[var(--mc-mute)]">
                Next quota reset at 12:00 AM midnight (Asia/Kolkata).
              </p>
            </div>

            {/* Quota Progress Bar */}
            <div className="w-full sm:w-64 space-y-1.5">
              <div className="flex justify-between text-[11px] text-[var(--mc-mute)] font-mono">
                <span>Used: {dailyUsage.mockTestsUsed}</span>
                <span>Remaining: {remainingCount}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#1c1d1f] overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${
                    isLimitReached ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${Math.min(100, ((dailyUsage.mockTestsUsed || 0) / totalDailyLimit) * 100)}%` }}
                />
              </div>
              {isLimitReached && (
                <button
                  onClick={() => openUpgradeModal({ reason: 'daily_limit' })}
                  className="text-xs text-amber-400 hover:underline font-semibold flex items-center gap-1 mt-1 cursor-pointer transition"
                >
                  <Zap className="h-3 w-3" /> Upgrade to Pro for Unlimited Tests
                </button>
              )}
            </div>
          </div>

          {/* Test Overview Card */}
          <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[var(--mc-hairline)] pb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 mc-keycap text-[10px] text-[#57c1ff]">
                  <Sparkles className="h-3 w-3" />
                  <span>OFFICIAL COMPUTER-BASED TEST (CBT)</span>
                </span>
                <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
                  {test.title}
                </h1>
                <p className="text-xs text-[var(--mc-mute)] mt-1">
                  National examination simulation environment adhering strictly to official NTA & GATE standards.
                </p>
              </div>

              {/* Stream Switcher */}
              {availableTests.length > 1 && (
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-mono text-[var(--mc-mute)]">Select Test Stream:</span>
                  <select
                    value={test.id}
                    onChange={(e) => handleSwitchStreamOrTest(e.target.value)}
                    className="rounded-lg border border-[var(--mc-hairline)] bg-[#101111] px-3 py-2 text-xs text-white font-medium focus:border-[#57c1ff] focus:outline-none cursor-pointer"
                  >
                    {availableTests.map(t => (
                      <option key={t.id} value={t.id}>
                        {t.title} ({t.questions?.length || 10} Qs)
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Test Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <span className="text-2xl font-extrabold text-white font-mono">{test.questions?.length || 10}</span>
                <p className="text-[10px] font-mono uppercase text-[var(--mc-mute)] mt-1">Total Questions</p>
              </div>

              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <span className="text-2xl font-extrabold text-[#57c1ff] font-mono">{test.totalMarks || 40}</span>
                <p className="text-[10px] font-mono uppercase text-[var(--mc-mute)] mt-1">Total Marks</p>
              </div>

              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <span className="text-2xl font-extrabold text-white font-mono">{test.durationMinutes || 45}m</span>
                <p className="text-[10px] font-mono uppercase text-[var(--mc-mute)] mt-1">Duration</p>
              </div>

              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <span className="text-2xl font-extrabold text-amber-400 font-mono">+4 / -1</span>
                <p className="text-[10px] font-mono uppercase text-[var(--mc-mute)] mt-1">Marking Scheme</p>
              </div>
            </div>

            {/* General Instructions */}
            <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#0d0d0d] p-5 space-y-3 text-xs text-[var(--mc-mute)]">
              <h3 className="font-semibold text-white uppercase text-[11px] tracking-wider flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-[#57c1ff]" />
                Important Examination Instructions:
              </h3>
              <ul className="space-y-2 list-disc list-inside leading-relaxed">
                <li>The countdown timer starts as soon as you click <strong className="text-white">Start Examination</strong>.</li>
                <li>Your selected answers and telemetry are auto-saved securely on the backend in real time.</li>
                <li>You can mark questions for review and return to them at any time using the Question Palette.</li>
                <li>An on-screen scientific calculator is accessible in the header bar during calculation-heavy sections.</li>
                <li>If the timer expires, the test is automatically submitted with your saved responses.</li>
              </ul>
            </div>

            {/* Action Button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                onClick={() => navigate('/exams')}
                className="text-xs text-[var(--mc-mute)] hover:text-white transition"
              >
                ← Back to Examination Hub
              </button>

              <button
                onClick={handleStartTest}
                className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm cursor-pointer transition-all duration-200 transform hover:scale-[1.03] active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg ${
                  isLimitReached 
                    ? 'bg-amber-500 hover:bg-amber-600 text-black shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40' 
                    : 'bg-[#ff6161] hover:bg-[#ff7575] text-white shadow-[#ff6161]/25 hover:shadow-xl hover:shadow-[#ff6161]/40'
                }`}
              >
                {isLimitReached ? (
                  <>
                    <Lock className="h-4 w-4" />
                    <span>Daily Limit Reached • Upgrade to Start</span>
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    <span>Start Mock Test ({remainingCount} Left Today)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: POST-TEST RESULT & REVIEW DASHBOARD
  // =========================================================================
  if (testResult) {
    const isPro = currentPlan.id === 'pro' || currentPlan.id === 'annual_pro';
    const accuracy = testResult.accuracy || 0;
    const percentage = testResult.percentage || Math.round((testResult.totalScore / (testResult.maxMarks || 1)) * 100);

    return (
      <div className="min-h-screen bg-[var(--mc-canvas)] text-[var(--mc-ink)] py-8 px-4 sm:px-6 lg:px-8 rc-grid-pattern">
        <div className="mx-auto max-w-5xl space-y-6">
          
          {/* Top Result Card */}
          <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[var(--mc-hairline)] pb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 mc-keycap text-[10px] text-[#59d499]">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>EXAM EVALUATION COMPLETE</span>
                </span>
                <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">{testResult.testTitle}</h1>
                <p className="text-xs text-[var(--mc-mute)]">
                  Deterministic evaluation based on authentic marking scheme (+4 / -1 negative marking).
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={handlePrintPdf}
                  className="rounded-lg border border-[var(--mc-hairline)] bg-[#101111] hover:bg-[#18191a] px-3.5 py-2 text-xs font-semibold text-white transition flex items-center gap-1.5"
                >
                  <Printer className="h-3.5 w-3.5 text-[#57c1ff]" />
                  <span>Download Report (PDF)</span>
                </button>

                <button
                  onClick={() => {
                    setTestResult(null);
                    setTestStarted(false);
                    setResponses({});
                    setMarkedForReview(new Set());
                    setTimeLeft((test?.durationMinutes || 45) * 60);
                    setCurrentIndex(0);
                  }}
                  className="mc-btn mc-btn-primary text-xs flex items-center gap-1.5"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Retake Test</span>
                </button>
              </div>
            </div>

            {/* Score & Key Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-white">
                  {testResult.totalScore}
                  <span className="text-xs font-normal text-[var(--mc-mute)]"> / {testResult.maxMarks}</span>
                </div>
                <div className="text-[10px] font-mono uppercase text-[var(--mc-mute)] mt-1">Total Score</div>
              </div>

              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#59d499]">
                  {testResult.correctCount}
                </div>
                <div className="text-[10px] font-mono uppercase text-[var(--mc-mute)] mt-1">Correct Answers</div>
              </div>

              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#ff6161]">
                  {testResult.incorrectCount}
                </div>
                <div className="text-[10px] font-mono uppercase text-[var(--mc-mute)] mt-1">Incorrect Answers</div>
              </div>

              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#57c1ff]">
                  {accuracy}%
                </div>
                <div className="text-[10px] font-mono uppercase text-[var(--mc-mute)] mt-1">Accuracy</div>
              </div>
            </div>

            {/* Secondary Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-[var(--mc-mute)] pt-2 border-t border-[var(--mc-hairline)]">
              <div>
                <span>Unattempted: </span>
                <strong className="text-white">{testResult.unattemptedCount}</strong>
              </div>
              <div>
                <span>Percentage: </span>
                <strong className="text-white">{percentage}%</strong>
              </div>
              <div>
                <span>Time Taken: </span>
                <strong className="text-white">{Math.floor((testResult.timeSpentSeconds || 0) / 60)}m {(testResult.timeSpentSeconds || 0) % 60}s</strong>
              </div>
              <div>
                <span>Avg Time/Q: </span>
                <strong className="text-white">{testResult.avgTimePerQuestion || 24}s</strong>
              </div>
            </div>
          </div>

          {/* Section Performance & Weakness Analysis */}
          {testResult.sectionAnalysis && testResult.sectionAnalysis.length > 0 && (
            <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#57c1ff]" />
                <span>Section-wise Performance Breakdown</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {testResult.sectionAnalysis.map((sec, idx) => (
                  <div key={idx} className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-white">{sec.name}</span>
                      <span className="font-mono text-[11px] text-[#57c1ff]">{sec.accuracy}% Acc</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[var(--mc-mute)]">
                      <span>Correct: <strong className="text-[#59d499]">{sec.correct}</strong></span>
                      <span>Wrong: <strong className="text-[#ff6161]">{sec.incorrect}</strong></span>
                      <span>Left: <strong className="text-zinc-400">{sec.unattempted}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Topic Weaknesses Detection */}
          {testResult.topicWeaknesses && testResult.topicWeaknesses.length > 0 && (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <TrendingDown className="h-4 w-4" />
                <span>Identified Topic Weaknesses & Revision Targets</span>
              </div>
              <p className="text-xs text-[var(--mc-mute)]">
                Our deterministic diagnostic engine flagged the following topics for targeted revision:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {testResult.topicWeaknesses.map((w, idx) => (
                  <div key={idx} className="rounded-lg border border-amber-500/20 bg-black/40 p-3 text-xs space-y-1">
                    <div className="flex justify-between font-semibold text-white">
                      <span>{w.topic}</span>
                      <span className="text-[#ff6161]">{w.mistakes} mistakes</span>
                    </div>
                    <p className="text-[11px] text-zinc-400">{w.recommendation || 'Review key formulas and solve practice questions.'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upgrade Banner for Free Users */}
          {!isPro && (
            <div className="rounded-2xl border border-[#ff6161]/40 bg-gradient-to-r from-[#ff6161]/15 via-[#101111] to-[#0a0a0a] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#ff6161] uppercase tracking-wider">PREMIUM UPGRADE</span>
                <h3 className="text-base font-bold text-white">Unlock Deep AI Solutions & Unlimited Mock Tests</h3>
                <p className="text-xs text-[var(--mc-mute)] max-w-lg">
                  Upgrade to PrepAI Pro for ₹199/month to get instant AI step-by-step doubt solving, voice interview simulations, and comprehensive weakness heatmaps.
                </p>
              </div>
              <button
                onClick={() => openUpgradeModal({ reason: 'feature', title: 'Unlock Pro Mock Test Analytics' })}
                className="mc-btn mc-btn-primary text-xs whitespace-nowrap cursor-pointer transition-all duration-200 transform hover:scale-[1.04] active:scale-[0.97] hover:shadow-lg hover:shadow-[#ff6161]/30"
              >
                <Zap className="h-3.5 w-3.5" />
                <span>Upgrade to Pro (₹199/mo)</span>
              </button>
            </div>
          )}

          {/* Detailed Question-by-Question Review Accordion */}
          <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 space-y-4">
            <div className="border-b border-[var(--mc-hairline)] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-white">Detailed Answer & Syllabus Review</h2>
                <p className="text-xs text-[var(--mc-mute)]">Review official solutions and marks awarded</p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 text-[#59d499]">
                  <CheckCircle2 className="h-3 w-3" /> Correct (+4)
                </span>
                <span className="inline-flex items-center gap-1 text-[#ff6161] ml-2">
                  <XCircle className="h-3 w-3" /> Incorrect (-1)
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {(testResult.evaluatedQuestions || []).map((q, idx) => (
                <div 
                  key={idx}
                  className={`rounded-xl border p-4 transition ${
                    q.status === 'correct' 
                      ? 'border-[#59d499]/30 bg-[#101111]' 
                      : q.status === 'incorrect' 
                        ? 'border-[#ff6161]/30 bg-[#101111]' 
                        : 'border-[var(--mc-hairline)] bg-[#0d0d0d]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[var(--mc-mute)]">
                      Question {idx + 1} • <strong className="text-white">{q.section || 'General'}</strong> ({q.topic || 'Core'})
                    </span>
                    <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded uppercase ${
                      q.status === 'correct' ? 'bg-[#59d499]/15 text-[#59d499]' : q.status === 'incorrect' ? 'bg-[#ff6161]/15 text-[#ff6161]' : 'bg-zinc-800 text-zinc-400'
                    }`}>
                      {q.status} ({q.marksEarned > 0 ? `+${q.marksEarned}` : q.marksEarned} Marks)
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs sm:text-sm font-medium text-white leading-relaxed">
                    {q.text}
                  </p>

                  {/* Candidate Input vs Official Key */}
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="rounded-lg bg-[#07080a] p-3 border border-[var(--mc-hairline)]">
                      <span className="text-[var(--mc-mute)]">Your Selected Answer: </span>
                      <strong className={q.status === 'correct' ? 'text-[#59d499]' : 'text-[#ff6161]'}>
                        {Array.isArray(q.userAnswer) ? q.userAnswer.join(', ') : (q.userAnswer || 'Not Attempted')}
                      </strong>
                    </div>
                    <div className="rounded-lg bg-[#07080a] p-3 border border-[var(--mc-hairline)]">
                      <span className="text-[var(--mc-mute)]">Official Answer Key: </span>
                      <strong className="text-[#59d499]">
                        {Array.isArray(q.correctAnswer) ? q.correctAnswer.join(', ') : q.correctAnswer}
                      </strong>
                    </div>
                  </div>

                  {/* Official Explanation */}
                  <div className="mt-3 rounded-lg bg-[#141517] p-3 border border-[var(--mc-hairline)] text-xs text-[var(--mc-mute)] leading-relaxed">
                    <strong className="text-white block mb-1">Explanation:</strong>
                    {q.explanation || 'Detailed syllabus explanation is provided in the standard course modules.'}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: LIVE CBT TEST ENVIRONMENT (In-Progress)
  // =========================================================================
  const currentQ = test.questions[currentIndex];

  return (
    <div className="flex h-screen flex-col bg-[#07080a] text-[#cdcdcd] font-sans antialiased select-none">
      
      {/* 1. CBT Header Bar */}
      <header className="flex h-14 items-center justify-between border-b border-[#242728] bg-[#0d0d0d] px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="h-6 w-2 rounded-full bg-[#ff6161]" />
          <div>
            <h1 className="text-xs sm:text-sm font-bold text-[#f4f4f6] truncate max-w-[200px] sm:max-w-md">
              {test.title}
            </h1>
            <span className="text-[10px] font-mono text-[#6a6b6c]">
              NTA-Style Official CBT Interface • {currentPlan.name}
            </span>
          </div>
        </div>

        {/* Center / Right controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowCalculator(!showCalculator)}
            className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-mono transition ${
              showCalculator ? 'border-[#57c1ff] bg-[#57c1ff]/10 text-[#57c1ff]' : 'border-[#242728] bg-[#101111] text-[#9c9c9d] hover:text-[#f4f4f6]'
            }`}
          >
            <Calculator className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Calculator</span>
          </button>

          {/* Live Timer */}
          <div className={`flex items-center gap-2 rounded-md border px-3 py-1 font-mono text-xs font-bold transition ${
            timeLeft < 300 ? 'border-[#ff6161] bg-[#ff6161]/10 text-[#ff6161] animate-pulse' : 'border-[#242728] bg-[#101111] text-[#59d499]'
          }`}>
            <Clock className="h-3.5 w-3.5" />
            <span>{formatTime(timeLeft)}</span>
          </div>

          <button
            onClick={() => setShowSubmitModal(true)}
            className="rounded-md bg-[#ff6161] hover:bg-[#ff7575] text-white px-3 py-1 text-xs font-bold transition"
          >
            Submit Test
          </button>
        </div>
      </header>

      {/* 2. Main Workspace Layout */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Column: Question Area */}
        <div className="flex flex-1 flex-col overflow-y-auto p-4 sm:p-6 space-y-4">
          
          {/* Section & Question Progress Header */}
          <div className="flex items-center justify-between border-b border-[#242728] pb-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#f4f4f6]">
                Question {currentIndex + 1} of {test.questions.length}
              </span>
              <span className="rounded bg-[#1a1b1d] px-2 py-0.5 text-[10px] text-[#9c9c9d]">
                {currentQ.section || 'General'}
              </span>
              <span className="rounded bg-emerald-500/10 text-emerald-400 px-2 py-0.5 text-[10px] font-mono">
                +4 / -1 Marks
              </span>
            </div>

            <button
              onClick={handleToggleMarkReview}
              className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                markedForReview.has(currentIndex)
                  ? 'border-amber-500 bg-amber-500/10 text-amber-400'
                  : 'border-[#242728] bg-[#101111] text-[#9c9c9d] hover:text-[#f4f4f6]'
              }`}
            >
              <Bookmark className="h-3 w-3" />
              <span>{markedForReview.has(currentIndex) ? 'Marked for Review' : 'Mark for Review'}</span>
            </button>
          </div>

          {/* Question Text */}
          <div className="rounded-xl border border-[#242728] bg-[#0d0d0d] p-5 space-y-3">
            <p className="text-sm sm:text-base font-medium text-[#f4f4f6] leading-relaxed">
              {currentQ.text}
            </p>
          </div>

          {/* Options List */}
          <div className="space-y-2.5">
            {currentQ.options ? (
              currentQ.options.map((opt) => {
                const isSelected = responses[currentQ.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-xs sm:text-sm transition ${
                      isSelected
                        ? 'border-[#57c1ff] bg-[#57c1ff]/10 text-white shadow-sm'
                        : 'border-[#242728] bg-[#101111] text-[#cdcdcd] hover:border-[#383a3c]'
                    }`}
                  >
                    <span className={`flex h-6 w-6 items-center justify-center rounded-full font-mono text-xs font-bold ${
                      isSelected ? 'bg-[#57c1ff] text-black' : 'border border-[#242728] text-[#9c9c9d]'
                    }`}>
                      {opt.id}
                    </span>
                    <span className="flex-1 leading-relaxed">{opt.text}</span>
                  </button>
                );
              })
            ) : (
              <div className="space-y-2">
                <label className="text-xs text-[var(--mc-mute)]">Numerical Value Input:</label>
                <input
                  type="text"
                  placeholder="Enter numeric answer..."
                  value={responses[currentQ.id] || ''}
                  onChange={(e) => handleSelectOption(e.target.value)}
                  className="w-full rounded-lg border border-[#242728] bg-[#101111] px-4 py-2.5 text-sm text-white font-mono focus:border-[#57c1ff] focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Action Row: Prev / Next / Clear */}
          <div className="flex items-center justify-between pt-4 border-t border-[#242728] mt-auto">
            <button
              onClick={handleClearResponse}
              disabled={!responses[currentQ.id]}
              className="text-xs text-[var(--mc-mute)] hover:text-white disabled:opacity-30 transition"
            >
              Clear Response
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="flex items-center gap-1 rounded-md border border-[#242728] bg-[#101111] px-3 py-1.5 text-xs text-[#cdcdcd] disabled:opacity-40 hover:bg-[#18191a] transition"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </button>

              <button
                onClick={handleNext}
                disabled={currentIndex === test.questions.length - 1}
                className="flex items-center gap-1 rounded-md bg-[#18191a] hover:bg-[#242728] border border-[#242728] px-4 py-1.5 text-xs font-semibold text-white disabled:opacity-40 transition"
              >
                <span>Save & Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Question Palette */}
        <div className="hidden lg:flex w-72 flex-col border-l border-[#242728] bg-[#0d0d0d] p-4 space-y-4">
          <div className="space-y-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Question Palette</h3>
            <p className="text-[10px] text-[#6a6b6c]">Status telemetry</p>
          </div>

          {/* Palette Legend */}
          <div className="grid grid-cols-2 gap-2 text-[10px] text-[#9c9c9d] font-mono border-y border-[#242728] py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#59d499]" />
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff6161]" />
              <span>Not Answered</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              <span>Review</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#242728]" />
              <span>Not Visited</span>
            </div>
          </div>

          {/* Number Grid */}
          <div className="grid grid-cols-5 gap-2 overflow-y-auto pr-1">
            {test.questions.map((q, idx) => {
              const status = getQuestionStatus(idx);
              const isCurrent = idx === currentIndex;

              let bgClass = 'bg-[#101111] text-[#6a6b6c] border-[#242728]';
              if (status === 'answered') bgClass = 'bg-[#59d499] text-black font-bold border-[#59d499]';
              else if (status === 'not_answered') bgClass = 'bg-[#ff6161] text-white font-bold border-[#ff6161]';
              else if (status === 'marked' || status === 'answered_marked') bgClass = 'bg-amber-500 text-black font-bold border-amber-500';

              return (
                <button
                  key={idx}
                  onClick={() => jumpToQuestion(idx)}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border text-xs font-mono transition ${bgClass} ${
                    isCurrent ? 'ring-2 ring-white ring-offset-2 ring-offset-[#07080a]' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#242728] bg-[#0d0d0d] p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white">Confirm Test Submission</h3>
            <p className="text-xs text-[var(--mc-mute)]">
              Are you sure you want to conclude this mock test? Once submitted, your score will be calculated deterministically against the official answer key.
            </p>

            <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#101111] p-3 text-center font-mono text-xs">
              <div>
                <span className="text-[#59d499] font-bold block">{Object.keys(responses).length}</span>
                <span className="text-[10px] text-[var(--mc-mute)]">Attempted</span>
              </div>
              <div>
                <span className="text-[#ff6161] font-bold block">{test.questions.length - Object.keys(responses).length}</span>
                <span className="text-[10px] text-[var(--mc-mute)]">Unattempted</span>
              </div>
              <div>
                <span className="text-amber-400 font-bold block">{markedForReview.size}</span>
                <span className="text-[10px] text-[var(--mc-mute)]">Review</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="rounded-lg border border-[#242728] bg-[#101111] px-4 py-2 text-xs font-semibold text-white hover:bg-[#18191a] transition"
              >
                Resume Test
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="rounded-lg bg-[#ff6161] hover:bg-[#ff7575] disabled:opacity-50 px-4 py-2 text-xs font-bold text-white transition"
              >
                {submitting ? 'Calculating Result...' : 'Yes, Submit Test'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CbtMockTest;
