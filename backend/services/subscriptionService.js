const { User, Subscription, DailyUsage, PricingPlan, TestAttempt, DEFAULT_PRICING_PLANS } = require('../mockDB');
const crypto = require('crypto');

// Utility: get today's date key in specified timezone (default: Asia/Kolkata)
const getTodayKey = (timezone = 'Asia/Kolkata') => {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    return formatter.format(now); // e.g. "2026-11-29"
  } catch (err) {
    return new Date().toISOString().split('T')[0];
  }
};

// Utility: calculate next midnight reset time (00:00:00 local time) in specified timezone
const getNextResetTime = (timezone = 'Asia/Kolkata') => {
  try {
    const now = new Date();
    // Approximate next midnight in Asia/Kolkata (+05:30)
    // 00:00:00 next day in IST = 18:30:00 UTC previous day
    const todayKey = getTodayKey(timezone);
    const [year, month, day] = todayKey.split('-').map(Number);
    const tomorrowUtc = new Date(Date.UTC(year, month - 1, day + 1, 0, 0, 0));
    // Subtract 5h30m (330 min) for IST
    const nextMidnightUtc = new Date(tomorrowUtc.getTime() - (5.5 * 60 * 60 * 1000));
    return nextMidnightUtc.toISOString();
  } catch (err) {
    const d = new Date();
    d.setHours(24, 0, 0, 0);
    return d.toISOString();
  }
};

// 1. Get or normalize user plan (checks expiry and auto-downgrades if needed)
const getUserPlan = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    // Return default free plan
    const freePlan = (await PricingPlan.findOne({ id: 'free' })) || DEFAULT_PRICING_PLANS[0];
    return { plan: freePlan, user: null, isExpired: false };
  }

  const currentPlanId = user.subscriptionPlan || 'free';
  const status = user.subscriptionStatus || 'active';
  const endDate = user.subscriptionEndDate ? new Date(user.subscriptionEndDate) : null;
  const now = new Date();

  // If user is on a paid plan but the end date has passed, auto-downgrade to free
  if (currentPlanId !== 'free' && endDate && endDate < now) {
    await User.findByIdAndUpdate(userId, {
      subscriptionPlan: 'free',
      subscriptionStatus: 'expired'
    });
    user.subscriptionPlan = 'free';
    user.subscriptionStatus = 'expired';
  }

  let plan = await PricingPlan.findOne({ id: user.subscriptionPlan || 'free' });
  if (!plan) {
    plan = (await PricingPlan.findOne({ id: 'free' })) || DEFAULT_PRICING_PLANS[0];
  }

  return {
    plan,
    user,
    isExpired: user.subscriptionStatus === 'expired'
  };
};

// 2. Get daily usage record for a user
const getDailyUsage = async (userId, timezone = 'Asia/Kolkata') => {
  const { plan, user } = await getUserPlan(userId);
  const dateKey = getTodayKey(user?.timezone || timezone);

  let usage = await DailyUsage.findOne({ userId, dateKey });
  if (!usage) {
    usage = await DailyUsage.create({
      userId,
      dateKey,
      mockTestsUsed: 0,
      aiQueriesUsed: 0,
      interviewSessionsUsed: 0,
      attemptIds: [],
      activeAttemptId: null
    });
  }

  const testLimit = plan.dailyMockTestLimit ?? 3;
  const testsRemaining = Math.max(0, testLimit - (usage.mockTestsUsed || 0));

  return {
    dateKey,
    timezone: user?.timezone || timezone,
    planId: plan.id,
    planName: plan.name,
    mockTestsUsed: usage.mockTestsUsed || 0,
    dailyMockTestLimit: testLimit,
    mockTestsRemaining: testsRemaining,
    aiQueriesUsed: usage.aiQueriesUsed || 0,
    aiQueryDailyLimit: plan.aiQueryDailyLimit ?? 5,
    interviewSessionsUsed: usage.interviewSessionsUsed || 0,
    interviewDailyLimit: plan.interviewDailyLimit ?? 1,
    activeAttemptId: usage.activeAttemptId || null,
    nextResetTime: getNextResetTime(user?.timezone || timezone),
    isLimitReached: (usage.mockTestsUsed || 0) >= testLimit
  };
};

// 3. Check and start / resume a mock test attempt with strict daily quota control
const startOrResumeTestAttempt = async ({ userId, testId, testTitle, durationMinutes, timezone = 'Asia/Kolkata' }) => {
  const { plan, user } = await getUserPlan(userId);
  const dateKey = getTodayKey(user?.timezone || timezone);
  const testLimit = plan.dailyMockTestLimit ?? 3;

  let usage = await DailyUsage.findOne({ userId, dateKey });
  if (!usage) {
    usage = await DailyUsage.create({
      userId,
      dateKey,
      mockTestsUsed: 0,
      aiQueriesUsed: 0,
      interviewSessionsUsed: 0,
      attemptIds: [],
      activeAttemptId: null
    });
  }

  // Check if there is an in-progress attempt for this exact test
  if (usage.activeAttemptId) {
    const existingAttempt = await TestAttempt.findById(usage.activeAttemptId);
    if (existingAttempt && existingAttempt.testId === testId && existingAttempt.status === 'in_progress') {
      const serverDeadlineMs = existingAttempt.serverDeadline
        ? new Date(existingAttempt.serverDeadline).getTime()
        : (new Date(existingAttempt.startedAt).getTime() + (existingAttempt.durationMinutes || 180) * 60 * 1000);
      const remainingSeconds = Math.max(0, Math.floor((serverDeadlineMs - Date.now()) / 1000));

      return {
        allowed: true,
        resumed: true,
        attempt: {
          ...existingAttempt,
          serverDeadline: existingAttempt.serverDeadline || new Date(serverDeadlineMs).toISOString(),
          remainingSeconds
        },
        usage: {
          mockTestsUsed: usage.mockTestsUsed,
          dailyMockTestLimit: testLimit,
          mockTestsRemaining: Math.max(0, testLimit - usage.mockTestsUsed)
        }
      };
    }
  }

  // If starting a NEW attempt, check if daily quota is reached
  if ((usage.mockTestsUsed || 0) >= testLimit) {
    return {
      allowed: false,
      reason: 'DAILY_LIMIT_REACHED',
      message: `Daily Mock Test Limit Reached! You have completed all ${testLimit} mock tests available on your ${plan.name} today.`,
      used: usage.mockTestsUsed,
      limit: testLimit,
      nextResetTime: getNextResetTime(user?.timezone || timezone),
      currentPlan: plan.id,
      upgradeRequired: true
    };
  }

  // Quota allowed: create new attempt with server-side deadline
  const nowMs = Date.now();
  const durMins = durationMinutes || 180;
  const serverDeadline = new Date(nowMs + durMins * 60 * 1000).toISOString();
  const attemptId = 'att_' + crypto.randomBytes(8).toString('hex');
  const newAttempt = await TestAttempt.create({
    id: attemptId,
    _id: attemptId,
    userId,
    testId,
    testTitle: testTitle || 'CBT Mock Test',
    status: 'in_progress',
    durationMinutes: durMins,
    startedAt: new Date(nowMs).toISOString(),
    serverDeadline,
    answers: {},
    markedForReview: [],
    visitedIndices: [0],
    timeSpentSeconds: 0
  });

  // Increment usage count atomically and record active attempt
  const updatedAttemptIds = [...(usage.attemptIds || []), attemptId];
  await DailyUsage.findOneAndUpdate(
    { userId, dateKey },
    {
      $inc: { mockTestsUsed: 1 },
      $set: {
        activeAttemptId: attemptId,
        attemptIds: updatedAttemptIds
      }
    }
  );

  return {
    allowed: true,
    resumed: false,
    attempt: {
      ...newAttempt,
      remainingSeconds: durMins * 60
    },
    usage: {
      mockTestsUsed: (usage.mockTestsUsed || 0) + 1,
      dailyMockTestLimit: testLimit,
      mockTestsRemaining: Math.max(0, testLimit - ((usage.mockTestsUsed || 0) + 1))
    }
  };
};

// 4. Save progress/answers during test (without re-charging quota)
const saveAttemptProgress = async ({ attemptId, userId, answers, timeSpentSeconds, markedForReview, visitedIndices }) => {
  const attempt = await TestAttempt.findById(attemptId);
  if (!attempt) throw new Error('Attempt not found');
  if (attempt.userId !== userId) throw new Error('Unauthorized attempt access');
  if (attempt.status === 'completed') throw new Error('Attempt is already completed');

  // Verify server deadline (with 15s network grace)
  if (attempt.serverDeadline) {
    const isExpired = Date.now() > (new Date(attempt.serverDeadline).getTime() + 15000);
    if (isExpired) {
      throw new Error('Test duration has expired. Test must be submitted now.');
    }
  }

  const patch = {};
  if (answers !== undefined) patch.answers = answers;
  if (timeSpentSeconds !== undefined) patch.timeSpentSeconds = timeSpentSeconds;
  if (markedForReview !== undefined) patch.markedForReview = markedForReview;
  if (visitedIndices !== undefined) patch.visitedIndices = visitedIndices;

  const updated = await TestAttempt.findByIdAndUpdate(attemptId, patch);
  return updated;
};

// 5. Complete test attempt and clear active attempt from daily usage
const completeTestAttempt = async ({ attemptId, userId, resultData }) => {
  const attempt = await TestAttempt.findById(attemptId);
  if (!attempt) throw new Error('Attempt not found');

  const updated = await TestAttempt.findByIdAndUpdate(attemptId, {
    status: 'completed',
    completedAt: new Date().toISOString(),
    ...resultData
  });

  // Clear activeAttemptId in daily usage
  const todayKey = getTodayKey();
  await DailyUsage.findOneAndUpdate(
    { userId, dateKey: todayKey },
    { $set: { activeAttemptId: null } }
  );

  return updated;
};

// 6. Consume AI tutor query
const consumeAiQuery = async (userId) => {
  const { plan, user } = await getUserPlan(userId);
  const dateKey = getTodayKey(user?.timezone);
  const limit = plan.aiQueryDailyLimit ?? 5;

  let usage = await DailyUsage.findOne({ userId, dateKey });
  if (!usage) {
    usage = await DailyUsage.create({
      userId,
      dateKey,
      mockTestsUsed: 0,
      aiQueriesUsed: 0,
      interviewSessionsUsed: 0
    });
  }

  if ((usage.aiQueriesUsed || 0) >= limit) {
    return {
      allowed: false,
      reason: 'AI_QUERY_LIMIT_REACHED',
      message: `You have reached your daily limit of ${limit} AI queries on the ${plan.name}.`,
      used: usage.aiQueriesUsed,
      limit,
      upgradeRequired: true
    };
  }

  await DailyUsage.findOneAndUpdate(
    { userId, dateKey },
    { $inc: { aiQueriesUsed: 1 } }
  );

  return { allowed: true, remaining: limit - ((usage.aiQueriesUsed || 0) + 1) };
};

// 7. Check feature permission (e.g. voiceInterview, resumeAnalyzer, pdfDownload)
const checkFeaturePermission = async (userId, featureName) => {
  const { plan } = await getUserPlan(userId);
  const allowed = Boolean(plan.permissions && plan.permissions[featureName]);
  return {
    allowed,
    feature: featureName,
    planId: plan.id,
    planName: plan.name,
    upgradeRequired: !allowed
  };
};

module.exports = {
  getTodayKey,
  getNextResetTime,
  getUserPlan,
  getDailyUsage,
  startOrResumeTestAttempt,
  saveAttemptProgress,
  completeTestAttempt,
  consumeAiQuery,
  checkFeaturePermission
};
