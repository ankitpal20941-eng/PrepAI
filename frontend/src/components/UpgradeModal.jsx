import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Check, X, ShieldAlert, ArrowRight, Zap, Flame } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

const UpgradeModal = () => {
  const {
    upgradeModalOpen,
    closeUpgradeModal,
    upgradeModalProps,
    plans,
    startCheckout,
    dailyUsage
  } = useSubscription();

  const navigate = useNavigate();

  if (!upgradeModalOpen) return null;

  const isDailyLimit = upgradeModalProps.reason === 'daily_limit';
  const paidPlans = plans.filter(p => p.id !== 'free');

  const handleSelectPlan = (plan) => {
    startCheckout(plan);
  };

  const handleGoToPricing = () => {
    closeUpgradeModal();
    navigate('/pricing');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 sm:p-8 shadow-2xl text-[var(--mc-ink)] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={closeUpgradeModal}
          className="absolute right-4 top-4 rounded-lg p-2 text-[var(--mc-mute)] hover:bg-[#1a1b1d] hover:text-white cursor-pointer transition-all duration-200 hover:scale-110 active:scale-95"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-400">
            {isDailyLimit ? <ShieldAlert className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
            <span>{isDailyLimit ? 'DAILY QUOTA REACHED' : 'PREMIUM BENEFIT'}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {isDailyLimit ? 'Daily Mock Test Limit Reached!' : upgradeModalProps.title}
          </h2>

          <p className="text-sm text-[var(--mc-mute)] max-w-xl mx-auto leading-relaxed">
            {isDailyLimit ? (
              <>
                You have completed all <span className="text-white font-semibold">{dailyUsage.mockTestsUsed} of {dailyUsage.dailyMockTestLimit}</span> free mock tests available today.
                Upgrade your PrepAI plan to continue practising without waiting for tomorrow's reset!
              </>
            ) : (
              upgradeModalProps.message || 'Upgrade your plan to unlock unlimited preparation tools, AI simulations, and in-depth analytics.'
            )}
          </p>
        </div>

        {/* 3 Paid Tier Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {paidPlans.map((plan) => {
            const isAnnual = plan.id === 'annual_pro';
            const isPro = plan.id === 'pro';

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-xl p-5 border transition-all duration-300 hover:-translate-y-1 ${
                  isPro 
                    ? 'border-[#ff6161]/50 bg-gradient-to-b from-[#ff6161]/10 via-[#101111] to-[#0d0d0d] shadow-lg shadow-[#ff6161]/5 hover:border-[#ff6161] hover:shadow-[#ff6161]/20' 
                    : isAnnual 
                      ? 'border-emerald-500/40 bg-[#101111] hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/10' 
                      : 'border-[var(--mc-hairline)] bg-[#0d0d0d] hover:border-zinc-700 hover:shadow-md'
                }`}
              >
                {/* Popular or Best Value Badge */}
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#ff6161] px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
                {isAnnual && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-bold text-black uppercase tracking-wider">
                    Best Value
                  </span>
                )}

                <div>
                  <h3 className="text-base font-semibold text-white">{plan.name}</h3>
                  <p className="text-xs text-[var(--mc-mute)] mt-1">{plan.targetAudience}</p>

                  <div className="mt-4 mb-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-white">₹{plan.price}</span>
                      <span className="text-xs text-[var(--mc-mute)]">/{plan.billingCycle === 'yearly' ? 'year' : 'month'}</span>
                    </div>
                    {isAnnual && (
                      <p className="text-[11px] text-emerald-400 font-medium mt-1">
                        Approx. ₹125/month (Save 37%)
                      </p>
                    )}
                  </div>

                  <ul className="space-y-2 text-xs text-[var(--mc-mute)] mb-6">
                    <li className="flex items-center gap-2 text-white">
                      <Check className="h-3.5 w-3.5 text-[#59d499] flex-shrink-0" />
                      <span><strong>{plan.dailyMockTestLimit}</strong> tests/day</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-[#59d499] flex-shrink-0" />
                      <span>{plan.aiQueryDailyLimit} AI Tutor queries/day</span>
                    </li>
                    {plan.permissions?.voiceInterview && (
                      <li className="flex items-center gap-2 text-amber-300">
                        <Flame className="h-3.5 w-3.5 text-amber-400 flex-shrink-0" />
                        <span>AI Voice Interviews</span>
                      </li>
                    )}
                    {plan.permissions?.advancedAnalytics && (
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-[#59d499] flex-shrink-0" />
                        <span>Advanced Analytics & Weakness</span>
                      </li>
                    )}
                    {plan.permissions?.resumeAnalyzer && (
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-[#59d499] flex-shrink-0" />
                        <span>Resume ATS Scanner</span>
                      </li>
                    )}
                  </ul>
                </div>

                <button
                  onClick={() => handleSelectPlan(plan)}
                  className={`w-full rounded-lg py-2.5 text-xs font-semibold cursor-pointer transition-all duration-200 transform hover:scale-[1.04] active:scale-[0.97] flex items-center justify-center gap-1.5 ${
                    isPro 
                      ? 'bg-[#ff6161] hover:bg-[#ff7575] text-white shadow-md hover:shadow-lg hover:shadow-[#ff6161]/30' 
                      : 'bg-[#18191a] hover:bg-[#242728] text-white border border-[var(--mc-hairline)] hover:border-zinc-500 hover:shadow-md'
                  }`}
                >
                  <Zap className="h-3.5 w-3.5" />
                  <span>Upgrade to {plan.name.replace(' Plan', '')}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Modal Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[var(--mc-hairline)] text-xs">
          <button
            onClick={closeUpgradeModal}
            className="text-[var(--mc-mute)] hover:text-white cursor-pointer transition-colors order-2 sm:order-1"
          >
            Continue with Free Plan (Wait for midnight reset)
          </button>

          <button
            onClick={handleGoToPricing}
            className="inline-flex items-center gap-1.5 font-medium text-[#57c1ff] hover:underline cursor-pointer transition order-1 sm:order-2"
          >
            <span>Compare all 4 plans & full feature breakdown</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpgradeModal;
