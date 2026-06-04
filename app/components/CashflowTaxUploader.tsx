"use client";

import { useCallback, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { readSheet } from "read-excel-file/browser";
import {
  AlertCircle,
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Loader2,
  ReceiptText,
  Upload,
  WalletCards,
} from "lucide-react";
import {
  cellToText,
  formatMoney,
  formatPercent,
  parseCashflowRows,
  parseCsvRows,
  type CashflowSummary,
  type CashflowUploadResult,
  type TaxPaymentEvent,
} from "@/app/lib/cashflowUpload";
import { cn } from "@/app/lib/utils";

type CashflowTaxUploaderProps = {
  onResultChange?: (result: CashflowUploadResult | null) => void;
};

export default function CashflowTaxUploader({
  onResultChange,
}: CashflowTaxUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<CashflowUploadResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const commitResult = useCallback(
    (next: CashflowUploadResult | null) => {
      setResult(next);
      onResultChange?.(next);
    },
    [onResultChange],
  );

  const parseFile = useCallback(
    async (file: File) => {
      setIsLoading(true);
      setError("");

      try {
        const extension = file.name.split(".").pop()?.toLowerCase();
        let rows: string[][] = [];

        if (extension === "csv" || extension === "tsv") {
          rows = parseCsvRows(await file.text());
        } else if (extension === "xlsx") {
          const sheetRows = await readSheet(file);
          rows = sheetRows.map((row) => row.map(cellToText));
        } else {
          throw new Error("CSV 또는 XLSX 파일만 업로드할 수 있습니다.");
        }

        const parsed = parseCashflowRows(rows, file.name);

        if (parsed.summary.matchedCount === 0) {
          throw new Error("항목/금액 구조를 찾지 못했습니다. 샘플 파일의 항목명을 참고해주세요.");
        }

        commitResult(parsed);
      } catch (err) {
        setError(err instanceof Error ? err.message : "파일을 읽는 중 문제가 발생했습니다.");
        commitResult(null);
      } finally {
        setIsLoading(false);
      }
    },
    [commitResult],
  );

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      void parseFile(file);
    }
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];
    if (file) {
      void parseFile(file);
    }
  };

  const handleLoadSample = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/cashflow-sample.csv");
      const text = await response.text();
      commitResult(parseCashflowRows(parseCsvRows(text), "cashflow-sample.csv"));
    } catch {
      setError("샘플 파일을 불러오지 못했습니다.");
      commitResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-5 mb-6 items-start">
      <div
        className="rounded-xl p-5 border"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
      >
        <h3
          className="text-sm font-bold mb-3.5 flex items-center gap-2"
          style={{ color: "var(--text-1)" }}
        >
          <FileSpreadsheet size={16} color="var(--navy-3)" aria-hidden />
          현금흐름 파일 업로드
        </h3>

        <input
          ref={inputRef}
          type="file"
          accept=".csv,.tsv,.xlsx"
          className="sr-only"
          onChange={handleFileChange}
          aria-label="현금흐름 파일 선택"
        />

        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              inputRef.current?.click();
            }
          }}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "min-h-[180px] rounded-lg border border-dashed p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200",
            isDragging ? "scale-[1.01]" : "scale-100",
          )}
          style={{
            background: isDragging ? "var(--blue-3)" : "var(--surface)",
            borderColor: isDragging ? "var(--blue)" : "var(--border-2)",
          }}
        >
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
            style={{ background: "var(--blue-3)", color: "var(--navy-3)" }}
          >
            {isLoading ? <Loader2 size={22} className="animate-spin" /> : <Upload size={22} />}
          </div>
          <p className="text-sm font-bold mb-1" style={{ color: "var(--text-1)" }}>
            CSV/XLSX 파일 선택
          </p>
          <p className="text-[11px] leading-relaxed" style={{ color: "var(--text-3)" }}>
            항목, 금액, 납부일 열을 자동 매칭합니다
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-3">
          <button
            type="button"
            onClick={handleLoadSample}
            disabled={isLoading}
            className="rounded-lg py-2.5 px-3 text-xs font-bold flex items-center justify-center gap-1.5 border disabled:opacity-60"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text-2)",
            }}
          >
            <FileSpreadsheet size={14} />
            샘플 적용
          </button>
          <a
            href="/cashflow-sample.csv"
            download
            className="rounded-lg py-2.5 px-3 text-xs font-bold flex items-center justify-center gap-1.5 border"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text-2)",
            }}
          >
            <Download size={14} />
            샘플 CSV
          </a>
        </div>

        {error ? (
          <div
            className="mt-3 rounded-lg p-3 flex gap-2 text-xs leading-relaxed"
            style={{ background: "var(--red-2)", color: "var(--red)" }}
          >
            <AlertCircle size={15} className="mt-0.5 flex-shrink-0" />
            {error}
          </div>
        ) : null}

        {result ? (
          <div
            className="mt-3 rounded-lg p-3 text-[11px]"
            style={{ background: "var(--surface)", color: "var(--text-3)" }}
          >
            <p className="font-bold mb-1" style={{ color: "var(--text-2)" }}>
              {result.fileName}
            </p>
            <p>
              {result.summary.matchedCount}개 항목 매칭
              {result.unknownRows.length > 0 ? ` · 미매칭 ${result.unknownRows.length}개` : ""}
            </p>
          </div>
        ) : null}
      </div>

      <div className="space-y-4">
        <SummaryPanel summary={result?.summary ?? null} />
        <TaxCalendar events={result?.taxEvents ?? []} />
        <PortfolioMemo summary={result?.summary ?? null} events={result?.taxEvents ?? []} />
      </div>
    </div>
  );
}

function SummaryPanel({ summary }: { summary: CashflowSummary | null }) {
  const idle = !summary;
  const monthlySurplus = summary
    ? summary.monthlyIncome -
      summary.monthlyConsumption -
      summary.monthlySavingInvestment -
      summary.monthlyDebtPrincipal
    : 0;

  return (
    <div
      className="rounded-xl p-5 border"
      style={{
        background: "var(--card)",
        borderColor: "var(--border)",
        opacity: idle ? 0.55 : 1,
      }}
    >
      <h3
        className="text-sm font-bold mb-3.5 flex items-center gap-2"
        style={{ color: "var(--text-1)" }}
      >
        <WalletCards size={16} color="var(--navy-3)" aria-hidden />
        자동 생성 현금흐름 요약
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <MetricBox
          label="월 순현금"
          value={idle ? "업로드 전" : formatMoney(monthlySurplus)}
          tone={monthlySurplus >= 0 ? "good" : "bad"}
        />
        <MetricBox
          label="연 세금"
          value={idle ? "업로드 전" : formatMoney(summary.annualTax)}
          tone="warn"
        />
        <MetricBox
          label="현재 현금"
          value={idle ? "업로드 전" : formatMoney(summary.currentCash)}
          tone="primary"
        />
        <MetricBox
          label="세금 커버"
          value={idle ? "업로드 전" : formatPercent(summary.liquidityCoveragePct)}
          tone={summary && summary.liquidityCoveragePct >= 100 ? "good" : "bad"}
        />
      </div>

      {summary ? (
        <div
          className="mt-3 rounded-lg px-3 py-2.5 text-xs flex items-center gap-2"
          style={{ background: "var(--surface)", color: "var(--text-3)" }}
        >
          <CalendarDays size={14} className="flex-shrink-0" color="var(--navy-3)" />
          <span
            className="font-medium whitespace-nowrap flex-shrink-0"
            style={{ color: "var(--text-2)" }}
          >
            다음 현금화:
          </span>
          <span>{summary.nearestEventLabel}</span>
        </div>
      ) : null}
    </div>
  );
}

function TaxCalendar({ events }: { events: TaxPaymentEvent[] }) {
  const visibleEvents = events.slice(0, 6);

  return (
    <div
      className="rounded-xl p-5 border"
      style={{
        background: "var(--card)",
        borderColor: "var(--border)",
        opacity: events.length === 0 ? 0.55 : 1,
      }}
    >
      <h3
        className="text-sm font-bold mb-3.5 flex items-center gap-2"
        style={{ color: "var(--text-1)" }}
      >
        <ReceiptText size={16} color="var(--navy-3)" aria-hidden />
        세금 납부 전 현금화 달력
      </h3>

      {visibleEvents.length === 0 ? (
        <div
          className="rounded-lg border p-5 text-center text-xs"
          style={{ borderColor: "var(--border)", color: "var(--text-4)" }}
        >
          업로드 후 납부 일정이 생성됩니다
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {visibleEvents.map((event) => (
            <TaxEventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}

function PortfolioMemo({
  summary,
  events,
}: {
  summary: CashflowSummary | null;
  events: TaxPaymentEvent[];
}) {
  const nextEvents = events.slice(0, 3);

  return (
    <div
      className="rounded-xl p-5 border"
      style={{
        background: "var(--card)",
        borderColor: "var(--border)",
        opacity: summary ? 1 : 0.55,
      }}
    >
      <h3
        className="text-sm font-bold mb-3.5 flex items-center gap-2"
        style={{ color: "var(--text-1)" }}
      >
        <CheckCircle2 size={16} color="var(--navy-3)" aria-hidden />
        포트폴리오 반영 메모
      </h3>

      {summary ? (
        <>
          <div
            className="rounded-lg p-3.5 mb-3 border"
            style={{ background: "var(--blue-3)", borderColor: "rgba(37,99,235,0.18)" }}
          >
            <p className="text-[11px] font-bold mb-1" style={{ color: "var(--navy-3)" }}>
              현금성 버킷
            </p>
            <p className="text-sm font-bold leading-snug" style={{ color: "var(--text-1)" }}>
              {summary.portfolioBucket}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {nextEvents.map((event) => (
              <div
                key={event.id}
                className="rounded-lg p-3 border"
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}
              >
                <p className="text-[10px] mb-1" style={{ color: "var(--text-3)" }}>
                  {event.exitDate}
                </p>
                <p className="text-xs font-bold leading-snug mb-1" style={{ color: "var(--text-1)" }}>
                  {event.label}
                </p>
                <p className="text-[12px] font-mono-en" style={{ color: "var(--navy-3)" }}>
                  {formatMoney(event.amount)}
                </p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div
          className="rounded-lg border p-5 text-center text-xs"
          style={{ borderColor: "var(--border)", color: "var(--text-4)" }}
        >
          현금흐름 파일이 반영되면 표시됩니다
        </div>
      )}
    </div>
  );
}

function MetricBox({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "primary" | "good" | "warn" | "bad";
}) {
  const color =
    tone === "good"
      ? "var(--green)"
      : tone === "warn"
      ? "var(--amber)"
      : tone === "bad"
      ? "var(--red)"
      : "var(--navy-3)";

  return (
    <div
      className="rounded-lg p-3 border min-h-[76px]"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <p className="text-[10px] mb-1" style={{ color: "var(--text-3)" }}>
        {label}
      </p>
      <p className="text-[16px] font-bold font-mono-en leading-tight" style={{ color }}>
        {value}
      </p>
    </div>
  );
}

function TaxEventCard({ event }: { event: TaxPaymentEvent }) {
  const statusMeta = {
    covered: {
      label: "커버",
      icon: CheckCircle2,
      color: "var(--green)",
      bg: "var(--green-2)",
    },
    watch: {
      label: "점검",
      icon: AlertTriangle,
      color: "var(--amber)",
      bg: "var(--amber-2)",
    },
    shortage: {
      label: "부족",
      icon: AlertCircle,
      color: "var(--red)",
      bg: "var(--red-2)",
    },
  }[event.status];
  const Icon = statusMeta.icon;

  return (
    <div
      className="rounded-lg p-3.5 border"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="min-w-0">
          <p className="text-xs font-bold leading-snug" style={{ color: "var(--text-1)" }}>
            {event.label}
          </p>
          <p className="text-[10px] mt-0.5" style={{ color: "var(--text-3)" }}>
            {event.source}
          </p>
        </div>
        <span
          className="text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1"
          style={{ background: statusMeta.bg, color: statusMeta.color }}
        >
          <Icon size={11} />
          {statusMeta.label}
        </span>
      </div>
      <p className="text-[18px] font-bold font-mono-en mb-2" style={{ color: "var(--navy-3)" }}>
        {formatMoney(event.amount)}
      </p>
      <div className="grid grid-cols-2 gap-2 text-[10px]">
        <DatePill label="현금화" value={event.exitDate} />
        <DatePill label="납부일" value={event.dueDate} />
      </div>
      <p className="text-[10px] mt-2 leading-relaxed" style={{ color: "var(--text-3)" }}>
        {event.rule}
      </p>
    </div>
  );
}

function DatePill({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="rounded-md px-2 py-1.5"
      style={{ background: "var(--card)", color: "var(--text-3)" }}
    >
      <span className="block mb-0.5">{label}</span>
      <span className="font-mono-en font-bold" style={{ color: "var(--text-2)" }}>
        {value}
      </span>
    </div>
  );
}
