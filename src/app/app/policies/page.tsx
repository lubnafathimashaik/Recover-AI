"use client";

import React, { useState, useEffect } from "react";
import { Sliders, ShieldCheck, Check, Save, AlertTriangle, Clock, Lock } from "lucide-react";
import { api, PolicyData } from "@/lib/api";
import { formatINR } from "@/lib/utils";

export default function PoliciesPage() {
  const [policy, setPolicy] = useState<PolicyData>({
    auto_recovery_enabled: true,
    auto_retry_limit: 3,
    approval_threshold: 10000,
    contact_limit: 3,
    allowed_channels: ["EMAIL", "SMS", "WHATSAPP", "IN_APP"],
    quiet_hours_enabled: false,
    quiet_hours_start: "22:00",
    quiet_hours_end: "08:00",
    blocked_failure_categories: ["RISK_RELATED"],
    risk_escalation_threshold: 50000
  });

  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    api.getPolicy().then((res) => {
      if (res) setPolicy(res);
    }).catch(() => {});
  }, []);

  const handleChannelToggle = (channel: string) => {
    const current = policy.allowed_channels || [];
    if (current.includes(channel)) {
      setPolicy({ ...policy, allowed_channels: current.filter((c) => c !== channel) });
    } else {
      setPolicy({ ...policy, allowed_channels: [...current, channel] });
    }
  };

  const handleBlockedToggle = (cat: string) => {
    const current = policy.blocked_failure_categories || [];
    if (current.includes(cat)) {
      setPolicy({ ...policy, blocked_failure_categories: current.filter((c) => c !== cat) });
    } else {
      setPolicy({ ...policy, blocked_failure_categories: [...current, cat] });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);
    try {
      await api.updatePolicy(policy);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch {}
    setSaving(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Sliders className="w-6 h-6 text-indigo-400" />
            Merchant Policy & Safety Guardrails
          </h1>
          <p className="text-xs text-slate-400">
            Define automated execution boundaries. The decision engine strictly obeys these rules.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-xs font-bold shadow-lg shadow-indigo-500/25 hover:scale-105 transition-all flex items-center gap-2"
        >
          {saveSuccess ? (
            <>
              <Check className="w-4 h-4 text-emerald-300" /> Saved Policy
            </>
          ) : (
            <>
              <Save className="w-4 h-4" /> {saving ? "Saving..." : "Save Policies"}
            </>
          )}
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 1: Core Automation Toggle & Thresholds */}
        <div className="p-6 rounded-3xl bg-surface-200/90 border border-white/5 space-y-6 glass-card shadow-2xl">
          <h3 className="text-sm font-bold text-white border-b border-white/10 pb-3">
            Automation & Limits
          </h3>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-white block">Auto-Recovery Engine</span>
              <p className="text-[11px] text-slate-400">
                Allow AI to automatically schedule and trigger recovery interventions
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={policy.auto_recovery_enabled}
                onChange={(e) => setPolicy({ ...policy, auto_recovery_enabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-surface-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-primary"></div>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">
                Manager Approval Threshold (INR)
              </label>
              <input
                type="number"
                value={policy.approval_threshold}
                onChange={(e) => setPolicy({ ...policy, approval_threshold: Number(e.target.value) })}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-300 border border-white/10 text-sm text-white font-mono focus:outline-none focus:border-brand-primary"
              />
              <p className="text-[10px] text-slate-500">
                Transactions ≥ {formatINR(policy.approval_threshold)} will require human sign-off.
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">
                Max Automated Retry Attempts
              </label>
              <input
                type="number"
                min={1}
                max={5}
                value={policy.auto_retry_limit}
                onChange={(e) => setPolicy({ ...policy, auto_retry_limit: Number(e.target.value) })}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-300 border border-white/10 text-sm text-white font-mono focus:outline-none focus:border-brand-primary"
              />
              <p className="text-[10px] text-slate-500">Maximum retries per payment before aborting.</p>
            </div>
          </div>
        </div>

        {/* Section 2: Allowed Outreach Channels */}
        <div className="p-6 rounded-3xl bg-surface-200/90 border border-white/5 space-y-4 glass-card shadow-2xl">
          <h3 className="text-sm font-bold text-white border-b border-white/10 pb-3">
            Allowed Customer Outreach Channels
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {["EMAIL", "SMS", "WHATSAPP", "IN_APP"].map((ch) => {
              const isAllowed = policy.allowed_channels?.includes(ch);
              return (
                <button
                  type="button"
                  key={ch}
                  onClick={() => handleChannelToggle(ch)}
                  className={`p-3.5 rounded-2xl border text-xs font-bold font-mono transition-all text-center ${
                    isAllowed
                      ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/40 shadow-sm"
                      : "bg-surface-300 text-slate-500 border-white/5 hover:border-white/10"
                  }`}
                >
                  {isAllowed ? `✓ ${ch}` : ch}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 3: Blocked Categories & Quiet Hours */}
        <div className="p-6 rounded-3xl bg-surface-200/90 border border-white/5 space-y-6 glass-card shadow-2xl">
          <h3 className="text-sm font-bold text-white border-b border-white/10 pb-3">
            Risk & Quiet Hours Compliance
          </h3>

          <div className="space-y-3">
            <label className="block text-xs font-semibold text-slate-300">
              Blocked Failure Categories (Require Immediate Escalation)
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                "RISK_RELATED",
                "DUPLICATE_ALREADY_PAID",
                "AUTHENTICATION_FAILURE",
                "INSUFFICIENT_FUNDS"
              ].map((cat) => {
                const isBlocked = policy.blocked_failure_categories?.includes(cat);
                return (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => handleBlockedToggle(cat)}
                    className={`px-3 py-1.5 rounded-xl border text-[11px] font-mono font-bold transition-colors ${
                      isBlocked
                        ? "bg-rose-500/20 text-rose-300 border-rose-500/30"
                        : "bg-surface-300 text-slate-500 border-white/5"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/5">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-white block">Respect Customer Quiet Hours</span>
              <p className="text-[11px] text-slate-400">
                Hold customer-facing messages between 10:00 PM and 08:00 AM local time
              </p>
            </div>
            <input
              type="checkbox"
              checked={policy.quiet_hours_enabled}
              onChange={(e) => setPolicy({ ...policy, quiet_hours_enabled: e.target.checked })}
              className="w-4 h-4 rounded text-brand-primary focus:ring-brand-primary"
            />
          </div>
        </div>
      </form>
    </div>
  );
}
