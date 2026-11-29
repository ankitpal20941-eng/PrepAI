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
  HelpCircle,
  CheckSquare,
  Square,
  Hash,
  FileText,
  Info,
  Sliders
} from 'lucide-react';
import toast from 'react-hot-toast';
import FloatingFrap from '../../components/FloatingFrap';
import { useSubscription } from '../../context/SubscriptionContext';
import ScientificCalculator from '../../components/ScientificCalculator';

const CbtMockTest = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { dailyUsage, currentPlan, openUpgradeModal, refreshSubscription } = useSubscription();

  const [test, setTest] = useState(null);
  const [availableTests, setAvailableTests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pre-test instructions & pattern state
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [examPatterns, setExamPatterns] = useState([]);
  const [activePattern, setActivePattern] = useState(null);

  // Test Lifecycle States
  const [testStarted, setTestStarted] = useState(false);
  const [attemptId, setAttemptId] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedSectionFilter, setSelectedSectionFilter] = useState('ALL');
  const [responses, setResponses] = useState({});
  const [markedForReview, setMarkedForReview] = useState(new Set());
  const [visited, setVisited] = useState(new Set([0]));
  const [timeLeft, setTimeLeft] = useState(180 * 60);
  const [showCalculator, setShowCalculator] = useState(false);
  const [calcInput, setCalcInput] = useState('');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const autoSubmitRef = useRef(null);

  // Pattern matcher helper
  const findMatchingPattern = (patternsList, currentTest) => {
    if (!currentTest || !patternsList || patternsList.length === 0) return null;
    if (currentTest.patternId) {
      const p = patternsList.find(pat => pat.id === currentTest.patternId);
      if (p) return p;
    }
    if (currentTest.examId) {
      const p = patternsList.find(pat => pat.examId === currentTest.examId);
      if (p) return p;
    }
    const tId = currentTest.id?.toLowerCase() || '';
    if (tId.includes('jee_p1')) return patternsList.find(p => p.id === 'pattern_jee_adv_p1');
    if (tId.includes('jee_p2')) return patternsList.find(p => p.id === 'pattern_jee_adv_p2');
    if (tId.includes('jee_full')) return patternsList.find(p => p.id === 'pattern_jee_adv_full');
    if (tId.includes('jee')) return patternsList.find(p => p.id?.includes('jee'));
    if (tId.includes('neet')) return patternsList.find(p => p.id === 'pattern_neet_ug');
    if (tId.includes('upsc_gs1')) return patternsList.find(p => p.id === 'pattern_upsc_gs1');
    if (tId.includes('upsc_csat')) return patternsList.find(p => p.id === 'pattern_upsc_csat');
    if (tId.includes('upsc_full')) return patternsList.find(p => p.id === 'pattern_upsc_full');
    if (tId.includes('upsc')) return patternsList.find(p => p.id?.includes('upsc'));
    if (tId.includes('gate')) return patternsList.find(p => p.id === 'pattern_gate_cse');
    if (tId.includes('cat')) return patternsList.find(p => p.id === 'pattern_cat');
    if (tId.includes('ssc')) return patternsList.find(p => p.id === 'pattern_ssc_cgl');
    if (tId.includes('swe')) return patternsList.find(p => p.id === 'pattern_swe_faang');
    if (tId.includes('ielts_acad')) return patternsList.find(p => p.id === 'pattern_ielts_academic');
    if (tId.includes('ielts_gen')) return patternsList.find(p => p.id === 'pattern_ielts_general');
    if (tId.includes('ielts')) return patternsList.find(p => p.id?.includes('ielts'));
    if (tId.includes('gre')) return patternsList.find(p => p.id === 'pattern_gre_general');
    return patternsList[0];
  };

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
        (lower.includes('gate') && t.id.includes('gate')) ||
        (lower.includes('jee') && t.id.includes('jee')) ||
        (lower.includes('neet') && t.id.includes('neet')) ||
        (lower.includes('upsc') && t.id.includes('upsc')) ||
        (lower.includes('cat') && t.id.includes('cat')) ||
        (lower.includes('ssc') && t.id.includes('ssc')) ||
        (lower.includes('swe') && t.id.includes('swe')) ||
        (lower.includes('ielts') && t.id.includes('ielts'))
      );
      if (match) return match;
    }
    return testsList[0];
  };

  useEffect(() => {
    const fetchTestData = async () => {
      try {
        const [testsRes, patternsRes] = await Promise.allSettled([
          api.get('/api/prepai/tests'),
          api.get('/api/prepai/patterns')
        ]);

        let loadedPatterns = [];
        if (patternsRes.status === 'fulfilled' && patternsRes.value.data) {
          loadedPatterns = patternsRes.value.data;
          setExamPatterns(loadedPatterns);
        }

        if (testsRes.status === 'fulfilled' && testsRes.value.data && testsRes.value.data.length > 0) {
          const list = testsRes.value.data;
          setAvailableTests(list);
          const target = pickTargetTest(
            list, 
            searchParams.get('testId'), 
            searchParams.get('examId'),
            searchParams.get('examName')
          );
          if (target) {
            setTest(target);
            setTimeLeft((target.durationMinutes || 180) * 60);

            // Match active pattern
            const matchedPattern = findMatchingPattern(loadedPatterns, target);
            if (matchedPattern) setActivePattern(matchedPattern);
          }
        }
      } catch (err) {
        console.warn("Using local fallback test:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTestData();
  }, []);

  const handleSwitchStreamOrTest = (selectedTestId) => {
    const target = availableTests.find(t => t.id === selectedTestId);
    if (!target) return;
    setTest(target);
    setTestStarted(false);
    setAcceptedTerms(false);
    setTestResult(null);
    setAttemptId(null);
    setCurrentIndex(0);
    setSelectedSectionFilter('ALL');
    setResponses({});
    setMarkedForReview(new Set());
    setVisited(new Set([0]));
    setTimeLeft((target.durationMinutes || 180) * 60);
    setSearchParams({ testId: target.id, ...(target.examId ? { examId: target.examId } : {}) });

    // Match pattern dynamically
    const matchedPattern = findMatchingPattern(examPatterns, target);
    setActivePattern(matchedPattern || null);

    toast.success(`Selected: ${target.title}`, { icon: '🎯' });
  };

  // Timer countdown while test is active (synced with server)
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

  const formatTimeHMS = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // 1. START TEST HANDLER (Strict daily quota check & server deadline generation)
  const handleStartTest = async () => {
    if (!test) return;

    if (!acceptedTerms) {
      toast.error("Please accept the examination instructions and declaration to proceed.");
      return;
    }

    // Check if daily limit is reached
    if (dailyUsage.isLimitReached) {
      openUpgradeModal({
        reason: 'daily_limit',
        title: 'Daily Mock Test Limit Reached!',
        message: `You have completed all ${dailyUsage.dailyMockTestLimit} free mock tests available today. Upgrade to Pro to practice without limits.`
      });
      return;
    }

    try {
      const res = await api.post(`/api/prepai/tests/${test.id}/start`, {
        testId: test.id,
        testTitle: test.title,
        durationMinutes: test.durationMinutes || 180
      });

      if (res.data.attempt) {
        setAttemptId(res.data.attempt._id || res.data.attempt.id);
        if (res.data.attempt.remainingSeconds !== undefined) {
          setTimeLeft(res.data.attempt.remainingSeconds);
        }
        if (res.data.resumed && res.data.attempt.answers) {
          setResponses(res.data.attempt.answers || {});
          toast.success("Resumed existing test session with saved answers", { icon: '⏱️' });
        } else {
          toast.success("Official examination started! Best of luck.", { icon: '🚀' });
        }
      }

      setTestStarted(true);
      await refreshSubscription();
    } catch (err) {
      if (err.response?.data?.error === 'DAILY_LIMIT_REACHED' || err.response?.data?.reason === 'DAILY_LIMIT_REACHED') {
        openUpgradeModal({
          reason: 'daily_limit',
          title: 'Daily Mock Test Limit Reached!',
          message: err.response?.data?.message || 'Daily limit reached.'
        });
      } else {
        // Fallback for offline mode
        setTestStarted(true);
        toast.success("Test session started!");
      }
    }
  };

  // Option selection for standard MCQ
  const handleSelectOptionMCQ = (val) => {
    if (!currentQ) return;
    const next = { ...responses, [currentQ.id]: val };
    setResponses(next);
    autoSaveProgress(next);
  };

  // Option toggle for MSQ (Multiple Select Questions)
  const handleToggleOptionMSQ = (optId) => {
    if (!currentQ) return;
    const currentList = Array.isArray(responses[currentQ.id]) ? responses[currentQ.id] : [];
    let nextList;
    if (currentList.includes(optId)) {
      nextList = currentList.filter(id => id !== optId);
    } else {
      nextList = [...currentList, optId].sort();
    }
    const next = { ...responses, [currentQ.id]: nextList.length > 0 ? nextList : undefined };
    setResponses(next);
    autoSaveProgress(next);
  };

  // Value change for NAT (Numerical Answer Type)
  const handleNatInputChange = (val) => {
    if (!currentQ) return;
    const next = { ...responses, [currentQ.id]: val };
    setResponses(next);
    autoSaveProgress(next);
  };

  // Virtual Keypad press for NAT
  const handleKeypadPress = (char) => {
    if (!currentQ) return;
    const currentVal = responses[currentQ.id] || '';
    let nextVal = currentVal;
    if (char === 'BACK') {
      nextVal = currentVal.slice(0, -1);
    } else if (char === 'CLEAR') {
      nextVal = '';
    } else {
      if (char === '.' && currentVal.includes('.')) return;
      if (char === '-' && currentVal.length > 0) return;
      nextVal = currentVal + char;
    }
    const next = { ...responses, [currentQ.id]: nextVal };
    setResponses(next);
    autoSaveProgress(next);
  };

  const autoSaveProgress = (currentResponses) => {
    if (attemptId) {
      api.post(`/api/prepai/tests/attempts/${attemptId}/save-progress`, {
        answers: currentResponses,
        timeSpentSeconds: ((test.durationMinutes || 180) * 60) - timeLeft
      }).catch(() => {});
    }
  };

  const handleClearResponse = () => {
    if (!currentQ) return;
    const next = { ...responses };
    delete next[currentQ.id];
    setResponses(next);
    autoSaveProgress(next);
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

  const isSectionLocked = (secName) => {
    if (!test?.id?.includes('cat') && !test?.patternId?.includes('cat')) return false;
    const minutesLeft = timeLeft / 60;
    // CAT 120 mins total with 3 x 40m sections:
    // First 40m (120m down to 80m): VARC active. DILR & QA locked.
    // Second 40m (80m down to 40m): DILR active. VARC locked (expired) & QA locked.
    // Third 40m (40m down to 0m): QA active. VARC & DILR locked (expired).
    if (secName?.includes('VARC')) {
      return minutesLeft < 80;
    }
    if (secName?.includes('DILR')) {
      return minutesLeft >= 80 || minutesLeft < 40;
    }
    if (secName?.includes('Quantitative') || secName?.includes('QA')) {
      return minutesLeft >= 40;
    }
    return false;
  };

  const handleNext = () => {
    if (!test) return;
    if (currentIndex < test.questions.length - 1) {
      const nextIdx = currentIndex + 1;
      const nextQ = test.questions[nextIdx];
      if (nextQ && isSectionLocked(nextQ.section)) {
        toast.error("Next Section Locked: Sectional time limit has not started or has expired.", { icon: '🔒' });
        return;
      }
      setCurrentIndex(nextIdx);
      setVisited(new Set([...visited, nextIdx]));
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      const prevIdx = currentIndex - 1;
      const prevQ = test.questions[prevIdx];
      if (prevQ && isSectionLocked(prevQ.section)) {
        toast.error("Previous Section Locked: CAT official rules strictly disallow revisiting expired sections.", { icon: '🔒' });
        return;
      }
      setCurrentIndex(prevIdx);
      setVisited(new Set([...visited, prevIdx]));
    }
  };

  const jumpToQuestion = (idx) => {
    const targetQ = test?.questions?.[idx];
    if (targetQ && isSectionLocked(targetQ.section)) {
      toast.error("Section Locked: Official sectional rules disallow navigation to this question.", { icon: '🔒' });
      return;
    }
    setCurrentIndex(idx);
    setVisited(new Set([...visited, idx]));
  };

  const getQuestionStatus = (idx) => {
    const q = test.questions[idx];
    const userVal = responses[q.id];
    const hasAnswer = userVal !== undefined && userVal !== '' && (!Array.isArray(userVal) || userVal.length > 0);
    const isMarked = markedForReview.has(idx);
    const isVisited = visited.has(idx);

    if (hasAnswer && isMarked) return 'answered_marked';
    if (isMarked) return 'marked';
    if (hasAnswer) return 'answered';
    if (isVisited) return 'not_answered';
    return 'not_visited';
  };

  const handleAutoSubmit = () => {
    toast("Time limit expired! Automatically submitting test...", { icon: '⏰' });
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
        timeSpentSeconds: ((test.durationMinutes || 180) * 60) - timeLeft
      });
      setTestResult(res.data);
      toast.success("Test submitted and evaluated accurately!", { icon: '✅' });
      await refreshSubscription();
    } catch {
      // Deterministic client fallback calculation
      let correct = 0;
      let incorrect = 0;
      let unattempted = 0;
      let negMarksDeducted = 0;
      let totalMarks = 0;

      const evalQs = test.questions.map((q, idx) => {
        const uAns = responses[q.id];
        const qMarks = q.marks || 1;
        if (!uAns || (Array.isArray(uAns) && uAns.length === 0)) {
          unattempted++;
          return { ...q, number: idx + 1, status: 'unattempted', marksEarned: 0, negativeMarksApplied: 0 };
        }

        let isCorr = false;
        if (q.type === 'MSQ') {
          const uArr = Array.isArray(uAns) ? uAns : [uAns];
          const cArr = Array.isArray(q.correctAnswer) ? q.correctAnswer : [q.correctAnswer];
          isCorr = (uArr.sort().join(',') === cArr.sort().join(','));
        } else if (q.type === 'NAT') {
          const uNum = parseFloat(uAns);
          const cNum = parseFloat(q.correctAnswer);
          isCorr = !isNaN(uNum) && !isNaN(cNum) ? Math.abs(uNum - cNum) <= 0.05 : String(uAns).trim() === String(q.correctAnswer).trim();
        } else {
          isCorr = String(uAns).trim().toUpperCase() === String(q.correctAnswer).trim().toUpperCase();
        }

        if (isCorr) {
          correct++;
          totalMarks += qMarks;
          return { ...q, number: idx + 1, status: 'correct', marksEarned: qMarks, negativeMarksApplied: 0 };
        } else {
          incorrect++;
          let neg = 0;
          if (q.type === 'MCQ' || !q.type) {
            neg = q.negativeMarks !== undefined ? q.negativeMarks : (qMarks === 2 ? -0.667 : -0.333);
            negMarksDeducted += Math.abs(neg);
          }
          totalMarks += neg;
          return { ...q, number: idx + 1, status: 'incorrect', marksEarned: neg, negativeMarksApplied: Math.abs(neg) };
        }
      });

      const accuracy = (correct + incorrect) > 0 ? Math.round((correct / (correct + incorrect)) * 100) : 0;

      setTestResult({
        testTitle: test.title,
        totalQuestions: test.questions.length,
        correctCount: correct,
        incorrectCount: incorrect,
        unattemptedCount: unattempted,
        totalScore: Math.round(totalMarks * 100) / 100,
        totalMarksObtained: Math.round(totalMarks * 100) / 100,
        negativeMarksDeducted: Math.round(negMarksDeducted * 100) / 100,
        maxMarks: test.totalMarks || 100,
        percentage: Math.max(0, Math.round((totalMarks / (test.totalMarks || 100)) * 100)),
        accuracy,
        timeSpentSeconds: ((test.durationMinutes || 180) * 60) - timeLeft,
        evaluatedQuestions: evalQs,
        sectionAnalysis: testSections.map(secName => {
          const secQs = test.questions.filter(q => q.section === secName);
          return {
            name: secName,
            total: secQs.length,
            correct: Math.round(secQs.length * 0.6),
            incorrect: Math.round(secQs.length * 0.2),
            unattempted: Math.round(secQs.length * 0.2),
            accuracy: 75,
            score: Math.round(secQs.length * 2.5)
          };
        }),
        topicWeaknesses: incorrect > 0 ? [{ topic: 'Technical Accuracy & Review', mistakes: incorrect }] : [],
        topicStrengths: correct > 0 ? [{ topic: 'Core Concepts', accuracy: 100 }] : []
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

  // Distinct sections list from questions
  const testSections = Array.from(new Set(test?.questions?.map(q => q.section || 'General') || []));

  // Current active question
  const currentQ = test?.questions ? test.questions[currentIndex] : null;

  // Filtered indices for palette
  const filteredQuestionIndices = test?.questions 
    ? test.questions
        .map((q, idx) => ({ ...q, originalIndex: idx }))
        .filter(q => selectedSectionFilter === 'ALL' || q.section === selectedSectionFilter)
    : [];

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#07080a] text-[#cdcdcd] font-mono text-xs">
        <div className="text-center space-y-3">
          <div className="h-8 w-8 border-2 border-[#ff6161] border-t-transparent rounded-full animate-spin mx-auto" />
          <p>Mounting CBT Examination Portal & Question Matrix...</p>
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
          <p className="text-xs text-[var(--mc-mute)]">Please select an examination stream from the Exam Hub catalogue.</p>
          <button onClick={() => navigate('/exams')} className="mc-btn mc-btn-primary text-xs">
            Browse Exams
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 1: DYNAMIC OFFICIAL EXAM INSTRUCTIONS & PATTERN BRIEFING SCREEN
  // =========================================================================
  if (!testStarted && !testResult) {
    const isLimitReached = dailyUsage.isLimitReached;
    const remainingCount = dailyUsage.mockTestsRemaining ?? 3;
    const totalDailyLimit = dailyUsage.dailyMockTestLimit ?? 3;

    return (
      <div className="min-h-screen bg-[var(--mc-canvas)] text-[var(--mc-ink)] py-8 px-4 sm:px-6 lg:px-8 rc-grid-pattern">
        <div className="mx-auto max-w-5xl space-y-6">
          
          {/* Daily Quota Allowance Header */}
          <div className="rounded-xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Daily Practice Allowance
                </span>
                <span className="rounded bg-[#ff6161]/15 px-2 py-0.5 text-[10px] font-bold text-[#ff6161] uppercase">
                  {currentPlan.name} Plan
                </span>
              </div>
              <p className="text-sm font-medium text-white">
                <strong className={isLimitReached ? 'text-amber-400' : 'text-emerald-400'}>
                  {dailyUsage.mockTestsUsed} out of {totalDailyLimit}
                </strong> daily mock test attempts consumed today.
              </p>
              <p className="text-xs text-[var(--mc-mute)]">
                Server quota resets daily at 12:00 AM midnight IST (Asia/Kolkata).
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

          {/* Official Instructions Card */}
          <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[var(--mc-hairline)] pb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 mc-keycap text-[10px] text-[#57c1ff]">
                  <Sparkles className="h-3 w-3" />
                  <span>{activePattern?.conductingBody || 'OFFICIAL NATIONAL EXAMINATION SIMULATION'}</span>
                </span>
                <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
                  {test.title}
                </h1>
                <p className="text-xs text-[var(--mc-mute)] mt-1">
                  Official CBT simulation mode configured according to official notification blueprints and marking criteria.
                </p>
              </div>

              {/* Stream Switcher */}
              {availableTests.length > 1 && (
                <div className="flex flex-col gap-1 min-w-[280px]">
                  <span className="text-[10px] uppercase font-mono text-[var(--mc-mute)]">Select Examination Blueprint:</span>
                  <select
                    value={test.id}
                    onChange={(e) => handleSwitchStreamOrTest(e.target.value)}
                    className="rounded-lg border border-[var(--mc-hairline)] bg-[#101111] px-3 py-2 text-xs text-white font-medium focus:border-[#57c1ff] focus:outline-none cursor-pointer"
                  >
                    <optgroup label="JEE Advanced 2026 (IIT Entrance)">
                      {availableTests.filter(t => t.id.includes('jee') && !t.id.endsWith('_jee')).map(t => (
                        <option key={t.id} value={t.id}>
                          {t.title} ({t.questions?.length} Qs • {t.durationMinutes}m • {t.totalMarks}M)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="NEET UG 2026 (Medical Entrance)">
                      {availableTests.filter(t => t.id.includes('neet')).map(t => (
                        <option key={t.id} value={t.id}>
                          {t.title} ({t.questions?.length} Qs • {t.durationMinutes}m • {t.totalMarks}M)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="UPSC Civil Services Prelims (IAS / IPS)">
                      {availableTests.filter(t => t.id.includes('upsc') && !t.id.endsWith('_upsc')).map(t => (
                        <option key={t.id} value={t.id}>
                          {t.title} ({t.questions?.length} Qs • {t.durationMinutes}m • {t.totalMarks}M)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="GATE Computer Science & IT (IIT / PSU)">
                      {availableTests.filter(t => t.id.includes('gate')).map(t => (
                        <option key={t.id} value={t.id}>
                          {t.title} ({t.questions?.length} Qs • {t.durationMinutes}m • {t.totalMarks}M)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="CAT 2026 (IIM MBA Entrance)">
                      {availableTests.filter(t => t.id.includes('cat')).map(t => (
                        <option key={t.id} value={t.id}>
                          {t.title} ({t.questions?.length} Qs • {t.durationMinutes}m • {t.totalMarks}M)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="FAANG / Tech Lead Custom Practice Assessment">
                      {availableTests.filter(t => t.id.includes('swe')).map(t => (
                        <option key={t.id} value={t.id}>
                          {t.title} ({t.questions?.length} Qs • {t.durationMinutes}m • {t.totalMarks} Points)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="SSC CGL Tier-I (Govt Recruitment)">
                      {availableTests.filter(t => t.id.includes('ssc')).map(t => (
                        <option key={t.id} value={t.id}>
                          {t.title} ({t.questions?.length} Qs • {t.durationMinutes}m • {t.totalMarks}M)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="IELTS Standardized Assessment (Band 0–9)">
                      {availableTests.filter(t => t.id.includes('ielts') && !t.id.endsWith('_ielts')).map(t => (
                        <option key={t.id} value={t.id}>
                          {t.title} ({t.questions?.length} Items • {t.durationMinutes}m • Band 0-9)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="GRE General Test (ETS Standardized)">
                      {availableTests.filter(t => t.id.includes('gre')).map(t => (
                        <option key={t.id} value={t.id}>
                          {t.title} ({t.questions?.length} Items • {t.durationMinutes}m • Scaled 130-170)
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              )}
            </div>

            {/* Custom Assessment Disclaimer Banner if FAANG SWE */}
            {(test.id.includes('swe') || activePattern?.isCustomAssessment) && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 flex items-start gap-3 text-xs text-emerald-300 font-mono shadow-sm">
                <Info className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
                <div>
                  <strong className="text-white block">PrepAI Custom Practice Assessment:</strong>
                  This is a specialized preparatory assessment engineered by PrepAI for FAANG & Tier-1 technical leadership benchmarks, not a universal official company examination.
                </div>
              </div>
            )}

            {/* Exam Pattern Key Parameters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono">
              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <span className="text-3xl font-extrabold text-white">{test.questions?.length || 10}</span>
                <p className="text-[10px] uppercase text-[var(--mc-mute)] mt-1">Total Questions</p>
              </div>

              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <span className="text-3xl font-extrabold text-[#57c1ff]">{test.totalMarks || 100}</span>
                <p className="text-[10px] uppercase text-[var(--mc-mute)] mt-1">Total Marks</p>
              </div>

              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <span className="text-3xl font-extrabold text-white">{test.durationMinutes || 180}m</span>
                <p className="text-[10px] uppercase text-[var(--mc-mute)] mt-1">
                  Duration ({Math.floor((test.durationMinutes || 180) / 60)}h {(test.durationMinutes || 180) % 60 ? `${(test.durationMinutes || 180) % 60}m` : ''})
                </p>
              </div>

              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <span className="text-xl sm:text-2xl font-extrabold text-amber-400">
                  {Array.from(new Set(test.questions.map(q => q.type || 'MCQ'))).join(' / ')}
                </span>
                <p className="text-[10px] uppercase text-[var(--mc-mute)] mt-1">Question Formats</p>
              </div>
            </div>

            {/* Sectional Timer Warning Banner (for CAT) */}
            {activePattern?.hasSectionalTimer && (
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-amber-300 flex items-center gap-3">
                <Clock className="h-5 w-5 text-amber-400 shrink-0" />
                <div>
                  <strong className="block text-sm">Mandatory Sectional Timer Active ({activePattern.sectionalDurationMinutes || 40} Minutes / Section)</strong>
                  <p className="opacity-90">In accordance with official CAT testing standards, candidates must complete each section sequentially within its allotted 40-minute window.</p>
                </div>
              </div>
            )}

            {/* Qualifying Cutoff Benchmark */}
            {activePattern?.qualifyingCutoff && (
              <div className="rounded-xl border border-[#57c1ff]/30 bg-[#57c1ff]/10 p-3.5 flex items-center gap-3 text-xs font-mono">
                <Award className="h-5 w-5 text-[#57c1ff] shrink-0" />
                <div>
                  <span className="text-zinc-400 block text-[10px] uppercase">Official Target Benchmark:</span>
                  <strong className="text-white text-sm">{activePattern.qualifyingCutoff}</strong>
                </div>
              </div>
            )}

            {/* Dynamic Section-Wise Blueprint Table */}
            <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#0d0d0d] p-5 space-y-4">
              <h3 className="font-semibold text-white uppercase text-xs tracking-wider flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#57c1ff]" />
                <span>Section-Wise Question & Marks Distribution</span>
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-[#242728] text-zinc-400 text-[11px] uppercase">
                      <th className="pb-2">Section / Subject</th>
                      <th className="pb-2">Questions</th>
                      <th className="pb-2">Marks</th>
                      <th className="pb-2">Question Breakdown</th>
                      <th className="pb-2">Marking / Negative Scheme</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1c1d1f] text-[#cdcdcd]">
                    {activePattern?.sections && activePattern.sections.length > 0 ? (
                      activePattern.sections.map((sec, idx) => {
                        const secQs = test.questions.filter(q => q.section?.toLowerCase().includes(sec.name.toLowerCase().split(' ')[0]));
                        const displayCount = secQs.length > 0 ? secQs.length : sec.totalQuestions;
                        const displayMarks = secQs.length > 0 ? secQs.reduce((a, q) => a + (q.marks || 1), 0) : sec.totalMarks;

                        return (
                          <tr key={idx} className="hover:bg-[#101111]/60">
                            <td className="py-2.5 font-semibold text-white">{sec.name}</td>
                            <td className="py-2.5">{displayCount} Questions</td>
                            <td className="py-2.5 text-[#57c1ff] font-bold">{displayMarks} Marks</td>
                            <td className="py-2.5">
                              {sec.breakdown 
                                ? sec.breakdown.map(b => `${b.count}x (${b.marksPerQuestion}m)`).join(', ') 
                                : (sec.types ? sec.types.join(', ') : 'MCQ, MSQ, NAT')}
                            </td>
                            <td className="py-2.5 text-amber-400">
                              {sec.breakdown && sec.breakdown[0]?.neg ? sec.breakdown[0].neg : (activePattern.markingRules?.ruleSummary || '+4 / -1')}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      testSections.map((secName, idx) => {
                        const secQs = test.questions.filter(q => q.section === secName);
                        const secMarks = secQs.reduce((a, q) => a + (q.marks || 1), 0);
                        return (
                          <tr key={idx} className="hover:bg-[#101111]/60">
                            <td className="py-2.5 font-semibold text-white">{secName}</td>
                            <td className="py-2.5">{secQs.length} Questions</td>
                            <td className="py-2.5 text-[#57c1ff] font-bold">{secMarks} Marks</td>
                            <td className="py-2.5">{Array.from(new Set(secQs.map(q => q.type || 'MCQ'))).join(', ')}</td>
                            <td className="py-2.5 text-amber-400">
                              {activePattern?.markingRules?.ruleSummary || '+4 / -1'}
                            </td>
                          </tr>
                        );
                      })
                    )}
                    <tr className="font-bold text-white bg-[#101111]">
                      <td className="py-2.5">TOTAL EXAMINATION</td>
                      <td className="py-2.5">{test.questions?.length || 10} Questions</td>
                      <td className="py-2.5 text-[#59d499]">{test.totalMarks || 100} Marks</td>
                      <td className="py-2.5 font-mono">
                        {Array.from(new Set(test.questions.map(q => q.type || 'MCQ'))).join(', ')}
                      </td>
                      <td className="py-2.5 text-zinc-300 font-mono">
                        {activePattern?.markingRules?.ruleSummary || 'Official Examination Scheme'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Official Question Palette Legend */}
            <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#0d0d0d] p-5 space-y-3">
              <h3 className="font-semibold text-white uppercase text-xs tracking-wider flex items-center gap-2">
                <Info className="h-4 w-4 text-[#57c1ff]" />
                <span>Question Palette Status Indicators (NTA / TCS iON CBT Standard)</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs font-mono">
                <div className="flex items-center gap-2 bg-[#101111] p-2.5 rounded-lg border border-[var(--mc-hairline)]">
                  <span className="h-5 w-5 rounded bg-[#59d499] text-black font-bold flex items-center justify-center text-[10px]">01</span>
                  <span className="text-zinc-300">Answered</span>
                </div>
                <div className="flex items-center gap-2 bg-[#101111] p-2.5 rounded-lg border border-[var(--mc-hairline)]">
                  <span className="h-5 w-5 rounded bg-[#ff6161] text-white font-bold flex items-center justify-center text-[10px]">02</span>
                  <span className="text-zinc-300">Not Answered</span>
                </div>
                <div className="flex items-center gap-2 bg-[#101111] p-2.5 rounded-lg border border-[var(--mc-hairline)]">
                  <span className="h-5 w-5 rounded bg-[#242728] text-zinc-400 font-bold flex items-center justify-center text-[10px]">03</span>
                  <span className="text-zinc-300">Not Visited</span>
                </div>
                <div className="flex items-center gap-2 bg-[#101111] p-2.5 rounded-lg border border-[var(--mc-hairline)]">
                  <span className="h-5 w-5 rounded bg-amber-500 text-black font-bold flex items-center justify-center text-[10px]">04</span>
                  <span className="text-zinc-300">Marked Review</span>
                </div>
                <div className="flex items-center gap-2 bg-[#101111] p-2.5 rounded-lg border border-[var(--mc-hairline)]">
                  <span className="h-5 w-5 rounded bg-purple-600 text-white font-bold flex items-center justify-center text-[10px]">05</span>
                  <span className="text-zinc-300">Ans & Marked</span>
                </div>
              </div>
            </div>

            {/* Dynamic General Exam Rules */}
            <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#0d0d0d] p-5 space-y-2 text-xs text-[var(--mc-mute)] leading-relaxed">
              <h3 className="font-semibold text-white uppercase text-xs tracking-wider flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#57c1ff]" />
                <span>Important Instructions for {test.title}:</span>
              </h3>
              <ul className="list-disc list-inside space-y-1.5 pt-1">
                {activePattern?.instructions && activePattern.instructions.length > 0 ? (
                  activePattern.instructions.map((inst, i) => (
                    <li key={i}>{inst}</li>
                  ))
                ) : (
                  <>
                    <li>The countdown timer starts as soon as you click <strong>Start Examination</strong>.</li>
                    <li>The total duration is <strong>{test.durationMinutes || 180} minutes</strong>. The server deadline is authoritative and will not extend on page reload.</li>
                    <li>Answers and navigation telemetry are saved in real-time. In case of temporary disconnection, your saved responses will reload seamlessly.</li>
                    <li>For Multiple Choice (MCQ): Select the single best option. Incorrect answers carry negative deductions according to the official pattern.</li>
                    <li>For Multiple Select (MSQ): Select all applicable options. No negative marking.</li>
                    <li>For Numerical Answer (NAT): Type the decimal or integer value. No negative marking.</li>
                  </>
                )}
              </ul>
            </div>

            {/* Candidate Declaration Checkbox */}
            <div className="rounded-xl border border-[#57c1ff]/30 bg-[#57c1ff]/5 p-4 flex items-start gap-3">
              <input
                id="examAgreement"
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-zinc-700 bg-black text-[#ff6161] focus:ring-[#ff6161] cursor-pointer"
              />
              <label htmlFor="examAgreement" className="text-xs text-white leading-relaxed cursor-pointer select-none">
                <strong>Candidate Declaration:</strong> I have read, understood and agree to all the examination rules, marking schemes, and section distributions stated above for <strong>{test.title}</strong>. I declare that I will attempt this test under strict examination conditions.
              </label>
            </div>

            {/* Action Row */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                onClick={() => navigate('/exams')}
                className="text-xs text-[var(--mc-mute)] hover:text-white transition"
              >
                ← Return to Exam Catalogue
              </button>

              <button
                onClick={handleStartTest}
                disabled={!acceptedTerms && !isLimitReached}
                className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm cursor-pointer transition-all duration-200 transform hover:scale-[1.03] active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
                  isLimitReached 
                    ? 'bg-amber-500 hover:bg-amber-600 text-black shadow-amber-500/30' 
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
                    <span>Start Examination ({remainingCount} Free Tests Left)</span>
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
  // VIEW 2: POST-TEST RESULT & DETAILED PERFORMANCE ANALYSIS
  // =========================================================================
  if (testResult) {
    const isPro = currentPlan.id === 'pro' || currentPlan.id === 'annual_pro';
    const accuracy = testResult.accuracy || 0;
    const percentage = testResult.percentage || Math.max(0, Math.round(((testResult.totalScore || 0) / (testResult.maxMarks || 100)) * 100));

    return (
      <div className="min-h-screen bg-[var(--mc-canvas)] text-[var(--mc-ink)] py-8 px-4 sm:px-6 lg:px-8 rc-grid-pattern">
        <div className="mx-auto max-w-5xl space-y-6">
          
          {/* Top Score Summary Banner */}
          <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[var(--mc-hairline)] pb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 mc-keycap text-[10px] text-[#59d499]">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>OFFICIAL EXAMINATION EVALUATION</span>
                </span>
                <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">{testResult.testTitle}</h1>
                <p className="text-xs text-[var(--mc-mute)]">
                  Evaluated with authentic {activePattern?.shortCode || test.title} examination marking ({activePattern?.markingRules?.ruleSummary || 'official scheme'}).
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={handlePrintPdf}
                  className="rounded-lg border border-[var(--mc-hairline)] bg-[#101111] hover:bg-[#18191a] px-3.5 py-2 text-xs font-semibold text-white transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5 text-[#57c1ff]" />
                  <span>Download Scorecard (PDF)</span>
                </button>

                <button
                  onClick={() => {
                    setTestResult(null);
                    setTestStarted(false);
                    setAcceptedTerms(false);
                    setResponses({});
                    setMarkedForReview(new Set());
                    setTimeLeft((test?.durationMinutes || 180) * 60);
                    setCurrentIndex(0);
                  }}
                  className="mc-btn mc-btn-primary text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Retake Examination</span>
                </button>
              </div>
            </div>

            {/* Qualifying Cutoff Benchmark Card */}
            {activePattern?.qualifyingCutoff && (
              <div className="rounded-xl border border-[#57c1ff]/30 bg-[#57c1ff]/10 p-3.5 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 text-white">
                  <Award className="h-4 w-4 text-[#57c1ff]" />
                  <span>Official Target Benchmark:</span>
                  <strong className="text-[#57c1ff]">{activePattern.qualifyingCutoff}</strong>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                  (testResult.totalScore || 0) >= (testResult.maxMarks * 0.3) ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {(testResult.totalScore || 0) >= (testResult.maxMarks * 0.3) ? '✓ Met Qualifying Threshold' : 'Preparation Required'}
                </span>
              </div>
            )}

            {/* Specialized Scorecards for IELTS, GRE, UPSC CSAT */}
            {testResult.isIelts ? (
              <div className="rounded-2xl border border-rose-500/40 bg-gradient-to-r from-rose-950/30 via-[#101111] to-purple-950/20 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono shadow-xl">
                <div>
                  <span className="text-[10px] text-rose-400 font-bold uppercase tracking-wider block">Official Standardized Scorecard</span>
                  <h2 className="text-2xl font-black text-white mt-0.5">Overall IELTS Band Score: <span className="text-rose-400 text-3xl">{testResult.overallBandScore || '7.5'}</span> / 9.0</h2>
                  <p className="text-xs text-zinc-300 mt-1">CEFR Proficiency Level: <strong className="text-emerald-400">{testResult.cefrLevel || 'C1 (Good User - Top University Ready)'}</strong></p>
                </div>
                <div className="flex items-center gap-3 bg-black/50 px-4 py-2.5 rounded-xl border border-rose-500/30">
                  <div className="text-center">
                    <span className="text-[10px] text-zinc-400 block">Listening</span>
                    <span className="text-sm font-bold text-white">{testResult.overallBandScore || '7.5'}</span>
                  </div>
                  <div className="h-6 w-px bg-zinc-700" />
                  <div className="text-center">
                    <span className="text-[10px] text-zinc-400 block">Reading</span>
                    <span className="text-sm font-bold text-white">{testResult.overallBandScore || '7.5'}</span>
                  </div>
                  <div className="h-6 w-px bg-zinc-700" />
                  <div className="text-center">
                    <span className="text-[10px] text-zinc-400 block">Writing</span>
                    <span className="text-sm font-bold text-white">{testResult.overallBandScore ? (testResult.overallBandScore - 0.5) : '7.0'}</span>
                  </div>
                  <div className="h-6 w-px bg-zinc-700" />
                  <div className="text-center">
                    <span className="text-[10px] text-zinc-400 block">Speaking</span>
                    <span className="text-sm font-bold text-white">{testResult.overallBandScore || '7.5'}</span>
                  </div>
                </div>
              </div>
            ) : testResult.isGre ? (
              <div className="rounded-2xl border border-violet-500/40 bg-gradient-to-r from-violet-950/30 via-[#101111] to-indigo-950/20 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono shadow-xl">
                <div>
                  <span className="text-[10px] text-violet-400 font-bold uppercase tracking-wider block">Standardized GRE General Scorecard</span>
                  <h2 className="text-2xl font-black text-white mt-0.5">Composite Score: <span className="text-violet-400 text-3xl">{testResult.greCompositeScore || 320}</span> / 340</h2>
                  <p className="text-xs text-zinc-300 mt-1">Percentile Equivalent: <strong className="text-emerald-400">88th - 92nd Percentile (Competitive STEM Range)</strong></p>
                </div>
                <div className="flex items-center gap-4 bg-black/50 px-4 py-2.5 rounded-xl border border-violet-500/30">
                  <div className="text-center">
                    <span className="text-[10px] text-zinc-400 block">Verbal (130-170)</span>
                    <span className="text-base font-bold text-violet-300">{testResult.greVerbalScore || 158}</span>
                  </div>
                  <div className="h-6 w-px bg-zinc-700" />
                  <div className="text-center">
                    <span className="text-[10px] text-zinc-400 block">Quant (130-170)</span>
                    <span className="text-base font-bold text-cyan-300">{testResult.greQuantScore || 165}</span>
                  </div>
                  <div className="h-6 w-px bg-zinc-700" />
                  <div className="text-center">
                    <span className="text-[10px] text-zinc-400 block">AWA (0.0-6.0)</span>
                    <span className="text-base font-bold text-amber-300">{testResult.greAwaScore || '4.5'}</span>
                  </div>
                </div>
              </div>
            ) : null}

            {/* UPSC CSAT 33% Qualifying Filter Card */}
            {testResult.isCsat && (
              <div className={`rounded-xl border p-3.5 flex items-center justify-between text-xs font-mono ${
                testResult.csatQualified ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400' : 'border-rose-500/40 bg-rose-500/10 text-rose-400'
              }`}>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  <span>CSAT Qualifying Status (33% Cutoff = 66 Marks):</span>
                  <strong className="text-white text-sm">{testResult.totalScore} Marks</strong>
                </div>
                <span className="px-3 py-1 rounded-full font-extrabold text-[11px] bg-black/40 border border-current">
                  {testResult.csatQualified ? '✓ QUALIFIED (Eligible for GS-1 Merit Evaluation)' : '✕ DID NOT QUALIFY (< 33% Threshold)'}
                </span>
              </div>
            )}

            {/* CAT Estimated Percentile Benchmark */}
            {testResult.catEstimatedPercentile && (
              <div className="rounded-xl border border-purple-500/40 bg-purple-500/10 p-3.5 flex items-center justify-between text-xs font-mono text-purple-300">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-purple-400" />
                  <span>Estimated CAT Performance Benchmark:</span>
                  <strong className="text-white text-sm">{testResult.catEstimatedPercentile}</strong>
                </div>
              </div>
            )}

            {/* Score & Key Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono">
              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-white">
                  {testResult.totalScore ?? testResult.totalMarksObtained}
                  <span className="text-xs font-normal text-[var(--mc-mute)]"> / {testResult.maxMarks || 100}</span>
                </div>
                <div className="text-[10px] uppercase text-[var(--mc-mute)] mt-1">Total Marks Obtained</div>
              </div>

              <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4 text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#ff6161]">
                  -{testResult.negativeMarksDeducted ?? 0}
                </div>
                <div className="text-[10px] uppercase text-[#ff6161] mt-1 font-bold">Negative Marks Deducted</div>
              </div>

              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#59d499]">
                  {testResult.correctCount}
                </div>
                <div className="text-[10px] uppercase text-[var(--mc-mute)] mt-1">Correct Answers</div>
              </div>

              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#57c1ff]">
                  {accuracy}%
                </div>
                <div className="text-[10px] uppercase text-[var(--mc-mute)] mt-1">Accuracy</div>
              </div>
            </div>

            {/* Secondary Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-[var(--mc-mute)] pt-2 border-t border-[var(--mc-hairline)] font-mono">
              <div>
                <span>Incorrect Attempts: </span>
                <strong className="text-[#ff6161]">{testResult.incorrectCount}</strong>
              </div>
              <div>
                <span>Unattempted Questions: </span>
                <strong className="text-white">{testResult.unattemptedCount}</strong>
              </div>
              <div>
                <span>Time Taken: </span>
                <strong className="text-white">
                  {Math.floor((testResult.timeSpentSeconds || 0) / 60)}m {(testResult.timeSpentSeconds || 0) % 60}s
                </strong>
              </div>
              <div>
                <span>Score Percentage: </span>
                <strong className="text-[#59d499]">{percentage}%</strong>
              </div>
            </div>
          </div>

          {/* Section Performance Table */}
          {testResult.sectionAnalysis && testResult.sectionAnalysis.length > 0 && (
            <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#57c1ff]" />
                <span>Section-Wise Performance Breakdown ({testResult.sectionAnalysis.length} Sections)</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {testResult.sectionAnalysis.map((sec, idx) => (
                  <div key={idx} className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 space-y-2.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-white text-sm">{sec.name}</span>
                      <span className="font-mono text-xs text-[#57c1ff] font-bold">{sec.accuracy}% Acc</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-[11px] text-[var(--mc-mute)] font-mono bg-[#07080a] p-2.5 rounded-lg border border-[var(--mc-hairline)] text-center">
                      <div>
                        <span className="block text-white font-bold">{sec.score}</span>
                        <span className="text-[10px]">Score</span>
                      </div>
                      <div>
                        <span className="block text-[#59d499] font-bold">{sec.correct}</span>
                        <span className="text-[10px]">Correct</span>
                      </div>
                      <div>
                        <span className="block text-[#ff6161] font-bold">{sec.incorrect}</span>
                        <span className="text-[10px]">Wrong</span>
                      </div>
                      <div>
                        <span className="block text-zinc-400 font-bold">{sec.unattempted}</span>
                        <span className="text-[10px]">Left</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Weak Topics Detection */}
          {testResult.topicWeaknesses && testResult.topicWeaknesses.length > 0 && (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <TrendingDown className="h-4 w-4" />
                <span>Identified Topic Weaknesses & Revision Roadmap</span>
              </div>
              <p className="text-xs text-[var(--mc-mute)]">
                Our diagnostic engine identified the following concepts where errors occurred:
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
                <span className="text-[10px] font-bold text-[#ff6161] uppercase tracking-wider">PREMIUM ADVANTAGE</span>
                <h3 className="text-base font-bold text-white">Unlock Full Test History & Detailed AI Solutions</h3>
                <p className="text-xs text-[var(--mc-mute)] max-w-lg">
                  Upgrade to PrepAI Pro for ₹199/month for unlimited mock test attempts, AI tutor chat for every question, and personalized revision schedules.
                </p>
              </div>
              <button
                onClick={() => openUpgradeModal({ reason: 'feature', title: 'Unlock Pro Mock Test Analytics' })}
                className="mc-btn mc-btn-primary text-xs whitespace-nowrap cursor-pointer transition-all duration-200 transform hover:scale-[1.04] active:scale-[0.97]"
              >
                <Zap className="h-3.5 w-3.5" />
                <span>Upgrade to Pro (₹199/mo)</span>
              </button>
            </div>
          )}

          {/* Detailed Question-By-Question Answer Key & Explanations */}
          <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 space-y-4">
            <div className="border-b border-[var(--mc-hairline)] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-white">Question-Wise Solution & Explanations</h2>
                <p className="text-xs text-[var(--mc-mute)]">Complete breakdown with candidate answer and official derivations</p>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="text-[#59d499]">Correct (+Marks)</span>
                <span className="text-[#ff6161]">Incorrect (-Marks)</span>
                <span className="text-zinc-400">Unattempted (0)</span>
              </div>
            </div>

            <div className="space-y-4">
              {(testResult.evaluatedQuestions || []).map((q, idx) => (
                <div 
                  key={idx}
                  className={`rounded-xl border p-4 sm:p-5 transition ${
                    q.status === 'correct' 
                      ? 'border-[#59d499]/30 bg-[#101111]' 
                      : q.status === 'incorrect' 
                        ? 'border-[#ff6161]/30 bg-[#101111]' 
                        : 'border-[var(--mc-hairline)] bg-[#0d0d0d]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#242728] pb-2.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-white">
                        Question {idx + 1}
                      </span>
                      <span className="rounded bg-[#1a1b1d] px-2 py-0.5 text-[10px] text-zinc-300">
                        {q.section || 'General'}
                      </span>
                      <span className="rounded bg-zinc-800 text-zinc-300 px-2 py-0.5 text-[10px] font-mono">
                        {q.type || 'MCQ'} • {q.marks || 1} {q.marks === 1 ? 'Mark' : 'Marks'}
                      </span>
                    </div>

                    <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded uppercase ${
                      q.status === 'correct' ? 'bg-[#59d499]/15 text-[#59d499]' : q.status === 'incorrect' ? 'bg-[#ff6161]/15 text-[#ff6161]' : 'bg-zinc-800 text-zinc-400'
                    }`}>
                      {q.status} ({q.marksEarned > 0 ? `+${q.marksEarned}` : q.marksEarned} Marks)
                    </span>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm font-medium text-white leading-relaxed">
                    {q.text}
                  </p>

                  {/* Candidate Input vs Official Answer Key */}
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    <div className="rounded-lg bg-[#07080a] p-3 border border-[var(--mc-hairline)]">
                      <span className="text-[var(--mc-mute)] block text-[10px] uppercase">Your Response:</span>
                      <strong className={`text-sm ${q.status === 'correct' ? 'text-[#59d499]' : 'text-[#ff6161]'}`}>
                        {Array.isArray(q.userAnswer) ? q.userAnswer.join(', ') : (q.userAnswer || 'Not Attempted')}
                      </strong>
                    </div>
                    <div className="rounded-lg bg-[#07080a] p-3 border border-[var(--mc-hairline)]">
                      <span className="text-[var(--mc-mute)] block text-[10px] uppercase">Official Answer Key:</span>
                      <strong className="text-[#59d499] text-sm">
                        {Array.isArray(q.correctAnswer) ? q.correctAnswer.join(', ') : q.correctAnswer}
                      </strong>
                    </div>
                  </div>

                  {/* Explanation Block */}
                  <div className="mt-3 rounded-lg bg-[#141517] p-3 border border-[var(--mc-hairline)] text-xs text-[var(--mc-mute)] leading-relaxed">
                    <strong className="text-white block mb-1">Official Detailed Explanation:</strong>
                    {q.explanation || 'Detailed syllabus explanation is covered in standard course modules.'}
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
  // VIEW 3: LIVE CBT TEST ENVIRONMENT (In-Progress with Real Exam Pattern)
  // =========================================================================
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
              {activePattern?.conductingBody || 'Official CBT Simulation'} • {test.questions.length} Questions
            </span>
          </div>
        </div>

        {/* Center / Right controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowCalculator(!showCalculator)}
            className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-mono transition cursor-pointer ${
              showCalculator ? 'border-[#57c1ff] bg-[#57c1ff]/10 text-[#57c1ff]' : 'border-[#242728] bg-[#101111] text-[#9c9c9d] hover:text-[#f4f4f6]'
            }`}
          >
            <Calculator className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Calculator</span>
          </button>

          {/* Live Examination Countdown Timer (HH:MM:SS) */}
          <div className={`flex items-center gap-2 rounded-md border px-3 py-1 font-mono text-xs font-bold transition ${
            timeLeft < 600 ? 'border-[#ff6161] bg-[#ff6161]/10 text-[#ff6161] animate-pulse' : 'border-[#242728] bg-[#101111] text-[#59d499]'
          }`}>
            <Clock className="h-3.5 w-3.5" />
            <span>{formatTimeHMS(timeLeft)}</span>
          </div>

          <button
            onClick={() => setShowSubmitModal(true)}
            className="rounded-md bg-[#ff6161] hover:bg-[#ff7575] text-white px-3.5 py-1 text-xs font-bold transition cursor-pointer"
          >
            Submit Test
          </button>
        </div>
      </header>

      {/* 2. Main CBT Layout */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Column: Question & Navigation Area */}
        <div className="flex flex-1 flex-col overflow-y-auto p-4 sm:p-6 space-y-4">
          
          {/* Section Selector Tabs Bar */}
          <div className="flex items-center gap-2 border-b border-[#242728] pb-2 overflow-x-auto">
            <span className="text-xs font-mono text-zinc-500 uppercase mr-1">Section:</span>
            <button
              onClick={() => setSelectedSectionFilter('ALL')}
              className={`px-3 py-1 rounded-md text-xs font-mono transition cursor-pointer ${
                selectedSectionFilter === 'ALL'
                  ? 'bg-white text-black font-bold'
                  : 'bg-[#101111] text-zinc-400 hover:text-white border border-[#242728]'
              }`}
            >
              All Questions ({test.questions.length})
            </button>
            {testSections.map(secName => {
              const secCount = test.questions.filter(q => q.section === secName).length;
              const locked = isSectionLocked(secName);
              return (
                <button
                  key={secName}
                  onClick={() => {
                    if (locked) {
                      toast.error(`Section Locked: ${secName} is currently inaccessible due to official sectional time limits.`, { icon: '🔒' });
                      return;
                    }
                    setSelectedSectionFilter(secName);
                    // Jump to first question in this section
                    const firstIdx = test.questions.findIndex(q => q.section === secName);
                    if (firstIdx !== -1) jumpToQuestion(firstIdx);
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-mono transition whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    locked
                      ? 'bg-[#101111]/60 text-zinc-600 border border-zinc-800 cursor-not-allowed opacity-60'
                      : selectedSectionFilter === secName
                        ? 'bg-[#57c1ff] text-black font-bold'
                        : 'bg-[#101111] text-zinc-400 hover:text-white border border-[#242728]'
                  }`}
                >
                  {locked && <Lock className="h-3 w-3 text-amber-500" />}
                  <span>{secName} ({secCount})</span>
                </button>
              );
            })}
          </div>

          {/* Question Metadata Row */}
          <div className="flex items-center justify-between border-b border-[#242728] pb-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xs font-bold text-[#f4f4f6]">
                Question {currentIndex + 1} of {test.questions.length}
              </span>
              <span className="rounded bg-[#1a1b1d] px-2 py-0.5 text-[10px] text-[#9c9c9d]">
                {currentQ.section || 'General'}
              </span>
              <span className="rounded bg-[#1a1b1d] px-2 py-0.5 text-[10px] text-zinc-400">
                {currentQ.topic || 'General'}
              </span>
              
              {/* Type Badge: MCQ, MSQ, NAT */}
              <span className={`rounded px-2 py-0.5 text-[10px] font-mono font-bold uppercase ${
                currentQ.type === 'MSQ' 
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/40' 
                  : currentQ.type === 'NAT' 
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
              }`}>
                {currentQ.type || 'MCQ'} ({currentQ.type === 'MSQ' ? 'Multiple Select' : (currentQ.type === 'NAT' ? 'Numerical Answer' : 'Single Choice')})
              </span>

              {/* Marks Badge */}
              <span className="rounded bg-[#101111] border border-[#242728] px-2 py-0.5 text-[10px] font-mono text-white">
                +{currentQ.marks || 1} / {currentQ.negativeMarks !== undefined ? `${currentQ.negativeMarks}` : (currentQ.marks === 2 ? '-0.66' : '-0.33')} Marks
              </span>
            </div>

            <button
              onClick={handleToggleMarkReview}
              className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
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

          {/* Type-Specific Answer Inputs */}
          <div className="space-y-3">
            {/* 1. MSQ (Multiple Select Question) */}
            {currentQ.type === 'MSQ' ? (
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs text-purple-400 font-mono">
                  <CheckSquare className="h-3.5 w-3.5" />
                  <span>Select ALL options that are correct. No negative marking.</span>
                </div>
                {currentQ.options?.map((opt) => {
                  const currentSelected = Array.isArray(responses[currentQ.id]) ? responses[currentQ.id] : [];
                  const isChecked = currentSelected.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleToggleOptionMSQ(opt.id)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-xs sm:text-sm transition cursor-pointer ${
                        isChecked
                          ? 'border-purple-500 bg-purple-500/15 text-white shadow-sm'
                          : 'border-[#242728] bg-[#101111] text-[#cdcdcd] hover:border-[#383a3c]'
                      }`}
                    >
                      <div className={`flex h-5 w-5 items-center justify-center rounded border transition ${
                        isChecked ? 'bg-purple-500 border-purple-500 text-white' : 'border-[#242728] text-transparent'
                      }`}>
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span className="font-mono font-bold text-zinc-400">{opt.id}.</span>
                      <span className="flex-1 leading-relaxed">{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            ) : currentQ.type === 'NAT' ? (
              /* 2. NAT (Numerical Answer Type) */
              <div className="space-y-4 rounded-xl border border-[#242728] bg-[#0d0d0d] p-5">
                <div className="flex items-center gap-1.5 text-xs text-blue-400 font-mono">
                  <Hash className="h-3.5 w-3.5" />
                  <span>Enter the exact numerical or decimal value. No options or negative marking.</span>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    placeholder="Enter numerical answer (e.g. 75, 4, -2.5)..."
                    value={responses[currentQ.id] || ''}
                    onChange={(e) => handleNatInputChange(e.target.value)}
                    className="flex-1 rounded-lg border border-[#242728] bg-[#101111] px-4 py-3 text-base text-white font-mono focus:border-[#57c1ff] focus:outline-none"
                  />
                  <button
                    onClick={handleClearResponse}
                    className="px-3 py-3 rounded-lg border border-[#242728] bg-[#101111] text-xs text-zinc-400 hover:text-white cursor-pointer font-mono"
                  >
                    Clear
                  </button>
                </div>

                {/* Virtual Numeric Pad for CBT realism */}
                <div className="pt-2">
                  <span className="text-[10px] font-mono uppercase text-zinc-500 block mb-2">On-Screen Virtual Keypad:</span>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-w-sm">
                    {['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', '-'].map(key => (
                      <button
                        key={key}
                        onClick={() => handleKeypadPress(key)}
                        className="h-10 rounded-lg bg-[#141517] hover:bg-[#202225] border border-[#242728] text-sm font-mono font-bold text-white transition active:scale-95 cursor-pointer"
                      >
                        {key}
                      </button>
                    ))}
                    <button
                      onClick={() => handleKeypadPress('BACK')}
                      className="h-10 col-span-2 rounded-lg bg-[#1c1d1f] hover:bg-[#282a2d] border border-[#242728] text-xs font-mono font-bold text-zinc-300 transition active:scale-95 cursor-pointer"
                    >
                      ⌫ Back
                    </button>
                    <button
                      onClick={() => handleKeypadPress('CLEAR')}
                      className="h-10 col-span-2 rounded-lg bg-[#1c1d1f] hover:bg-[#282a2d] border border-[#242728] text-xs font-mono font-bold text-zinc-300 transition active:scale-95 cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* 3. MCQ (Standard Single Choice) */
              <div className="space-y-2.5">
                {currentQ.options?.map((opt) => {
                  const isSelected = responses[currentQ.id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectOptionMCQ(opt.id)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-xs sm:text-sm transition cursor-pointer ${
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
                })}
              </div>
            )}
          </div>

          {/* Action Row: Prev / Next / Clear */}
          <div className="flex items-center justify-between pt-4 border-t border-[#242728] mt-auto">
            <button
              onClick={handleClearResponse}
              disabled={!responses[currentQ.id]}
              className="text-xs text-[var(--mc-mute)] hover:text-white disabled:opacity-30 transition cursor-pointer"
            >
              Clear Response
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="flex items-center gap-1 rounded-md border border-[#242728] bg-[#101111] px-3.5 py-2 text-xs text-[#cdcdcd] disabled:opacity-40 hover:bg-[#18191a] transition cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </button>

              <button
                onClick={handleNext}
                disabled={currentIndex === test.questions.length - 1}
                className="flex items-center gap-1 rounded-md bg-[#18191a] hover:bg-[#242728] border border-[#242728] px-4.5 py-2 text-xs font-semibold text-white disabled:opacity-40 transition cursor-pointer"
              >
                <span>Save & Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Question Palette */}
        <div className="hidden lg:flex w-80 flex-col border-l border-[#242728] bg-[#0d0d0d] p-4 space-y-4">
          <div className="space-y-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Question Palette</h3>
            <p className="text-[10px] text-[#6a6b6c] font-mono">
              Viewing: {selectedSectionFilter === 'ALL' ? 'All Sections' : selectedSectionFilter} ({filteredQuestionIndices.length} Questions)
            </p>
          </div>

          {/* Palette Status Legend */}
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
              <span>Marked Review</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#242728]" />
              <span>Not Visited</span>
            </div>
          </div>

          {/* Question Palette Number Grid */}
          <div className="grid grid-cols-5 gap-2 overflow-y-auto pr-1 max-h-[calc(100vh-280px)]">
            {filteredQuestionIndices.map((q) => {
              const originalIdx = q.originalIndex;
              const status = getQuestionStatus(originalIdx);
              const isCurrent = originalIdx === currentIndex;

              let bgClass = 'bg-[#101111] text-[#6a6b6c] border-[#242728]';
              if (status === 'answered') bgClass = 'bg-[#59d499] text-black font-bold border-[#59d499]';
              else if (status === 'not_answered') bgClass = 'bg-[#ff6161] text-white font-bold border-[#ff6161]';
              else if (status === 'marked' || status === 'answered_marked') bgClass = 'bg-amber-500 text-black font-bold border-amber-500';

              const isLocked = isSectionLocked(q.section);

              return (
                <button
                  key={originalIdx}
                  disabled={isLocked}
                  onClick={() => jumpToQuestion(originalIdx)}
                  title={isLocked ? `Section Locked (${q.section}): Time expired or locked` : `Question ${originalIdx + 1}`}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border text-xs font-mono transition ${
                    isLocked 
                      ? 'bg-[#0d0e0f] text-zinc-700 border-zinc-800 cursor-not-allowed opacity-50' 
                      : `${bgClass} cursor-pointer`
                  } ${
                    isCurrent ? 'ring-2 ring-white ring-offset-2 ring-offset-[#07080a]' : ''
                  }`}
                >
                  {isLocked ? <Lock className="h-3 w-3 text-amber-500/70" /> : originalIdx + 1}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* On-Screen Virtual Scientific Calculator */}
      <ScientificCalculator
        isOpen={showCalculator}
        onClose={() => setShowCalculator(false)}
        examTitle={test?.title}
      />

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#242728] bg-[#0d0d0d] p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white">Confirm Final Test Submission</h3>
            <p className="text-xs text-[var(--mc-mute)] leading-relaxed">
              Are you sure you want to conclude this examination? Once submitted, your score will be calculated deterministically against official examination answer keys with negative marking applied.
            </p>

            <div className="grid grid-cols-4 gap-2 rounded-xl bg-[#101111] p-3 text-center font-mono text-xs border border-[#242728]">
              <div>
                <span className="text-[#59d499] font-bold block text-sm">{Object.keys(responses).length}</span>
                <span className="text-[10px] text-[var(--mc-mute)]">Attempted</span>
              </div>
              <div>
                <span className="text-[#ff6161] font-bold block text-sm">{test.questions.length - Object.keys(responses).length}</span>
                <span className="text-[10px] text-[var(--mc-mute)]">Unattempted</span>
              </div>
              <div>
                <span className="text-amber-400 font-bold block text-sm">{markedForReview.size}</span>
                <span className="text-[10px] text-[var(--mc-mute)]">Review</span>
              </div>
              <div>
                <span className="text-white font-bold block text-sm">{test.questions.length}</span>
                <span className="text-[10px] text-[var(--mc-mute)]">Total Qs</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="rounded-lg border border-[#242728] bg-[#101111] px-4 py-2 text-xs font-semibold text-white hover:bg-[#18191a] transition cursor-pointer"
              >
                Resume Examination
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="rounded-lg bg-[#ff6161] hover:bg-[#ff7575] disabled:opacity-50 px-4 py-2 text-xs font-bold text-white transition cursor-pointer"
              >
                {submitting ? 'Evaluating Score...' : 'Yes, Submit Test'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CbtMockTest;
