"use client";

import React, { useState, useEffect } from "react";
import { FileText, Search, RefreshCw, Filter, ShieldCheck, Terminal } from "lucide-react";
import { api, AuditLogData } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export default function AuditPage() {
  const [logs, setLogs] = useState<AuditLogData[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("ALL");
  const [expandedLog, setExpandedLog] = useState<string | null>(null);

  const loadLogs = async () => {
    setLoading(true);
    try {
      const res = await api.getAuditLogs({ limit: 100 });
      setLogs(res);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const filtered = logs.filter((log) => {
    const matchSearch =
      (log.payment_id && log.payment_id.toLowerCase().includes(search.toLowerCase())) ||
      log.actor.toLowerCase().includes(search.toLowerCase()) ||
      log.action.toLowerCase().includes(search.toLowerCase());
    const matchEvent = selectedEvent === "ALL" || log.event_type === selectedEvent;
    return matchSearch && matchEvent;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <FileText className="w-6 h-6 text-indigo-400" />
            Append-Only Audit Ledger
          </h1>
          <p className="text-xs text-slate-400">
            Cryptographically sealed timeline of every detection, diagnosis, prediction, and state change
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search audit trail..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-surface-200 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
            />
          </div>

          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            className="bg-surface-200 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
          >
            <option value="ALL">All Event Types</option>
            <option value="PAYMENT_DETECTED">PAYMENT_DETECTED</option>
            <option value="RECOVERY_EXECUTED">RECOVERY_EXECUTED</option>
            <option value="PAYMENT_VERIFIED">PAYMENT_VERIFIED</option>
            <option value="APPROVAL_GRANTED">APPROVAL_GRANTED</option>
            <option value="APPROVAL_REJECTED">APPROVAL_REJECTED</option>
          </select>

          <button
            onClick={loadLogs}
            className="p-2 rounded-xl bg-surface-200 hover:bg-surface-100 border border-white/5 text-slate-300 text-xs font-semibold"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-surface-200/90 border border-white/5 overflow-hidden glass-card shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-surface-300/40 text-slate-400">
                <th className="py-3.5 px-4 font-semibold">Timestamp</th>
                <th className="py-3.5 px-4 font-semibold">Event Type</th>
                <th className="py-3.5 px-4 font-semibold">Actor</th>
                <th className="py-3.5 px-4 font-semibold">Action Executed</th>
                <th className="py-3.5 px-4 font-semibold">Transaction Reference</th>
                <th className="py-3.5 px-4 font-semibold text-right">Metadata</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500 font-sans">
                    Loading audit trail from database...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500 font-sans">
                    No matching audit records.
                  </td>
                </tr>
              ) : (
                filtered.map((log) => (
                  <React.Fragment key={log.audit_id}>
                    <tr
                      onClick={() =>
                        setExpandedLog(expandedLog === log.audit_id ? null : log.audit_id)
                      }
                      className="hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-4 text-slate-400">
                        {formatDate(log.timestamp)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${
                            log.event_type === "RECOVERY_EXECUTED"
                              ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                              : log.event_type === "PAYMENT_DETECTED"
                              ? "bg-rose-500/20 text-rose-300 border-rose-500/30"
                              : "bg-indigo-500/20 text-indigo-300 border-indigo-500/30"
                          }`}
                        >
                          {log.event_type}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">
                        {log.actor}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-white">
                        {log.action}
                      </td>
                      <td className="py-3.5 px-4 text-indigo-400">
                        {log.payment_id ? `#${log.payment_id.slice(-8)}` : "SYSTEM"}
                      </td>
                      <td className="py-3.5 px-4 text-right text-slate-500 font-sans">
                        {expandedLog === log.audit_id ? "Hide Payload" : "View Payload"}
                      </td>
                    </tr>
                    {expandedLog === log.audit_id && (
                      <tr className="bg-surface-400/80">
                        <td colSpan={6} className="p-4 border-b border-white/5">
                          <div className="space-y-2">
                            <span className="text-[10px] font-bold text-slate-400 uppercase font-sans">
                              Reason / Diagnostic Note:
                            </span>
                            <p className="text-slate-300 text-xs font-sans">
                              {log.reason || "Automatic system execution log."}
                            </p>
                            <span className="text-[10px] font-bold text-slate-400 uppercase font-sans block pt-1">
                              Raw JSON Payload:
                            </span>
                            <pre className="p-3 rounded-xl bg-surface-300 border border-white/5 text-[11px] text-indigo-300 overflow-x-auto">
                              {JSON.stringify(log.metadata_json, null, 2)}
                            </pre>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
