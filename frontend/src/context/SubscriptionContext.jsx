import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../lib/api';
import toast from 'react-hot-toast';

export const SubscriptionContext = createContext(null);

export const SubscriptionProvider = ({ children }) => {
  const [plans, setPlans] = useState([]);
  const [subscription, setSubscription] = useState(null);
  const [dailyUsage, setDailyUsage] = useState({
    mockTestsUsed: 0,
    dailyMockTestLimit: 3,
    mockTestsRemaining: 3,
    isLimitReached: false,
    nextResetTime: null,
    planId: 'free',
    planName: 'Free Plan'
  });
  const [gatewayConfig, setGatewayConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  // Upgrade Modal State
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [upgradeModalProps, setUpgradeModalProps] = useState({
    title: 'Upgrade to PrepAI Premium',
    reason: 'daily_limit',
    featureName: '',
    message: ''
  });

  // Checkout / Test Modal State
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState(null);
  const [activeOrder, setActiveOrder] = useState(null);
  const [processingPayment, setProcessingPayment] = useState(false);

  // Fetch all subscription plans
  const fetchPlans = useCallback(async () => {
    try {
      const res = await api.get('/api/subscription/plans');
      if (res.data && Array.isArray(res.data)) {
        setPlans(res.data);
      }
    } catch (err) {
      console.warn('[Subscription] Failed to load plans:', err.message);
    }
  }, []);

  // Fetch user's subscription status and daily usage
  const refreshSubscription = useCallback(async () => {
    try {
      const [statusRes, usageRes, configRes] = await Promise.allSettled([
        api.get('/api/subscription/status'),
        api.get('/api/subscription/usage/daily'),
        api.get('/api/subscription/config')
      ]);

      if (statusRes.status === 'fulfilled' && statusRes.value.data) {
        setSubscription(statusRes.value.data);
      }
      if (usageRes.status === 'fulfilled' && usageRes.value.data) {
        setDailyUsage(usageRes.value.data);
      }
      if (configRes.status === 'fulfilled' && configRes.value.data) {
        setGatewayConfig(configRes.value.data);
      }
    } catch (err) {
      console.warn('[Subscription] Failed to refresh subscription status:', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlans();
    refreshSubscription();
  }, [fetchPlans, refreshSubscription]);

  // Open contextual upgrade modal
  const openUpgradeModal = (options = {}) => {
    setUpgradeModalProps({
      title: options.title || 'Upgrade to PrepAI Premium',
      reason: options.reason || 'daily_limit',
      featureName: options.featureName || '',
      message: options.message || ''
    });
    setUpgradeModalOpen(true);
  };

  const closeUpgradeModal = () => {
    setUpgradeModalOpen(false);
  };

  // Start checkout flow for a chosen plan
  const startCheckout = async (plan) => {
    try {
      setProcessingPayment(true);
      const res = await api.post('/api/subscription/checkout', {
        planId: plan.id,
        billingCycle: plan.billingCycle || 'monthly'
      });

      setSelectedPlanForCheckout(plan);
      setActiveOrder(res.data);
      setUpgradeModalOpen(false);
      setCheckoutModalOpen(true);
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Checkout failed');
    } finally {
      setProcessingPayment(false);
    }
  };

  // Confirm payment & activate subscription
  const verifyAndActivate = async ({ isTestMode = false, paymentId, signature }) => {
    if (!selectedPlanForCheckout || !activeOrder) return;
    try {
      setProcessingPayment(true);
      const res = await api.post('/api/subscription/verify-payment', {
        planId: selectedPlanForCheckout.id,
        orderId: activeOrder.orderId,
        paymentId: paymentId || `pay_test_${Date.now()}`,
        signature: signature || 'sandbox_test_signature',
        isTestMode: Boolean(isTestMode || activeOrder.isTestMode)
      });

      toast.success(res.data.message || 'Successfully upgraded to ' + selectedPlanForCheckout.name + '!', {
        icon: '🎉',
        duration: 5000
      });

      setCheckoutModalOpen(false);
      setSelectedPlanForCheckout(null);
      setActiveOrder(null);
      await refreshSubscription();
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Payment verification failed');
    } finally {
      setProcessingPayment(false);
    }
  };

  // Cancel subscription
  const cancelSubscription = async () => {
    try {
      const res = await api.post('/api/subscription/cancel');
      toast.success(res.data.message || 'Subscription cancelled successfully');
      await refreshSubscription();
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Cancellation failed');
    }
  };

  // Apply VIP / Evaluator Promo Code
  const applyPromo = async (promoCode) => {
    try {
      setProcessingPayment(true);
      const res = await api.post('/api/subscription/apply-promo', { promoCode });
      toast.success(res.data.message || 'VIP Code Applied! Upgraded to Pro Plan.', {
        icon: '🎉',
        duration: 5000
      });
      setCheckoutModalOpen(false);
      setUpgradeModalOpen(false);
      await refreshSubscription();
      return true;
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Invalid promo code');
      return false;
    } finally {
      setProcessingPayment(false);
    }
  };

  const currentPlan = subscription?.plan || { id: 'free', name: 'Free Plan', tier: 'free' };

  return (
    <SubscriptionContext.Provider
      value={{
        plans,
        currentPlan,
        subscription,
        dailyUsage,
        gatewayConfig,
        loading,
        refreshSubscription,
        openUpgradeModal,
        closeUpgradeModal,
        upgradeModalOpen,
        upgradeModalProps,
        checkoutModalOpen,
        setCheckoutModalOpen,
        selectedPlanForCheckout,
        activeOrder,
        startCheckout,
        verifyAndActivate,
        applyPromo,
        cancelSubscription,
        processingPayment
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};
