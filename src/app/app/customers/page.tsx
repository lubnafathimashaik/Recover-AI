"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Users, Search, RefreshCw, ChevronRight } from "lucide-react";
import { api, CustomerData } from "@/lib/api";
import { formatINR } from "@/lib/utils";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<CustomerData[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedSegment, setSelectedSegment] = useState("ALL");

  const loadCustomers = async () => {
    setLoading(true);
    try {
      const res = await api.getCustomers();
      setCustomers(res);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const filtered = customers.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchSegment = selectedSegment === "ALL" || c.segment === selectedSegment;
    return matchSearch && matchSegment;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-indigo-400" />
            Customer Intelligence & Cohorts
          </h1>
          <p className="text-xs text-slate-400">
            Customer trust dynamics, tenure, recovery rates, and preferred outreach channels
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-surface-200 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-primary"
            />
          </div>

          <select
            value={selectedSegment}
            onChange={(e) => setSelectedSegment(e.target.value)}
            className="bg-surface-200 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
          >
            <option value="ALL">All Segments</option>
            <option value="VIP">VIP</option>
            <option value="Enterprise">Enterprise</option>
            <option value="SMB">SMB</option>
            <option value="Standard">Standard</option>
          </select>
        </div>
      </div>

      <div className="rounded-3xl bg-surface-200/90 border border-white/5 overflow-hidden glass-card shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-surface-300/40 text-slate-400">
                <th className="py-3.5 px-4 font-semibold">Customer</th>
                <th className="py-3.5 px-4 font-semibold">Segment</th>
                <th className="py-3.5 px-4 font-semibold">Channel</th>
                <th className="py-3.5 px-4 font-semibold">Tenure</th>
                <th className="py-3.5 px-4 font-semibold">Lifetime Value</th>
                <th className="py-3.5 px-4 font-semibold">Success / Failed</th>
                <th className="py-3.5 px-4 font-semibold text-right">Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    Loading customer profiles...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    No customers found.
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.customer_id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white">{c.name}</div>
                      <div className="text-[11px] text-slate-400">{c.email}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${
                          c.segment === "VIP"
                            ? "bg-purple-500/20 text-purple-300 border-purple-500/30"
                            : c.segment === "Enterprise"
                            ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/30"
                            : "bg-surface-300 text-slate-300 border-white/10"
                        }`}
                      >
                        {c.segment}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      {c.preferred_channel}
                    </td>

                    <td className="py-3.5 px-4 text-slate-300">
                      {c.tenure} mos
                    </td>

                    <td className="py-3.5 px-4 font-bold text-white">
                      {formatINR(c.lifetime_value)}
                    </td>

                    <td className="py-3.5 px-4 font-mono">
                      <span className="text-emerald-400">{c.successful_payments}</span> /{" "}
                      <span className="text-rose-400">{c.failed_payments}</span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/app/customers/${c.customer_id}`}
                        className="p-1.5 rounded-lg bg-surface-300 hover:bg-surface-100 text-slate-300 hover:text-white inline-flex items-center"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
