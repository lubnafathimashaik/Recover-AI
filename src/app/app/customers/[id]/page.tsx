"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, User, Mail, Phone, ShieldCheck, DollarSign, Calendar, RefreshCw } from "lucide-react";
import { api, CustomerData, PaymentData } from "@/lib/api";
import { formatINR, formatDate } from "@/lib/utils";

export default function CustomerDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const [customer, setCustomer] = useState<CustomerData | null>(null);
  const [payments, setPayments] = useState<PaymentData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    api.getCustomer(id)
      .then((res: any) => {
        setCustomer(res.customer);
        setPayments(res.payments || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="p-8 text-center text-slate-500">Loading customer profile...</div>;
  }

  if (!customer) {
    return (
      <div className="p-8 text-center space-y-3">
        <p className="text-slate-400">Customer profile not found.</p>
        <Link href="/app/customers" className="text-indigo-400 font-semibold hover:underline">
          Return to Customers
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link
        href="/app/customers"
        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Customers
      </Link>

      {/* Customer Header Card */}
      <div className="p-8 rounded-3xl bg-surface-200/90 border border-white/5 shadow-2xl glass-card space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-primary to-brand-secondary p-0.5 shadow-lg">
              <div className="w-full h-full bg-surface-200 rounded-[14px] flex items-center justify-center font-black text-lg text-white">
                {customer.name.slice(0, 2).toUpperCase()}
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">{customer.name}</h1>
              <div className="flex items-center gap-3 text-xs text-slate-400 pt-1">
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {customer.email}</span>
                {customer.phone && <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {customer.phone}</span>}
              </div>
            </div>
          </div>

          <span className="px-3 py-1 text-xs font-bold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            {customer.segment} Segment
          </span>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-surface-300 border border-white/5 space-y-1">
            <span className="text-slate-500 font-bold uppercase text-[10px]">Lifetime Value</span>
            <span className="text-xl font-extrabold text-white block">{formatINR(customer.lifetime_value)}</span>
          </div>
          <div className="p-4 rounded-2xl bg-surface-300 border border-white/5 space-y-1">
            <span className="text-slate-500 font-bold uppercase text-[10px]">Preferred Channel</span>
            <span className="text-sm font-semibold text-slate-200 block font-mono">{customer.preferred_channel}</span>
          </div>
          <div className="p-4 rounded-2xl bg-surface-300 border border-white/5 space-y-1">
            <span className="text-slate-500 font-bold uppercase text-[10px]">Customer Tenure</span>
            <span className="text-sm font-semibold text-slate-200 block">{customer.tenure} Months</span>
          </div>
          <div className="p-4 rounded-2xl bg-surface-300 border border-white/5 space-y-1">
            <span className="text-slate-500 font-bold uppercase text-[10px]">Payment Trust</span>
            <span className="text-xs font-semibold text-emerald-400 block font-mono">
              {customer.successful_payments} Won / {customer.failed_payments} Failed
            </span>
          </div>
        </div>

        {/* Transaction History */}
        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-bold text-white">Payment & Recovery History</h3>
          <div className="space-y-2">
            {payments.length === 0 ? (
              <p className="text-xs text-slate-500">No payment history records found.</p>
            ) : (
              payments.map((p) => (
                <div
                  key={p.payment_id}
                  className="p-3.5 rounded-2xl bg-surface-300/60 border border-white/5 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-indigo-300">#{p.payment_id.slice(-8)}</span>
                    <span className="font-bold text-white">{formatINR(p.amount)}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{p.method}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${
                        p.status === "SUCCESS"
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                          : "bg-rose-500/20 text-rose-300 border-rose-500/30"
                      }`}
                    >
                      {p.status}
                    </span>
                    <span className="text-slate-500 text-[11px]">{formatDate(p.timestamp)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
