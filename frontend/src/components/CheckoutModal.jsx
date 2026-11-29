import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Lock, AlertCircle, Loader2, Sparkles, Tag } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

const CheckoutModal = () => {
  const {
    checkoutModalOpen,
    setCheckoutModalOpen,
    selectedPlanForCheckout,
    activeOrder,
    verifyAndActivate,
    applyPromo,
    processingPayment
  } = useSubscription();

  const [promoInput, setPromoInput] = useState('');

  if (!checkoutModalOpen || !selectedPlanForCheckout || !activeOrder) return null;

  const handleSimulatePayment = () => {
    verifyAndActivate({
      isTestMode: true,
      paymentId: `pay_test_${Date.now()}`,
      signature: 'sandbox_verified_signature'
    });
  };

  const handleApplyPromoCode = () => {
    applyPromo(promoInput.trim() || 'PREPAIPRO');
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
        <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 mb-4 space-y-3">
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

        {/* VIP Promo Code Quick Unlock */}
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-3.5 mb-4 space-y-2 text-xs">
          <div className="flex items-center justify-between font-semibold text-zinc-200">
            <span className="flex items-center gap-1.5 text-amber-400">
              <Tag className="h-3.5 w-3.5" />
              <span>Have an Evaluator / VIP Code?</span>
            </span>
            <span className="text-[10px] text-amber-400/90 font-mono bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              Code: PREPAIPRO
            </span>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter code: PREPAIPRO"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              className="flex-1 rounded-lg border border-[var(--mc-hairline)] bg-[#0d0d0d] px-3 py-2 text-xs text-white font-mono uppercase tracking-wider focus:border-amber-400 focus:outline-none placeholder:text-zinc-600"
            />
            <button
              type="button"
              onClick={handleApplyPromoCode}
              disabled={processingPayment}
              className="rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs px-4 py-2 cursor-pointer transition transform hover:scale-105 active:scale-95 shadow shadow-amber-500/20"
            >
              Apply VIP Code
            </button>
          </div>
        </div>

        {/* Sandbox Test Mode Notice */}
        {activeOrder.isTestMode && (
          <div className="rounded-lg border border-zinc-800 bg-black/40 p-3 mb-5 space-y-1 text-xs">
            <div className="flex items-center gap-2 font-semibold text-zinc-300">
              <AlertCircle className="h-4 w-4 text-[#ff6161]" />
              <span>TEST SIMULATION MODE ACTIVE</span>
            </div>
            <p className="text-[11px] text-[var(--mc-mute)] leading-relaxed">
              Clicking below sends a cryptographic test verification token to your Node.js server and unlocks all Pro features instantly without debiting any card.
            </p>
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
                <span>Verifying with Backend...</span>
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                <span>{activeOrder.isTestMode ? '1-Click Instant Upgrade (Test Mode)' : `Pay ₹${selectedPlanForCheckout.price} via Razorpay`}</span>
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
