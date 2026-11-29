import React, { useState } from 'react';
import { 
  Check, 
  X, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  HelpCircle, 
  Clock, 
  ArrowRight,
  Flame,
  Award
} from 'lucide-react';
import { useSubscription } from '../../context/SubscriptionContext';

const Pricing = () => {
  const { plans, currentPlan, subscription, dailyUsage, startCheckout } = useSubscription();
  const [billingPeriod, setBillingPeriod] = useState('monthly'); // 'monthly' | 'yearly'

  const userPlanId = currentPlan?.id || 'free';

  const comparisonRows = [
    {
      feature: 'Mock Tests Allowance',
      free: '3 Tests / day',
      starter: '10 Tests / day',
      pro: '50 Tests / day (Fair-use)',
      annual_pro: '50 Tests / day (Fair-use)'
    },
    {
      feature: 'Basic Score & Marks Report',
      free: true,
      starter: true,
      pro: true,
      annual_pro: true
    },
    {
      feature: 'Section-wise Performance Breakdown',
      free: false,
      starter: true,
      pro: true,
      annual_pro: true
    },
    {
      feature: 'Topic-wise Weakness Detection',
      free: false,
      starter: true,
      pro: true,
      annual_pro: true
    },
    {
      feature: 'Daily AI Tutor Queries',
      free: '5 queries / day',
      starter: '25 queries / day',
      pro: '100 queries / day',
      annual_pro: '100 queries / day'
    },
    {
      feature: 'AI Interview Practice Tracks',
      free: '1 session / day',
      starter: '5 sessions / day',
      pro: '20 sessions / day',
      annual_pro: '20 sessions / day'
    },
    {
      feature: 'Voice Mode Audio Interviews',
      free: false,
      starter: false,
      pro: true,
      annual_pro: true
    },
    {
      feature: 'AI Personalized Study Planner',
      free: 'Basic',
      starter: 'Standard',
      pro: 'Advanced AI Sync',
      annual_pro: 'Advanced AI Sync'
    },
    {
      feature: 'Coding Lab Sandbox (SWE/DSA)',
      free: 'Basic (5 runs/day)',
      starter: 'Expanded (20 runs/day)',
      pro: 'Advanced (100 runs/day)',
      annual_pro: 'Advanced (100 runs/day)'
    },
    {
      feature: 'Resume ATS Scanner & Questions',
      free: false,
      starter: false,
      pro: true,
      annual_pro: true
    },
    {
      feature: 'Downloadable PDF Test Reports',
      free: false,
      starter: true,
      pro: true,
      annual_pro: true
    },
    {
      feature: 'Historical Test Analytics & Trends',
      free: 'Last 5 Tests',
      starter: 'Full History',
      pro: 'Full History + Trends',
      annual_pro: 'Full History + Trends'
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--mc-canvas)] text-[var(--mc-ink)] py-12 px-4 sm:px-6 lg:px-8 rc-grid-pattern">
      <div className="mx-auto max-w-7xl space-y-12">
        
        {/* Header Banner */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ff6161]/30 bg-[#ff6161]/10 px-4 py-1.5 text-xs font-semibold text-[#ff6161]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>PREPAI MEMBERSHIP & PRICING</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Simple, Transparent Plans for Every Aspirant
          </h1>

          <p className="text-sm sm:text-base text-[var(--mc-mute)] leading-relaxed">
            Start completely free with 3 daily mock tests, or upgrade to Starter and Pro tiers to unlock unlimited practice, voice AI interviews, and topic-wise weakness analysis.
          </p>

          {/* Current Plan & Daily Quota Pill */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs">
            <span className="rounded-lg border border-[var(--mc-hairline)] bg-[var(--mc-surface)] px-3 py-1.5 text-zinc-300">
              Active Tier: <strong className="text-white uppercase">{userPlanId.replace('_', ' ')}</strong>
            </span>
            <span className="rounded-lg border border-[var(--mc-hairline)] bg-[var(--mc-surface)] px-3 py-1.5 text-zinc-300">
              Daily Tests: <strong className="text-emerald-400">{dailyUsage.mockTestsUsed} / {dailyUsage.dailyMockTestLimit} used</strong>
            </span>
          </div>
        </div>

        {/* 4 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => {
            const isCurrent = userPlanId === plan.id;
            const isAnnual = plan.id === 'annual_pro';
            const isPro = plan.id === 'pro';

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
                  isCurrent 
                    ? 'border-emerald-500/50 bg-[#0d0f0e] shadow-lg shadow-emerald-500/5' 
                    : isPro 
                      ? 'border-[#ff6161]/60 bg-gradient-to-b from-[#ff6161]/10 via-[#101111] to-[#0a0a0a] shadow-xl shadow-[#ff6161]/10 hover:border-[#ff6161] hover:shadow-[#ff6161]/20' 
                      : isAnnual 
                        ? 'border-amber-500/40 bg-[#101111] hover:border-amber-500/80 hover:shadow-lg hover:shadow-amber-500/10' 
                        : 'border-[var(--mc-hairline)] bg-[var(--mc-surface)] hover:border-zinc-700 hover:shadow-lg'
                }`}
              >
                {/* Badge */}
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#ff6161] px-3 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider shadow">
                    Most Popular
                  </span>
                )}
                {isAnnual && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-500 px-3 py-0.5 text-[10px] font-bold text-black uppercase tracking-wider shadow">
                    Best Value • Save 37%
                  </span>
                )}
                {isCurrent && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-3 py-0.5 text-[10px] font-bold text-black uppercase tracking-wider shadow">
                    Current Plan
                  </span>
                )}

                <div>
                  <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                  <p className="text-xs text-[var(--mc-mute)] mt-1 min-h-[32px]">{plan.targetAudience}</p>

                  {/* Price */}
                  <div className="mt-5 mb-5">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold text-white">₹{plan.price}</span>
                      <span className="text-xs text-[var(--mc-mute)]">
                        /{plan.billingCycle === 'yearly' ? 'year' : plan.billingCycle === 'lifetime' ? 'forever' : 'month'}
                      </span>
                    </div>
                    {isAnnual && (
                      <p className="text-xs text-amber-400 font-medium mt-1">
                        Equivalent to approx. ₹125/month
                      </p>
                    )}
                  </div>

                  {/* Feature Highlights */}
                  <div className="border-t border-[var(--mc-hairline)] pt-4 mb-6">
                    <div className="text-[11px] font-semibold uppercase text-zinc-400 tracking-wider mb-3">
                      Included Capabilities:
                    </div>
                    <ul className="space-y-2.5 text-xs text-[var(--mc-mute)]">
                      <li className="flex items-center gap-2 text-white">
                        <Check className="h-3.5 w-3.5 text-[#59d499] flex-shrink-0" />
                        <span><strong>{plan.dailyMockTestLimit}</strong> Mock tests / day</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-[#59d499] flex-shrink-0" />
                        <span>{plan.aiQueryDailyLimit} AI tutor queries / day</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-[#59d499] flex-shrink-0" />
                        <span>{plan.interviewDailyLimit} Interview sessions / day</span>
                      </li>
                      {plan.permissions?.voiceInterview ? (
                        <li className="flex items-center gap-2 text-amber-300">
                          <Flame className="h-3.5 w-3.5 text-amber-400 flex-shrink-0" />
                          <span>AI Voice Mode Interviews</span>
                        </li>
                      ) : (
                        <li className="flex items-center gap-2 opacity-50">
                          <X className="h-3.5 w-3.5 text-zinc-600 flex-shrink-0" />
                          <span className="line-through">Voice Interviews</span>
                        </li>
                      )}
                      {plan.permissions?.advancedAnalytics ? (
                        <li className="flex items-center gap-2 text-white">
                          <Check className="h-3.5 w-3.5 text-[#59d499] flex-shrink-0" />
                          <span>Advanced Weakness Analytics</span>
                        </li>
                      ) : (
                        <li className="flex items-center gap-2 opacity-50">
                          <X className="h-3.5 w-3.5 text-zinc-600 flex-shrink-0" />
                          <span className="line-through">Weakness Analytics</span>
                        </li>
                      )}
                      {plan.permissions?.resumeAnalyzer && (
                        <li className="flex items-center gap-2 text-white">
                          <Check className="h-3.5 w-3.5 text-[#59d499] flex-shrink-0" />
                          <span>Resume ATS Scanner</span>
                        </li>
                      )}
                      {plan.permissions?.pdfDownload && (
                        <li className="flex items-center gap-2 text-white">
                          <Check className="h-3.5 w-3.5 text-[#59d499] flex-shrink-0" />
                          <span>Downloadable PDF Reports</span>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <div>
                  {isCurrent ? (
                    <button
                      disabled
                      className="w-full rounded-xl py-3 text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-not-allowed opacity-80"
                    >
                      Active Plan
                    </button>
                  ) : plan.price === 0 ? (
                    <button
                      disabled
                      className="w-full rounded-xl py-3 text-xs font-semibold bg-zinc-800 text-zinc-400 cursor-not-allowed opacity-80"
                    >
                      Included by Default
                    </button>
                  ) : (
                    <button
                      onClick={() => startCheckout(plan)}
                      className={`w-full rounded-xl py-3 text-xs font-bold cursor-pointer transition-all duration-200 transform hover:scale-[1.03] active:scale-[0.98] flex items-center justify-center gap-1.5 shadow-md ${
                        isPro 
                          ? 'bg-[#ff6161] hover:bg-[#ff7575] text-white shadow-[#ff6161]/30 hover:shadow-lg hover:shadow-[#ff6161]/40' 
                          : 'bg-[#18191a] hover:bg-[#242728] text-white border border-[var(--mc-hairline)] hover:border-zinc-500 hover:shadow-md'
                      }`}
                    >
                      <Zap className="h-3.5 w-3.5" />
                      <span>Upgrade to {plan.name.replace(' Plan', '')}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Comparison Matrix Table */}
        <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 sm:p-8 space-y-6">
          <div className="border-b border-[var(--mc-hairline)] pb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-white">Detailed Feature Matrix</h2>
            <p className="text-xs text-[var(--mc-mute)]">Comprehensive comparison across all 4 tiers</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--mc-hairline)] text-zinc-400">
                  <th className="py-3 px-4 font-semibold">Feature / Module</th>
                  <th className="py-3 px-4 font-semibold text-center">Free (₹0)</th>
                  <th className="py-3 px-4 font-semibold text-center">Starter (₹99/mo)</th>
                  <th className="py-3 px-4 font-semibold text-center text-[#ff6161]">Pro (₹199/mo)</th>
                  <th className="py-3 px-4 font-semibold text-center text-amber-400">Annual Pro (₹1,499/yr)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--mc-hairline)]">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#121314]/50 transition">
                    <td className="py-3.5 px-4 font-medium text-white">{row.feature}</td>
                    
                    <td className="py-3.5 px-4 text-center text-[var(--mc-mute)]">
                      {typeof row.free === 'boolean' ? (
                        row.free ? <Check className="h-4 w-4 text-[#59d499] mx-auto" /> : <X className="h-4 w-4 text-zinc-600 mx-auto" />
                      ) : row.free}
                    </td>

                    <td className="py-3.5 px-4 text-center text-white">
                      {typeof row.starter === 'boolean' ? (
                        row.starter ? <Check className="h-4 w-4 text-[#59d499] mx-auto" /> : <X className="h-4 w-4 text-zinc-600 mx-auto" />
                      ) : row.starter}
                    </td>

                    <td className="py-3.5 px-4 text-center font-medium text-[#ff6161]">
                      {typeof row.pro === 'boolean' ? (
                        row.pro ? <Check className="h-4 w-4 text-[#59d499] mx-auto" /> : <X className="h-4 w-4 text-zinc-600 mx-auto" />
                      ) : row.pro}
                    </td>

                    <td className="py-3.5 px-4 text-center font-semibold text-amber-400">
                      {typeof row.annual_pro === 'boolean' ? (
                        row.annual_pro ? <Check className="h-4 w-4 text-[#59d499] mx-auto" /> : <X className="h-4 w-4 text-zinc-600 mx-auto" />
                      ) : row.annual_pro}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 sm:p-8 space-y-6">
          <div className="border-b border-[var(--mc-hairline)] pb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-[#57c1ff]" />
              <span>Frequently Asked Questions</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-[var(--mc-mute)] leading-relaxed">
            <div className="space-y-1.5">
              <h3 className="font-semibold text-white">When does the free daily test limit reset?</h3>
              <p>The daily quota resets automatically every night at 12:00 AM (midnight) in your configured account timezone (defaulting to Asia/Kolkata for Indian candidates).</p>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-semibold text-white">What happens if my subscription expires?</h3>
              <p>Your account will gracefully return to the Free Plan. All your past mock test attempts, scores, and analytics history will remain 100% intact and preserved.</p>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-semibold text-white">Can I cancel my paid plan anytime?</h3>
              <p>Yes! You can cancel renewal anytime from your Profile page. You will continue enjoying full premium benefits until the end of your billing cycle.</p>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-semibold text-white">Are all national exam mock tests included?</h3>
              <p>Yes. All 8 examination streams (JEE, NEET, GATE, UPSC, CAT, SWE, SSC, IELTS) and all future question bank updates are included without extra fees.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Pricing;
