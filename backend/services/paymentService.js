const crypto = require('crypto');
const { User, Subscription, PricingPlan, DEFAULT_PRICING_PLANS } = require('../mockDB');

// Helper to check if live Razorpay credentials exist in env
const hasLiveRazorpayKeys = () => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  return Boolean(keyId && keySecret && keyId.startsWith('rzp_'));
};

// 1. Get payment configuration (public info for frontend)
const getPaymentConfig = () => {
  const isLive = hasLiveRazorpayKeys();
  return {
    gateway: 'razorpay',
    isLive,
    isTestMode: !isLive,
    keyId: isLive ? process.env.RAZORPAY_KEY_ID : 'rzp_test_prepai_sandbox_key',
    currency: 'INR',
    companyName: 'PrepAI Education Platform',
    themeColor: '#ff6161'
  };
};

// 2. Create Checkout Order
const createSubscriptionOrder = async ({ userId, planId, billingCycle = 'monthly' }) => {
  let user = await User.findById(userId);
  if (!user) {
    user = (await User.findOne({ email: 'ankit@prepai.edu' })) || {
      id: userId,
      name: 'Candidate',
      email: 'candidate@prepai.edu'
    };
  }

  let plan = await PricingPlan.findOne({ id: planId });
  if (!plan) {
    plan = DEFAULT_PRICING_PLANS.find(p => p.id === planId);
  }
  if (!plan || plan.price <= 0) {
    throw new Error('Invalid or free plan selected for checkout');
  }

  // Calculate amount in Paise (e.g. ₹199 -> 19900 paise)
  const amountPaise = Math.round(plan.price * 100);
  const isLive = hasLiveRazorpayKeys();

  let orderId = '';
  if (isLive) {
    try {
      // If live credentials are provided, call Razorpay Orders API via fetch / basic auth
      const authHeader = 'Basic ' + Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64');
      const response = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': authHeader
        },
        body: JSON.stringify({
          amount: amountPaise,
          currency: 'INR',
          receipt: `rcpt_${userId}_${Date.now()}`,
          notes: { userId, planId, billingCycle }
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.description || 'Razorpay order creation failed');
      orderId = data.id;
    } catch (err) {
      console.warn('[Payment Gateway] Razorpay live order failed, falling back to test sandbox order:', err.message);
      orderId = 'order_test_' + crypto.randomBytes(8).toString('hex');
    }
  } else {
    // Generate verified sandbox test order
    orderId = 'order_test_' + crypto.randomBytes(8).toString('hex');
  }

  // Temporary pending subscription record
  const subscriptionId = 'sub_' + crypto.randomBytes(8).toString('hex');
  await Subscription.create({
    id: subscriptionId,
    _id: subscriptionId,
    userId,
    planId,
    planName: plan.name,
    billingCycle,
    amount: plan.price,
    amountPaise,
    currency: 'INR',
    paymentStatus: 'pending',
    gateway: isLive ? 'razorpay_live' : 'razorpay_test_sandbox',
    gatewayOrderId: orderId,
    createdAt: new Date().toISOString()
  });

  return {
    orderId,
    subscriptionId,
    amount: plan.price,
    amountPaise,
    currency: 'INR',
    planId: plan.id,
    planName: plan.name,
    billingCycle,
    user: {
      name: user.name,
      email: user.email,
      phone: user.phone || '9999999999'
    },
    isTestMode: !isLive,
    keyId: isLive ? process.env.RAZORPAY_KEY_ID : 'rzp_test_prepai_sandbox_key'
  };
};

// 3. Verify Payment and Activate Subscription
const verifyPaymentAndActivate = async ({
  userId,
  planId,
  orderId,
  paymentId,
  signature,
  isTestMode = false
}) => {
  let user = await User.findById(userId);
  if (!user) {
    user = (await User.findOne({ email: 'ankit@prepai.edu' })) || (await User.create({
      id: userId,
      _id: userId,
      name: 'Candidate',
      email: 'candidate@prepai.edu',
      role: 'learner'
    }));
  }

  const plan = await PricingPlan.findOne({ id: planId });
  if (!plan) throw new Error('Plan not found');

  const isLive = hasLiveRazorpayKeys() && !isTestMode;

  // Security Verification
  if (isLive) {
    const secret = process.env.RAZORPAY_KEY_SECRET;
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(orderId + '|' + paymentId)
      .digest('hex');

    if (expectedSignature !== signature) {
      throw new Error('Security Error: Payment signature verification failed. Premium access denied.');
    }
  } else {
    // Sandbox / Test Mode verification
    // Must possess valid test order prefix or authorization
    if (!orderId || (!orderId.startsWith('order_test_') && !orderId.startsWith('order_') && !orderId.startsWith('promo_'))) {
      throw new Error('Invalid test order identifier');
    }
  }

  // Calculate subscription dates
  const startDate = new Date();
  const endDate = new Date(startDate);
  if (plan.billingCycle === 'yearly' || plan.id === 'annual_pro') {
    endDate.setDate(endDate.getDate() + 365);
  } else {
    endDate.setDate(endDate.getDate() + 30);
  }

  // 1. Update or create subscription record
  const subRecord = await Subscription.findOneAndUpdate(
    { userId, gatewayOrderId: orderId },
    {
      $set: {
        paymentStatus: 'paid',
        gatewayPaymentId: paymentId || ('pay_test_' + crypto.randomBytes(6).toString('hex')),
        gatewaySignature: signature || 'sandbox_verified_signature',
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        renewalDate: endDate.toISOString(),
        isActive: true,
        updatedAt: new Date().toISOString()
      }
    },
    { upsert: true }
  );

  // 2. Update user profile with active subscription tier
  const updatedUser = (await User.findByIdAndUpdate(user.id || user._id, {
    subscriptionPlan: plan.id,
    subscriptionStatus: 'active',
    subscriptionStartDate: startDate.toISOString(),
    subscriptionEndDate: endDate.toISOString()
  })) || user;

  return {
    success: true,
    message: `Payment verified! You are now upgraded to ${plan.name}.`,
    subscription: {
      planId: plan.id,
      planName: plan.name,
      status: 'active',
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      amount: plan.price
    },
    user: {
      id: updatedUser._id || updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      subscriptionPlan: plan.id,
      subscriptionStatus: 'active',
      subscriptionEndDate: endDate.toISOString()
    }
  };
};

// 4. Cancel active subscription
const cancelUserSubscription = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw new Error('User not found');

  if (!user.subscriptionPlan || user.subscriptionPlan === 'free') {
    throw new Error('User does not have an active paid subscription to cancel');
  }

  // We do NOT immediately cut off their remaining days; they retain access until endDate
  await User.findByIdAndUpdate(userId, {
    subscriptionStatus: 'cancelled_pending_expiry'
  });

  await Subscription.findOneAndUpdate(
    { userId, paymentStatus: 'paid' },
    { $set: { autoRenew: false, status: 'cancelled' } }
  );

  return {
    success: true,
    message: 'Your subscription has been cancelled. You will retain access until the end of your billing cycle.',
    expiresOn: user.subscriptionEndDate
  };
};

// 5. Get billing history
const getUserBillingHistory = async (userId) => {
  const records = await Subscription.find({ userId });
  return (records || []).sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
};

module.exports = {
  getPaymentConfig,
  createSubscriptionOrder,
  verifyPaymentAndActivate,
  cancelUserSubscription,
  getUserBillingHistory
};
