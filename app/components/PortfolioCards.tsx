"use client";

import type { ReactNode } from "react";
import { Landmark, PieChart, WalletCards } from "lucide-react";
import { cn } from "@/app/lib/utils";
import { formatMoney, type CashflowSummary } from "@/app/lib/cashflowUpload";
import type { PortfolioRecommendation } from "@/app/types";

interface PortfolioCardsProps {
  recommendations: PortfolioRecommendation[] | null;
  analyzed: boolean;
  cashflowSummary?: CashflowSummary | null;
}

export default function PortfolioCards({
  recommendations,
  analyzed,
  cashflowSummary,
}: PortfolioCardsProps) {
  if (!analyzed || !recommendations) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {["추천안 A", "추천안 B"].map((label) => (
          <div
            key={label}
            className="rounded-xl border p-5"
            style={{
              background: "var(--card)",
              borderColor: "var(--border)",
              opacity: 0.5,
            }}
          >
            <div
              className="flex flex-col items-center justify-center py-10 gap-2"
              style={{ color: "var(--text-4)" }}
            >
              <PieChart size={32} aria-hidden />
              <p className="text-xs">분석 후 표시됩니다</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mb-6">
      {cashflowSummary ? (
        <div
          className="rounded-xl border p-4 mb-4 grid grid-cols-1 md:grid-cols-[1.1fr_1fr_1fr] gap-3 animate-slide-up"
          style={{ background: "var(--card)", borderColor: "var(--border)" }}
        >
          <div className="flex gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "var(--blue-3)", color: "var(--navy-3)" }}
            >
              <WalletCards size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] mb-1" style={{ color: "var(--text-3)" }}>
                업로드 현금흐름 반영
              </p>
              <p className="text-sm font-bold leading-snug" style={{ color: "var(--text-1)" }}>
                {cashflowSummary.portfolioBucket}
              </p>
            </div>
          </div>
          <LiquidityMiniMetric
            icon={<Landmark size={16} />}
            label="12개월 세금 필요액"
            value={formatMoney(cashflowSummary.nextTwelveMonthTaxNeed)}
          />
          <LiquidityMiniMetric
            icon={<PieChart size={16} />}
            label="연 순현금흐름"
            value={formatMoney(cashflowSummary.annualNetCashflow)}
            danger={cashflowSummary.annualNetCashflow < 0}
          />
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className="rounded-xl border p-5 animate-slide-up"
            style={{ background: "var(--card)", borderColor: "var(--border)" }}
          >
            {/* Badge */}
            <span
              className={cn(
                "inline-flex items-center gap-1 text-[10px] font-mono-en font-bold px-2.5 py-1 rounded-full mb-3",
                rec.variant === "A"
                  ? "text-yellow-200"
                  : "text-[var(--navy-3)]"
              )}
              style={{
                background:
                  rec.variant === "A" ? "var(--navy)" : "var(--blue-3)",
              }}
            >
              {rec.badge}
            </span>

            <h4
              className="text-[15px] font-bold mb-3.5"
              style={{ color: "var(--text-1)" }}
            >
              {rec.name}
            </h4>

            {/* Metrics 2×2 grid */}
            <div className="grid grid-cols-2 gap-2 mb-3.5">
              <MetricBox label="기대수익률" value={rec.expectedReturn} colorVar="var(--green)" />
              <MetricBox label="변동성" value={rec.volatility} colorVar="var(--amber)" />
              <MetricBox label="세후수익률" value={rec.afterTaxReturn} colorVar="var(--navy-3)" />
              <MetricBox label="MDD" value={rec.mdd} colorVar="var(--red)" />
            </div>

            {/* Description */}
            <p
              className="text-[11px] leading-relaxed mb-3"
              style={{ color: "var(--text-3)" }}
            >
              {rec.description}
            </p>

            {cashflowSummary ? (
              <p
                className="text-[11px] leading-relaxed mb-3 rounded-lg p-2.5"
                style={{ background: "var(--surface)", color: "var(--text-2)" }}
              >
                납부일 전 현금화 필요액을 먼저 분리한 뒤 남는 자금만 위험자산에 배분합니다.
              </p>
            ) : null}

            {/* Products */}
            <p
              className="text-[11px] font-bold mb-2"
              style={{ color: "var(--text-2)", letterSpacing: "0.3px" }}
            >
              주요 상품 구성
            </p>
            <div className="flex flex-wrap gap-1.5">
              {rec.products.map((p) => (
                <span
                  key={p.name}
                  className={cn(
                    "text-[11px] px-2.5 py-1 rounded-full border",
                    p.primary
                      ? "border-blue-300/40 text-[var(--navy-3)]"
                      : "border-[var(--border-2)] text-[var(--text-2)]"
                  )}
                  style={{
                    background: p.primary ? "var(--blue-3)" : "var(--surface)",
                  }}
                >
                  {p.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LiquidityMiniMetric({
  icon,
  label,
  value,
  danger,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  danger?: boolean;
}) {
  return (
    <div
      className="rounded-lg p-3 border flex items-center gap-2.5"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <span style={{ color: danger ? "var(--red)" : "var(--navy-3)" }}>{icon}</span>
      <div>
        <p className="text-[10px]" style={{ color: "var(--text-3)" }}>
          {label}
        </p>
        <p
          className="text-[15px] font-bold font-mono-en"
          style={{ color: danger ? "var(--red)" : "var(--text-1)" }}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

function MetricBox({
  label,
  value,
  colorVar,
}: {
  label: string;
  value: string;
  colorVar: string;
}) {
  return (
    <div
      className="rounded-lg p-2.5 border"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <p
        className="text-[10px] mb-0.5"
        style={{ color: "var(--text-3)", letterSpacing: "0.3px" }}
      >
        {label}
      </p>
      <p
        className="text-[17px] font-bold font-mono-en"
        style={{ color: colorVar }}
      >
        {value}
      </p>
    </div>
  );
}
