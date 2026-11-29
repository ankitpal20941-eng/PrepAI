import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Lock, AlertCircle, Loader2 } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

const CheckoutModal = () => {
  const {
    checkoutModalOpen,
    setCheckoutModalOpen,
    selectedPlanForCheckout,
    activeOrder,
    verifyAndActivate,
    processingPayment
  } = useSubscription();

  const [paymentOption, setPaymentOption] = useState('upi');

  if (!checkoutModalOpen || !selectedPlanForCheckout || !activeOrder) return null;

  const handleSimulatePayment = () => {
    verifyAndActivate({
      isTestMode: true,
      paymentId: `pay_test_${Date.now()}`,
      signature: 'sandbox_verified_signature'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 sm:p-8 shadow-2xl text-[var(--mc-ink)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setCheckoutModalOpen(false)}
          className="absolute right-4 top-4 rounded-lg p-2 text-[var(--mc-mute)] hover:bg-[#1a1b1d] hover:text-white cursor-pointer transition-all duration-200 hover:scale-110 active:scale-95"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="h-8 w-8 rounded-lg bg-[#ff6161]/10 flex items-center justify-center border border-[#ff6161]/30">
            <ShieldCheck className="h-4 w-4 text-[#ff6161]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Complete Your Subscription</h2>
            <p className="text-xs text-[var(--mc-mute)]">Encrypted 256-bit SSL Checkout Gateway</p>
          </div>
        </div>

        {/* Plan Summary Card */}
        <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 mb-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-semibold text-white text-sm">{selectedPlanForCheckout.name}</span>
              <p className="text-xs text-[var(--mc-mute)]">{selectedPlanForCheckout.targetAudience}</p>
            </div>
            <div className="text-right">
              <span className="text-xl font-bold text-white">₹{selectedPlanForCheckout.price}</span>
              <p className="text-[10px] text-[var(--mc-mute)]">
                {selectedPlanForCheckout.billingCycle === 'yearly' ? 'billed annually' : 'billed monthly'}
              </p>
            </div>
          </div>

          <div className="border-t border-[var(--mc-hairline)] pt-2.5 flex items-center justify-between text-xs text-[var(--mc-mute)]">
            <span>Includes 18% GST & Platform Access</span>
            <span className="text-emerald-400 font-medium flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" /> Zero Hidden Charges
            </span>
          </div>
        </div>

        {/* Sandbox Test Mode Notice */}
        {activeOrder.isTestMode && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3.5 mb-5 space-y-1.5 text-xs">
            <div className="flex items-center gap-2 font-semibold text-amber-400">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span>TEST SANDBOX MODE ACTIVE</span>
            </div>
            <p className="text-[11px] text-[var(--mc-mute)] leading-relaxed">
              Live Razorpay API keys are not detected in environment variables. 
              The transaction will be cryptographically simulated and verified on your Node.js backend without debiting your bank account.
            </p>
            <div className="font-mono text-[10px] text-zinc-400 bg-black/40 p-1.5 rounded">
              Order ID: {activeOrder.orderId}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="space-y-3">
          <button
            onClick={handleSimulatePayment}
            disabled={processingPayment}
            className="w-full rounded-xl bg-[#ff6161] hover:bg-[#ff7575] disabled:opacity-50 text-white font-semibold py-3 text-sm cursor-pointer transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg shadow-[#ff6161]/25 hover:shadow-xl hover:shadow-[#ff6161]/35"
          >
            {processingPayment ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Verifying Payment with Backend...</span>
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                <span>{activeOrder.isTestMode ? 'Simulate & Verify Payment (Test Mode)' : `Pay ₹${selectedPlanForCheckout.price} via Razorpay`}</span>
              </>
            )}
          </button>

          <p className="text-center text-[10px] text-[var(--mc-mute)]">
            By proceeding, you agree to PrepAI terms of service. You can cancel your subscription at any time from your profile.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
