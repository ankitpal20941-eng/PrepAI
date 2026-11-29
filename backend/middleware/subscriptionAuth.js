const { getUserPlan } = require('../services/subscriptionService');

// Middleware to enforce specific feature access based on active plan
const requireFeature = (featureName) => {
  return async (req, res, next) => {
    try {
      const userId = req.user?.id || req.user?._id;
      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized: Authentication required' });
      }

      // Admin always has bypass access
      if (req.user?.role === 'admin') {
        return next();
      }

      const { plan } = await getUserPlan(userId);
      const isAllowed = Boolean(plan.permissions && plan.permissions[featureName]);

      if (!isAllowed) {
        return res.status(403).json({
          error: 'PREMIUM_FEATURE_LOCKED',
          feature: featureName,
          currentPlan: plan.id,
          message: `This feature is exclusive to PrepAI Starter & Pro members. Please upgrade your plan to unlock ${featureName}.`,
          upgradeRequired: true
        });
      }

      req.userPlan = plan;
      next();
    } catch (err) {
      console.error('[Feature Gate Error]:', err.message);
      res.status(500).json({ error: 'Server error during permission verification' });
    }
  };
};

module.exports = {
  requireFeature
};
