import React, { useState, useEffect } from 'react';
import api from '../../lib/api';
import { 
  Sparkles, 
  Save, 
  DollarSign, 
  Users, 
  Zap, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle,
  RefreshCw,
  Clock,
  Layers,
  ShieldCheck
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminSubscriptionManagement = () => {
  const [plans, setPlans] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savingPlanId, setSavingPlanId] = useState(null);
  const [formData, setFormData] = useState({});

  const fetchData = async () => {
    try {
      setLoading(true);
      const [plansRes, metricsRes] = await Promise.all([
        api.get('/api/subscription/plans'),
        api.get('/api/subscription/admin/metrics')
      ]);

      if (plansRes.data) {
        setPlans(plansRes.data);
        const initialForm = {};
        plansRes.data.forEach(p => {
          initialForm[p.id] = {
            price: p.price,
            dailyMockTestLimit: p.dailyMockTestLimit,
            aiQueryDailyLimit: p.aiQueryDailyLimit,
            interviewDailyLimit: p.interviewDailyLimit
          };
        });
        setFormData(initialForm);
      }

      if (metricsRes.data) {
        setMetrics(metricsRes.data);
      }
    } catch (err) {
      toast.error('Failed to load subscription settings: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (planId, field, value) => {
    setFormData(prev => ({
      ...prev,
      [planId]: {
        ...prev[planId],
        [field]: Number(value)
      }
    }));
  };

  const handleSavePlan = async (planId) => {
    try {
      setSavingPlanId(planId);
      const patch = formData[planId];
      const res = await api.put(`/api/subscription/admin/plans/${planId}`, patch);
      toast.success(`Plan ${planId.toUpperCase()} updated successfully!`, { icon: '✅' });
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Failed to update plan');
    } finally {
      setSavingPlanId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center bg-[var(--mc-canvas)] text-[var(--mc-mute)] font-mono text-xs">
        <RefreshCw className="h-6 w-6 animate-spin text-[#ff6161] mr-2" />
        <span>Loading Subscription & Pricing Configuration...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--mc-canvas)] text-[var(--mc-ink)] py-8 px-4 sm:px-6 lg:px-8 rc-grid-pattern">
      <div className="mx-auto max-w-7xl space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[var(--mc-hairline)] pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 mc-keycap text-[10px] text-[#ff6161]">
              <ShieldCheck className="h-3 w-3" />
              <span>ADMINISTRATIVE CONSOLE</span>
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
              Subscription & Pricing Management
            </h1>
            <p className="text-xs text-[var(--mc-mute)]">
              Dynamically configure subscription prices, fair-use daily test allowances, and review platform revenue metrics.
            </p>
          </div>

          <button
            onClick={fetchData}
            className="rounded-lg border border-[var(--mc-hairline)] bg-[var(--mc-surface)] hover:bg-[#18191a] px-3 py-2 text-xs font-semibold text-white transition flex items-center gap-1.5"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Refresh Data</span>
          </button>
        </div>

        {/* Platform Revenue & User Metrics Grid */}
        {metrics && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-5 space-y-1">
              <span className="text-[10px] font-mono uppercase text-[var(--mc-mute)]">Total Revenue</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono">
                ₹{metrics.totalRevenue}
              </div>
              <p className="text-[11px] text-[var(--mc-mute)]">Verified gateway transactions</p>
            </div>

            <div className="rounded-xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-5 space-y-1">
              <span className="text-[10px] font-mono uppercase text-[var(--mc-mute)]">Total Registered Users</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                {metrics.totalUsers}
              </div>
              <p className="text-[11px] text-[var(--mc-mute)]">{metrics.freeUsers} Free • {metrics.paidUsers} Paid</p>
            </div>

            <div className="rounded-xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-5 space-y-1">
              <span className="text-[10px] font-mono uppercase text-[var(--mc-mute)]">Paid Subscribers</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#ff6161] font-mono">
                {metrics.paidUsers}
              </div>
              <p className="text-[11px] text-[var(--mc-mute)]">{metrics.starterUsers} Starter • {metrics.proUsers + metrics.annualProUsers} Pro</p>
            </div>

            <div className="rounded-xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-5 space-y-1">
              <span className="text-[10px] font-mono uppercase text-[var(--mc-mute)]">Conversion Rate</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#57c1ff] font-mono">
                {metrics.conversionRate}%
              </div>
              <p className="text-[11px] text-[var(--mc-mute)]">Free to Paid conversion</p>
            </div>
          </div>
        )}

        {/* Plan Configuration Cards */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#ff6161]" />
            <h2 className="text-base font-bold text-white uppercase tracking-wider text-xs">
              Configurable Subscription Tiers (Saved in Database)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {plans.map((plan) => {
              const currentValues = formData[plan.id] || {
                price: plan.price,
                dailyMockTestLimit: plan.dailyMockTestLimit,
                aiQueryDailyLimit: plan.aiQueryDailyLimit,
                interviewDailyLimit: plan.interviewDailyLimit
              };

              const isSaving = savingPlanId === plan.id;

              return (
                <div
                  key={plan.id}
                  className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 space-y-5 shadow-lg"
                >
                  <div className="flex items-center justify-between border-b border-[var(--mc-hairline)] pb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                      <span className="text-[10px] font-mono text-[var(--mc-mute)] uppercase tracking-wider">
                        Plan ID: {plan.id} • {plan.billingCycle}
                      </span>
                    </div>

                    <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs font-mono font-bold text-zinc-300">
                      ₹{currentValues.price}
                    </span>
                  </div>

                  {/* Form inputs */}
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1.5">
                      <label className="text-[var(--mc-mute)] font-medium">Price (INR ₹):</label>
                      <input
                        type="number"
                        value={currentValues.price}
                        disabled={plan.id === 'free'}
                        onChange={(e) => handleInputChange(plan.id, 'price', e.target.value)}
                        className="w-full rounded-lg border border-[var(--mc-hairline)] bg-[#101111] px-3 py-2 text-white font-mono focus:border-[#ff6161] focus:outline-none disabled:opacity-50"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[var(--mc-mute)] font-medium">Daily Mock Tests Limit:</label>
                      <input
                        type="number"
                        value={currentValues.dailyMockTestLimit}
                        onChange={(e) => handleInputChange(plan.id, 'dailyMockTestLimit', e.target.value)}
                        className="w-full rounded-lg border border-[var(--mc-hairline)] bg-[#101111] px-3 py-2 text-white font-mono focus:border-[#ff6161] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[var(--mc-mute)] font-medium">AI Queries / Day:</label>
                      <input
                        type="number"
                        value={currentValues.aiQueryDailyLimit}
                        onChange={(e) => handleInputChange(plan.id, 'aiQueryDailyLimit', e.target.value)}
                        className="w-full rounded-lg border border-[var(--mc-hairline)] bg-[#101111] px-3 py-2 text-white font-mono focus:border-[#ff6161] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[var(--mc-mute)] font-medium">Interviews / Day:</label>
                      <input
                        type="number"
                        value={currentValues.interviewDailyLimit}
                        onChange={(e) => handleInputChange(plan.id, 'interviewDailyLimit', e.target.value)}
                        className="w-full rounded-lg border border-[var(--mc-hairline)] bg-[#101111] px-3 py-2 text-white font-mono focus:border-[#ff6161] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Save Button */}
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => handleSavePlan(plan.id)}
                      disabled={isSaving}
                      className="rounded-lg bg-[#ff6161] hover:bg-[#ff7575] disabled:opacity-50 text-white px-4 py-2 text-xs font-bold transition flex items-center gap-1.5 shadow"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>{isSaving ? 'Saving Changes...' : 'Save Plan Settings'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Subscriptions Table */}
        {metrics?.recentSubscriptions && metrics.recentSubscriptions.length > 0 && (
          <div className="rounded-2xl border border-[var(--mc-hairline)] bg-[var(--mc-surface)] p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Recent Payment Transactions</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--mc-hairline)] text-zinc-400">
                    <th className="py-2.5 px-3">Date</th>
                    <th className="py-2.5 px-3">User ID</th>
                    <th className="py-2.5 px-3">Plan</th>
                    <th className="py-2.5 px-3">Amount</th>
                    <th className="py-2.5 px-3">Gateway</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--mc-hairline)]">
                  {metrics.recentSubscriptions.map((sub, idx) => (
                    <tr key={idx} className="hover:bg-[#121314]/40">
                      <td className="py-2.5 px-3 text-zinc-400">{sub.createdAt?.split('T')[0]}</td>
                      <td className="py-2.5 px-3 font-mono text-zinc-300">{sub.userId}</td>
                      <td className="py-2.5 px-3 font-semibold text-white uppercase">{sub.planId}</td>
                      <td className="py-2.5 px-3 font-mono text-emerald-400">₹{sub.amount}</td>
                      <td className="py-2.5 px-3 text-[11px] text-zinc-400">{sub.gateway}</td>
                      <td className="py-2.5 px-3">
                        <span className="rounded bg-emerald-500/15 text-emerald-400 px-2 py-0.5 text-[10px] font-bold uppercase">
                          {sub.paymentStatus}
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
    </div>
  );
};

export default AdminSubscriptionManagement;
