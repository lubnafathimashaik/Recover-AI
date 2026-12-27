"use client";

import React, { useState, useEffect } from "react";
import { Bell, CheckCircle2, AlertTriangle, Info, Check } from "lucide-react";
import { api, NotificationData } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [loading, setLoading] = useState(true);

  const loadNotifications = async () => {
    setLoading(true);
    try {
      const res = await api.getNotifications();
      setNotifications(res);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleMarkRead = async (id: string) => {
    try {
      await api.markNotificationRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.notification_id === id ? { ...n, is_read: true } : n))
      );
    } catch {}
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <Bell className="w-6 h-6 text-indigo-400" />
          Notification & Alert Center
        </h1>
        <p className="text-xs text-slate-400">
          Real-time incident updates, approval requests, and recovered revenue confirmations
        </p>
      </div>

      <div className="space-y-3">
        {loading ? (
          <div className="p-8 text-center text-slate-500 text-xs">Loading notifications...</div>
        ) : notifications.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs">No active alerts.</div>
        ) : (
          notifications.map((n) => (
            <div
              key={n.notification_id}
              className={`p-5 rounded-2xl border transition-all flex items-start justify-between gap-4 glass-card ${
                n.is_read ? "bg-surface-200/50 border-white/5 opacity-75" : "bg-surface-200/90 border-white/10"
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                    n.type === "ALERT"
                      ? "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                      : n.type === "SUCCESS"
                      ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                      : "bg-indigo-500/15 text-indigo-400 border border-indigo-500/30"
                  }`}
                >
                  {n.type === "ALERT" ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : n.type === "SUCCESS" ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <Info className="w-4 h-4" />
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-bold text-white">{n.title}</h3>
                    {!n.is_read && (
                      <span className="w-2 h-2 rounded-full bg-amber-400 inline-block"></span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{n.message}</p>
                  <span className="text-[10px] text-slate-500 block pt-1">{formatDate(n.created_at)}</span>
                </div>
              </div>

              {!n.is_read && (
                <button
                  onClick={() => handleMarkRead(n.notification_id)}
                  className="px-3 py-1.5 rounded-xl bg-surface-300 hover:bg-surface-100 text-[11px] font-semibold text-slate-300 hover:text-white border border-white/5 transition-colors shrink-0"
                >
                  Mark as Read
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
