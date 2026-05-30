"use client";

import { cn } from "@/app/lib/utils";
import type { AnalysisStatus } from "@/app/types";

interface StatusBarProps {
  status: AnalysisStatus;
  message: string;
}

export default function StatusBar({ status, message }: StatusBarProps) {
  return (
    <div
      className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg mb-6 border"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      <span
        className={cn(
          "w-2 h-2 rounded-full flex-shrink-0 transition-colors duration-300",
          status === "idle"
            ? "bg-[var(--border-2)]"
            : status === "loading"
            ? "bg-[var(--amber)] animate-pulse"
            : "bg-[var(--green)]"
        )}
      />
      <p
        className="text-xs"
        style={{ color: "var(--text-3)" }}
        dangerouslySetInnerHTML={{ __html: message }}
      />
    </div>
  );
}
