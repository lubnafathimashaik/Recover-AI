"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "@/components/app/Sidebar";
import TopNav from "@/components/app/TopNav";
import { api, SummaryData } from "@/lib/api";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [summary, setSummary] = useState<SummaryData | null>(null);

  useEffect(() => {
    api.getSummary().then(setSummary).catch(() => {});
  }, []);

  return (
    <div className="flex h-screen bg-background text-slate-100 overflow-hidden">
      {/* Sidebar */}
      <Sidebar queueCount={summary?.total_failed_count || 14} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopNav />
        <main className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
          {children}
        </main>
      </div>
    </div>
  );
}
