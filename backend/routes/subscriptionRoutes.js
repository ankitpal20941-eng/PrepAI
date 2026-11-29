const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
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
} = require('../controllers/subscriptionController');

// Public pricing & gateway config
router.get('/plans', getPricingPlans);
router.get('/config', getPaymentGatewayConfig);

// Protected user subscription & usage routes
router.get('/status', auth, getSubscriptionStatus);
router.get('/usage/daily', auth, getDailyUsageDetails);
router.post('/checkout', auth, checkoutSubscription);
router.post('/verify-payment', auth, verifyPayment);
router.post('/apply-promo', auth, applyPromoCode);
router.post('/cancel', auth, cancelSubscription);

// Admin pricing & subscription management routes
router.get('/admin/metrics', auth, adminGetSubscriptionMetrics);
router.put('/admin/plans/:planId', auth, adminUpdatePricingPlan);
router.put('/admin/limits', auth, adminUpdateUsageLimits);

module.exports = router;
