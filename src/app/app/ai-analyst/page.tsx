"use client";

import React from "react";
import AIAnalystChat from "@/components/app/AIAnalystChat";

export default function AIAnalystPage() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          AI Revenue Analyst
        </h1>
        <p className="text-xs text-slate-400">
          Ask questions about revenue leakage, optimal actions, customer cohorts, and daily forecasts
        </p>
      </div>

      <AIAnalystChat />
    </div>
  );
}
