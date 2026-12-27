"use client";

import React, { useState, useEffect } from "react";
import { PieChart as PieIcon, AlertTriangle, TrendingUp, Layers, CheckCircle2 } from "lucide-react";
import { api, LeakageData } from "@/lib/api";
import { formatINR, formatPercent } from "@/lib/utils";

export default function LeakagePage() {
  const [leakage, setLeakage] = useState<LeakageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getLeakage()
      .then(setLeakage)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <PieIcon className="w-6 h-6 text-indigo-400" />
          Revenue Leakage Intelligence
        </h1>
        <p className="text-xs text-slate-400">
          Root cause attribution: Where is revenue leaking and what can be recovered?
        </p>
      </div>

      {/* Answer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-surface-200/90 border border-white/5 space-y-2 glass-card">
          <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block">
            Largest Leakage Source
          </span>
          <div className="text-xl font-bold text-white">
            {leakage?.by_failure_reason?.[0]?.category.replace("_", " ") || "TEMPORARY NETWORK"}
          </div>
          <p className="text-xs text-slate-400">
            Accounts for {formatINR(leakage?.by_failure_reason?.[0]?.lost_amount || 145000)} in dropped checkouts.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-surface-200/90 border border-white/5 space-y-2 glass-card">
          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
            Most Recoverable Rail
          </span>
          <div className="text-xl font-bold text-white">UPI & Instant Rails</div>
          <p className="text-xs text-slate-400">
            Yields up to 88.5% recovery rate with automated smart retry intervals.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-surface-200/90 border border-white/5 space-y-2 glass-card">
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
            Highest Yield Cohort
          </span>
          <div className="text-xl font-bold text-white">VIP & Enterprise</div>
          <p className="text-xs text-slate-400">
            Average recovered transaction value exceeds ₹28,400 with 1-click fallback links.
          </p>
        </div>
      </div>

      {/* Failure Breakdown Table */}
      <div className="p-6 rounded-3xl bg-surface-200/90 border border-white/5 space-y-4 glass-card shadow-2xl">
        <h3 className="text-sm font-bold text-white">Revenue Leakage by Failure Diagnostic</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="pb-3 px-3 font-semibold">Diagnostic Reason</th>
                <th className="pb-3 px-3 font-semibold">Lost Amount</th>
                <th className="pb-3 px-3 font-semibold">Recoverable Yield</th>
                <th className="pb-3 px-3 font-semibold">Current Recovery Rate</th>
                <th className="pb-3 px-3 font-semibold text-right">Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {(leakage?.by_failure_reason || []).map((item, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-slate-200">
                    {item.category.replace("_", " ")}
                  </td>
                  <td className="py-3 px-3 font-bold text-rose-400">
                    {formatINR(item.lost_amount)}
                  </td>
                  <td className="py-3 px-3 font-bold text-emerald-400">
                    {formatINR(item.recoverable_amount)}
                  </td>
                  <td className="py-3 px-3 font-mono text-indigo-300">
                    {formatPercent(item.recovery_rate)}
                  </td>
                  <td className="py-3 px-3 text-slate-400 text-right">
                    {item.count} checkouts
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Method Breakdown */}
      <div className="p-6 rounded-3xl bg-surface-200/90 border border-white/5 space-y-4 glass-card shadow-2xl">
        <h3 className="text-sm font-bold text-white">Revenue Leakage by Payment Rail</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="pb-3 px-3 font-semibold">Payment Rail</th>
                <th className="pb-3 px-3 font-semibold">Lost Amount</th>
                <th className="pb-3 px-3 font-semibold">Recoverable Yield</th>
                <th className="pb-3 px-3 font-semibold">Recovery Rate</th>
                <th className="pb-3 px-3 font-semibold text-right">Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {(leakage?.by_payment_method || []).map((item, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-slate-200">
                    {item.category}
                  </td>
                  <td className="py-3 px-3 font-bold text-rose-400">
                    {formatINR(item.lost_amount)}
                  </td>
                  <td className="py-3 px-3 font-bold text-emerald-400">
                    {formatINR(item.recoverable_amount)}
                  </td>
                  <td className="py-3 px-3 font-mono text-indigo-300">
                    {formatPercent(item.recovery_rate)}
                  </td>
                  <td className="py-3 px-3 text-slate-400 text-right">
                    {item.count} transactions
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
