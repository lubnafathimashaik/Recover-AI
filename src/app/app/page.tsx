"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Zap, ArrowRight, RefreshCw, Radio, Sparkles } from "lucide-react";
import MetricCards from "@/components/app/MetricCards";
import OverviewCharts from "@/components/app/charts/OverviewCharts";
import RecoveryQueueTable from "@/components/app/RecoveryQueueTable";
import { api, SummaryData, LeakageData, ActionPerformance, TrendItem, PaymentData } from "@/lib/api";

export default function OverviewDashboardPage() {
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [leakage, setLeakage] = useState<LeakageData | null>(null);
  const [actions, setActions] = useState<ActionPerformance[]>([]);
  const [trends, setTrends] = useState<TrendItem[]>([]);
  const [queue, setQueue] = useState<PaymentData[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [sumRes, leakRes, actRes, trendRes, qRes] = await Promise.all([
        api.getSummary(),
        api.getLeakage(),
        api.getActions(),
        api.getTrends(7),
        api.getRecoveryQueue({ limit: 10 })
      ]);
      setSummary(sumRes);
      setLeakage(leakRes);
      setActions(actRes);
      setTrends(trendRes);
      setQueue(qRes);
    } catch {
      // Fallback for resilient rendering
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
            Revenue Recovery Command
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Real-time decision intelligence & net recoverable revenue overview
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadAllData}
            className="p-2 rounded-xl bg-surface-200 hover:bg-surface-100 border border-white/5 text-slate-300 text-xs font-semibold flex items-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <Link
            href="/app/demo"
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-xs font-bold shadow-lg shadow-indigo-500/20 hover:scale-105 transition-all flex items-center gap-2"
          >
            <Radio className="w-3.5 h-3.5" />
            Live Demo Center
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <MetricCards summary={summary} loading={loading} />

      {/* Charts Grid */}
      <OverviewCharts trends={trends} leakage={leakage} actions={actions} />

      {/* Prioritized Recovery Queue Section */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-400" />
            <h2 className="text-base font-bold text-white">Active Recovery Queue (Top Expected Value)</h2>
          </div>
          <Link
            href="/app/recovery"
            className="text-xs font-semibold text-indigo-400 hover:underline flex items-center gap-1"
          >
            View Full Queue ({summary?.total_failed_count || 14}) <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <RecoveryQueueTable
          payments={queue}
          loading={loading}
          onRefresh={loadAllData}
        />
      </div>
    </div>
  );
}
