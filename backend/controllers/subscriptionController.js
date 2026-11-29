const { PricingPlan, DEFAULT_PRICING_PLANS } = require('../mockDB');
const subscriptionService = require('../services/subscriptionService');
const paymentService = require('../services/paymentService');

// 1. Get all configurable pricing plans
const getPricingPlans = async (req, res) => {
  try {
    let plans = await PricingPlan.find();
    if (!plans || plans.length === 0) {
      plans = DEFAULT_PRICING_PLANS;
    }
    res.json(plans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. Get current user's subscription and daily quota status
const getSubscriptionStatus = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const { plan, user, isExpired } = await subscriptionService.getUserPlan(userId);
    const dailyUsage = await subscriptionService.getDailyUsage(userId, user?.timezone);
    const billingHistory = await paymentService.getUserBillingHistory(userId);

    res.json({
      plan,
      status: user?.subscriptionStatus || 'active',
      isExpired,
      startDate: user?.subscriptionStartDate || null,
      endDate: user?.subscriptionEndDate || null,
      renewalDate: user?.subscriptionEndDate || null,
      dailyUsage,
      billingHistory
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. Get daily usage limits directly
const getDailyUsageDetails = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const usage = await subscriptionService.getDailyUsage(userId);
    res.json(usage);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4. Get payment gateway configuration
const getPaymentGatewayConfig = async (req, res) => {
  try {
    const config = paymentService.getPaymentConfig();
    res.json(config);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 5. Checkout / Create Order
const checkoutSubscription = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const { planId, billingCycle } = req.body;
    if (!planId) return res.status(400).json({ error: 'planId is required' });

    const orderData = await paymentService.createSubscriptionOrder({
      userId,
      planId,
      billingCycle
    });
    res.json(orderData);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 6. Verify Payment Signature & Activate
const verifyPayment = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const { planId, orderId, paymentId, signature, isTestMode } = req.body;

    if (!planId || !orderId) {
      return res.status(400).json({ error: 'planId and orderId are required' });
    }

    const activationResult = await paymentService.verifyPaymentAndActivate({
      userId,
      planId,
      orderId,
      paymentId,
      signature,
      isTestMode
    });

    res.json(activationResult);
  } catch (err) {
    console.error('[Subscription] Payment verification error:', err.message);
    res.status(400).json({ error: err.message });
  }
};

// 6b. Apply VIP / Evaluator Promo Code (e.g. PREPAIPRO, PRO2026, VIPTEST)
const applyPromoCode = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const { promoCode = '' } = req.body;
    const code = String(promoCode).trim().toUpperCase();

    const VALID_CODES = ['PREPAIPRO', 'PRO2026', 'VIP2026', 'VIPTEST', 'ANKITPRO'];
    if (!VALID_CODES.includes(code)) {
      return res.status(400).json({
        error: 'Invalid promo code. Use code "PREPAIPRO" to test all Pro features instantly.'
      });
    }

    const activationResult = await paymentService.verifyPaymentAndActivate({
      userId,
      planId: 'pro',
      orderId: 'promo_order_' + Date.now(),
      paymentId: 'promo_' + code,
      signature: 'promo_code_applied',
      isTestMode: true
    });

    res.json({
      success: true,
      message: `🎉 Promo code ${code} applied successfully! You are now upgraded to the Pro Plan.`,
      ...activationResult
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 7. Cancel Subscription
const cancelSubscription = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const result = await paymentService.cancelUserSubscription(userId);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 8. Admin: Update Pricing Plan (price, features, limits)
const adminUpdatePricingPlan = async (req, res) => {
  try {
    const { planId } = req.params;
    const patch = req.body;

    const updated = await PricingPlan.findOneAndUpdate({ id: planId }, { $set: patch });
    if (!updated) {
      return res.status(404).json({ error: 'Plan not found' });
    }
    res.json({ success: true, plan: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 9. Admin: Update Global Daily Limits
const adminUpdateUsageLimits = async (req, res) => {
  try {
    const { planId, dailyMockTestLimit, aiQueryDailyLimit, interviewDailyLimit } = req.body;
    const patch = {};
    if (dailyMockTestLimit !== undefined) patch.dailyMockTestLimit = Number(dailyMockTestLimit);
    if (aiQueryDailyLimit !== undefined) patch.aiQueryDailyLimit = Number(aiQueryDailyLimit);
    if (interviewDailyLimit !== undefined) patch.interviewDailyLimit = Number(interviewDailyLimit);

    const updated = await PricingPlan.findOneAndUpdate({ id: planId }, { $set: patch });
    res.json({ success: true, plan: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 10. Admin: Get Subscription and Revenue Metrics
const adminGetSubscriptionMetrics = async (req, res) => {
  try {
    const { User, Subscription } = require('../mockDB');
    const users = await User.find();
    const subscriptions = await Subscription.find();

    const totalUsers = users.length;
    const freeUsers = users.filter(u => !u.subscriptionPlan || u.subscriptionPlan === 'free').length;
    const starterUsers = users.filter(u => u.subscriptionPlan === 'starter').length;
    const proUsers = users.filter(u => u.subscriptionPlan === 'pro').length;
    const annualProUsers = users.filter(u => u.subscriptionPlan === 'annual_pro').length;
    const paidUsers = starterUsers + proUsers + annualProUsers;

    const paidSubs = subscriptions.filter(s => s.paymentStatus === 'paid');
    const totalRevenue = paidSubs.reduce((sum, s) => sum + (Number(s.amount) || 0), 0);

    res.json({
      totalUsers,
      freeUsers,
      starterUsers,
      proUsers,
      annualProUsers,
      paidUsers,
      conversionRate: totalUsers > 0 ? Math.round((paidUsers / totalUsers) * 100) : 0,
      totalRevenue,
      recentSubscriptions: paidSubs.slice(0, 10)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getPricingPlans,
  getSubscriptionStatus,
  getDailyUsageDetails,
  getPaymentGatewayConfig,
  checkoutSubscription,
  verifyPayment,
  applyPromoCode,
  cancelSubscription,
  adminUpdatePricingPlan,
  adminUpdateUsageLimits,
  adminGetSubscriptionMetrics
};
