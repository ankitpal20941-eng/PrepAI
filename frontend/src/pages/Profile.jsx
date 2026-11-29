import React, { useContext, useEffect, useMemo, useState } from 'react';
import api from '../lib/api';
import Card from '../components/Card';
import { AuthContext } from '../context/auth-context';
import { useSubscription } from '../context/SubscriptionContext';
import { useNavigate } from 'react-router-dom';
import { 
  UserRound, 
  Mail, 
  ShieldCheck, 
  CalendarDays, 
  Trophy, 
  Target, 
  Clock3, 
  BookOpenText,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertCircle,
  Receipt
} from 'lucide-react';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const { currentPlan, subscription, dailyUsage, cancelSubscription } = useSubscription();
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const [dashRes, historyRes] = await Promise.all([
          api.get('/api/results/dashboard'),
          api.get('/api/results/history'),
        ]);
        setStats(dashRes.data);
        setHistory(historyRes.data || []);
      } catch {
        setStats(null);
        setHistory([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  const joinedOn = useMemo(() => {
    if (!user?.createdAt) return 'N/A';
    return new Date(user.createdAt).toLocaleDateString();
  }, [user]);

  const lastActive = useMemo(() => {
    if (!history.length) return 'No attempts yet';
    return new Date(history[0].createdAt).toLocaleString();
  }, [history]);

  const topCategory = useMemo(() => {
    if (!stats?.chart?.labels?.length || !stats?.chart?.data?.length) return 'N/A';
    let maxIdx = 0;
    stats.chart.data.forEach((score, idx) => {
      if (score > stats.chart.data[maxIdx]) maxIdx = idx;
    });
    return `${stats.chart.labels[maxIdx]} (${stats.chart.data[maxIdx]}%)`;
  }, [stats]);

  const skillTags = Array.isArray(user?.skills) ? user.skills : [];
  const isPaid = currentPlan.id !== 'free';

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 space-y-6">
      
      {/* Header Banner */}
      <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase text-[#ff6161]">CANDIDATE ACCOUNT</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Learner Profile & Settings</h1>
          <p className="mt-1 text-xs text-[var(--mc-mute)]">Account security, examination preferences, and subscription tier.</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#ff6161]/15 text-[#ff6161] border border-[#ff6161]/30 px-3 py-1 text-xs font-bold uppercase tracking-wider">
            {currentPlan.name}
          </span>
        </div>
      </div>

      {/* Subscription & Membership Plan Card */}
      <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 space-y-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[var(--mc-hairline)] pb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#ff6161]" />
            <div>
              <h2 className="text-base font-bold text-white">Active Membership & Quotas</h2>
              <p className="text-xs text-[var(--mc-mute)]">Review daily limits, renewal status, and billing history</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/pricing')}
              className="rounded-lg bg-[#ff6161] hover:bg-[#ff7575] text-white text-xs font-bold px-3.5 py-2 cursor-pointer transition-all duration-200 transform hover:scale-[1.04] active:scale-[0.97] flex items-center gap-1.5 shadow hover:shadow-lg hover:shadow-[#ff6161]/30"
            >
              <Zap className="h-3.5 w-3.5" />
              <span>{isPaid ? 'Change Plan' : 'Upgrade to Premium'}</span>
            </button>
            {isPaid && (
              <button
                onClick={cancelSubscription}
                className="rounded-lg border border-[var(--mc-hairline)] bg-[#101111] hover:bg-[#18191a] text-zinc-300 text-xs font-medium px-3 py-2 cursor-pointer transition"
              >
                Cancel Renewal
              </button>
            )}
          </div>
        </div>

        {/* Quota Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 space-y-1.5">
            <span className="text-[10px] font-mono uppercase text-[var(--mc-mute)]">Daily Mock Tests</span>
            <div className="text-xl font-bold text-white font-mono">
              {dailyUsage.mockTestsUsed} / {dailyUsage.dailyMockTestLimit} used
            </div>
            <p className="text-[11px] text-[var(--mc-mute)]">
              {dailyUsage.mockTestsRemaining} remaining today (Resets 12:00 AM)
            </p>
          </div>

          <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 space-y-1.5">
            <span className="text-[10px] font-mono uppercase text-[var(--mc-mute)]">AI Tutor Queries</span>
            <div className="text-xl font-bold text-[#57c1ff] font-mono">
              {dailyUsage.aiQueriesUsed || 0} / {dailyUsage.aiQueryDailyLimit || 5} used
            </div>
            <p className="text-[11px] text-[var(--mc-mute)]">
              Daily doubt solving limit
            </p>
          </div>

          <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-4 space-y-1.5">
            <span className="text-[10px] font-mono uppercase text-[var(--mc-mute)]">Subscription Status</span>
            <div className="text-xl font-bold text-emerald-400 font-mono flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              <span>{subscription?.status ? subscription.status.toUpperCase() : 'ACTIVE'}</span>
            </div>
            <p className="text-[11px] text-[var(--mc-mute)]">
              {subscription?.endDate ? `Valid until ${new Date(subscription.endDate).toLocaleDateString()}` : 'Lifetime Free Access'}
            </p>
          </div>
        </div>

        {/* Billing History Table if available */}
        {subscription?.billingHistory && subscription.billingHistory.length > 0 && (
          <div className="pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2.5 flex items-center gap-1.5">
              <Receipt className="h-3.5 w-3.5" />
              <span>Past Payment Receipts</span>
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[var(--mc-hairline)]">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--mc-hairline)] bg-[#101111] text-zinc-400">
                    <th className="py-2 px-3">Date</th>
                    <th className="py-2 px-3">Plan</th>
                    <th className="py-2 px-3">Amount</th>
                    <th className="py-2 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--mc-hairline)]">
                  {subscription.billingHistory.map((rec, idx) => (
                    <tr key={idx} className="hover:bg-[#121314]/30">
                      <td className="py-2 px-3 text-zinc-400">{rec.createdAt?.split('T')[0]}</td>
                      <td className="py-2 px-3 font-semibold text-white uppercase">{rec.planId}</td>
                      <td className="py-2 px-3 font-mono text-emerald-400">₹{rec.amount}</td>
                      <td className="py-2 px-3">
                        <span className="rounded bg-emerald-500/15 text-emerald-400 px-2 py-0.5 text-[10px] font-bold uppercase">
                          {rec.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Account Details & Performance Snapshot */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Candidate Information</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-3.5">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[var(--mc-mute)]">
                <UserRound className="h-3.5 w-3.5" />
                <span>Full Name</span>
              </div>
              <div className="text-white font-semibold text-sm">{user?.name || 'Candidate'}</div>
            </div>

            <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-3.5">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[var(--mc-mute)]">
                <Mail className="h-3.5 w-3.5" />
                <span>Email Address</span>
              </div>
              <div className="text-white font-semibold text-sm truncate">{user?.email || '—'}</div>
            </div>

            <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-3.5">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[var(--mc-mute)]">
                <CalendarDays className="h-3.5 w-3.5" />
                <span>Target Examination</span>
              </div>
              <div className="text-white font-semibold text-sm">{user?.targetExam || 'JEE Advanced 2026'}</div>
            </div>

            <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-3.5">
              <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[var(--mc-mute)]">
                <Clock3 className="h-3.5 w-3.5" />
                <span>Last Active</span>
              </div>
              <div className="text-white font-semibold text-sm">{lastActive}</div>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-400 flex items-center gap-2 font-medium">
            <ShieldCheck className="h-4 w-4" />
            <span>Account identity verified with RBAC security.</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Preparation Telemetry</h2>

          {loading ? (
            <div className="space-y-3">
              <div className="h-14 animate-pulse rounded-xl bg-zinc-900" />
              <div className="h-14 animate-pulse rounded-xl bg-zinc-900" />
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-3.5 flex justify-between items-center">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--mc-mute)]">
                  <Trophy className="h-4 w-4 text-amber-400" />
                  <span>Interview Simulations</span>
                </div>
                <div className="text-lg font-bold text-white font-mono">{stats?.totalInterviews ?? 0}</div>
              </div>

              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-3.5 flex justify-between items-center">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--mc-mute)]">
                  <Target className="h-4 w-4 text-[#57c1ff]" />
                  <span>Average Accuracy</span>
                </div>
                <div className="text-lg font-bold text-[#57c1ff] font-mono">{stats?.averageScore ?? 0}%</div>
              </div>

              <div className="rounded-xl border border-[var(--mc-hairline)] bg-[#101111] p-3.5 flex justify-between items-center">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--mc-mute)]">
                  <BookOpenText className="h-4 w-4 text-[#59d499]" />
                  <span>Strongest Category</span>
                </div>
                <div className="text-white text-xs font-semibold">{topCategory}</div>
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default Profile;
