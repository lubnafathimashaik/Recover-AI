"use client";

import React from "react";
import { ShieldCheck, Webhook, Key, Terminal, ArrowRight, Check } from "lucide-react";

export default function IntegrationsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-indigo-400" />
          API Rails & Webhooks
        </h1>
        <p className="text-xs text-slate-400">
          Simulated integration endpoints and webhook telemetry listeners
        </p>
      </div>

      <div className="space-y-6">
        {/* Simulation Provider Info */}
        <div className="p-6 rounded-3xl bg-surface-200/90 border border-white/5 space-y-3 glass-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 font-mono">SIMULATION PAYMENT PROVIDER</span>
            <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              CONNECTED
            </span>
          </div>
          <p className="text-xs text-slate-300">
            RecoverAI is running with its native zero-dependency simulated payment provider. Ingests simulated payments across UPI, Cards, NetBanking, and Wallets with deterministic failure reproduction.
          </p>
        </div>

        {/* API Key Box */}
        <div className="p-6 rounded-3xl bg-surface-200/90 border border-white/5 space-y-4 glass-card">
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            <Key className="w-4 h-4 text-indigo-400" />
            Merchant Live Simulation API Key
          </div>
          <div className="p-3.5 rounded-xl bg-surface-300 border border-white/5 font-mono text-xs text-indigo-300 flex items-center justify-between">
            <span>rcov_live_sim_9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-slate-300">Active</span>
          </div>
        </div>

        {/* Webhook Endpoint */}
        <div className="p-6 rounded-3xl bg-surface-200/90 border border-white/5 space-y-4 glass-card">
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            <Webhook className="w-4 h-4 text-purple-400" />
            Simulated Webhook Ingestion Listener
          </div>
          <div className="p-3.5 rounded-xl bg-surface-300 border border-white/5 font-mono text-xs text-slate-300">
            http://127.0.0.1:8000/transactions (POST)
          </div>
          <p className="text-[11px] text-slate-400">
            Posts payment failure telemetry payload directly into the AI classification and prediction engine.
          </p>
        </div>
      </div>
    </div>
  );
}
