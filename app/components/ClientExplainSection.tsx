"use client";

import { MessageCircle } from "lucide-react";
import { cn } from "@/app/lib/utils";
import type { ClientExplain } from "@/app/types";

interface ClientExplainSectionProps {
  items: ClientExplain[];
  analyzed: boolean;
}

export default function ClientExplainSection({
  items,
  analyzed,
}: ClientExplainSectionProps) {
  return (
    <div
      className="rounded-xl p-5 border mb-6"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      <h3
        className="text-sm font-bold mb-1 flex items-center gap-2 flex-wrap"
        style={{ color: "var(--text-1)" }}
      >
        <MessageCircle size={16} color="var(--navy-3)" aria-hidden />
        PB 지표 → 고객 설명 변환
        <span
          className="text-[11px] font-normal"
          style={{ color: "var(--text-3)" }}
        >
          복잡한 금융 용어를 고객이 이해하기 쉬운 언어로 변환합니다
        </span>
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3.5">
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              "rounded-lg p-3.5 transition-all duration-300",
              analyzed ? "opacity-100 animate-slide-up" : "opacity-40"
            )}
            style={{
              background: "var(--surface)",
              borderLeft: "3px solid var(--navy-3)",
            }}
          >
            <div className="text-xl mb-2" role="img" aria-label={item.title}>
              {item.icon}
            </div>
            <p
              className="text-[11px] font-bold uppercase tracking-wider mb-1.5"
              style={{ color: "var(--text-3)" }}
            >
              {item.title}
            </p>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "var(--text-2)" }}
            >
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
