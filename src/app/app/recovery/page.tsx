"use client";

import React, { useState, useEffect } from "react";
import { Zap, RefreshCw } from "lucide-react";
import RecoveryQueueTable from "@/components/app/RecoveryQueueTable";
import { api, PaymentData } from "@/lib/api";

export default function RecoveryQueuePage() {
  const [payments, setPayments] = useState<PaymentData[]>([]);
  const [loading, setLoading] = useState(true);

  const loadQueue = async () => {
    setLoading(true);
    try {
      const res = await api.getRecoveryQueue({ limit: 100 });
      setPayments(res);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    loadQueue();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Zap className="w-6 h-6 text-indigo-400" />
            Prioritized Recovery Queue
          </h1>
          <p className="text-xs text-slate-400">
            Ranked by Expected Recovery Value: EV = Amount × P(Recovery) − Cost
          </p>
        </div>

        <button
          onClick={loadQueue}
          className="px-3.5 py-2 rounded-xl bg-surface-200 hover:bg-surface-100 border border-white/5 text-slate-300 text-xs font-semibold flex items-center gap-2"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh Queue
        </button>
      </div>

      <RecoveryQueueTable
        payments={payments}
        loading={loading}
        onRefresh={loadQueue}
      />
    </div>
  );
}
