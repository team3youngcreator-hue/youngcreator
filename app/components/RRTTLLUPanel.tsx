"use client";

import { RadarIcon } from "lucide-react";
import { cn } from "@/app/lib/utils";
import type { RRTTLLUData, RRTTLLUBadge } from "@/app/types";

const badgeStyles: Record<
  RRTTLLUBadge,
  { bg: string; color: string; label: string }
> = {
  HIGH: { bg: "var(--amber-2)", color: "var(--amber)", label: "HIGH" },
  MID: { bg: "var(--blue-3)", color: "var(--navy-3)", label: "MID" },
  LOW: { bg: "var(--green-2)", color: "var(--green)", label: "LOW" },
};

interface RRTTLLUPanelProps {
  data: RRTTLLUData | null;
  analyzed: boolean;
}

export default function RRTTLLUPanel({ data, analyzed }: RRTTLLUPanelProps) {
  const placeholderKeys = [
    { label: "R", full: "Return" },
    { label: "Risk", full: "Risk" },
    { label: "T", full: "Time Horizon" },
    { label: "Tax", full: "Tax" },
    { label: "L", full: "Liquidity" },
    { label: "Legal", full: "Legal" },
    { label: "U", full: "Unique" },
  ];

  return (
    <div
      className="rounded-xl p-5 border"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      <h3
        className="text-sm font-bold mb-3.5 flex items-center gap-2"
        style={{ color: "var(--text-1)" }}
      >
        <RadarIcon size={16} color="var(--navy-3)" aria-hidden />
        RRTTLLU 분석
      </h3>

      <div className="grid grid-cols-2 gap-2">
        {!analyzed || !data
          ? placeholderKeys.map((k) => (
              <div
                key={k.label}
                className="rounded-lg p-3 border opacity-40"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <p
                  className="text-[9px] font-mono-en tracking-widest uppercase mb-0.5"
                  style={{ color: "var(--text-3)" }}
                >
                  {k.label}
                </p>
                <p className="text-[10px] mb-1.5" style={{ color: "var(--text-3)" }}>
                  {k.full}
                </p>
                <p className="text-[11px]" style={{ color: "var(--text-4)" }}>
                  분석 전
                </p>
                <div
                  className="h-[3px] rounded-full mt-2"
                  style={{ background: "var(--border)" }}
                />
              </div>
            ))
          : Object.entries(data).map(([key, item]) => {
              const bs = badgeStyles[item.badge];
              return (
                <div
                  key={key}
                  className={cn(
                    "rounded-lg p-3 border relative transition-all duration-300 animate-slide-up"
                  )}
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                  }}
                >
                  {/* Badge */}
                  <span
                    className="absolute top-2.5 right-2.5 text-[9px] px-1.5 py-0.5 rounded font-bold font-mono-en"
                    style={{ background: bs.bg, color: bs.color }}
                  >
                    {bs.label}
                  </span>

                  <p
                    className="text-[9px] font-mono-en tracking-widest uppercase mb-0.5"
                    style={{ color: "var(--text-3)" }}
                  >
                    {item.label}
                  </p>
                  <p
                    className="text-[10px] font-medium mb-1.5"
                    style={{ color: "var(--text-3)" }}
                  >
                    {item.full}
                  </p>
                  <p
                    className="text-[13px] font-bold leading-snug"
                    style={{ color: "var(--text-1)" }}
                  >
                    {item.value}
                  </p>

                  {/* Progress bar */}
                  <div
                    className="h-[3px] rounded-full mt-2 overflow-hidden"
                    style={{ background: "var(--border)" }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${item.barPct}%`,
                        background:
                          "linear-gradient(90deg, var(--navy-3), var(--blue-2))",
                      }}
                    />
                  </div>
                </div>
              );
            })}
      </div>
    </div>
  );
}
