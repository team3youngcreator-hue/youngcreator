"use client";

import { FileText, Brain, Check, Loader2 } from "lucide-react";
import type { AnalysisStatus } from "@/app/types";

interface MemoInputProps {
  value: string;
  onChange: (val: string) => void;
  onAnalyze: () => void;
  status: AnalysisStatus;
}

export default function MemoInput({
  value,
  onChange,
  onAnalyze,
  status,
}: MemoInputProps) {
  const isLoading = status === "loading";
  const isDone = status === "done";

  return (
    <div
      className="rounded-xl p-5 border"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      <h3
        className="text-sm font-bold mb-3.5 flex items-center gap-2"
        style={{ color: "var(--text-1)" }}
      >
        <FileText size={16} color="var(--navy-3)" aria-hidden />
        상담 메모 입력
      </h3>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="예시) 고객명: 박○○ 대표 (62세, 법인 대표). 업종: 제조업. 법인 보유 현금 약 80억, 개인 금융자산 40억. 최근 자녀에게 지분 승계 고려 중. 법인세 절감 방안 문의. 유동성은 단기 6개월 내 30억 운용 필요. 위험 성향: 중립형 (원금 5% 이내 손실 허용)."
        className="w-full min-h-[200px] rounded-lg p-3.5 text-sm resize-y leading-relaxed transition-colors duration-200 outline-none focus:ring-1"
        style={{
          border: "1px solid var(--border-2)",
          background: "var(--surface)",
          color: "var(--text-2)",
          fontFamily: "var(--font-noto-kr)",
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = "var(--blue)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border-2)")}
        aria-label="고객 상담 메모"
      />

      <button
        onClick={onAnalyze}
        disabled={isLoading}
        className="w-full mt-3 py-3 rounded-lg text-sm font-bold text-white flex items-center justify-center gap-2 transition-opacity duration-200 disabled:cursor-not-allowed"
        style={{
          background: isLoading
            ? "var(--navy-2)"
            : "linear-gradient(135deg, var(--navy) 0%, var(--blue) 100%)",
          opacity: isLoading ? 0.75 : 1,
          fontFamily: "var(--font-noto-kr)",
          letterSpacing: "0.3px",
        }}
        onMouseEnter={(e) => {
          if (!isLoading) e.currentTarget.style.opacity = "0.9";
        }}
        onMouseLeave={(e) => {
          if (!isLoading) e.currentTarget.style.opacity = "1";
        }}
      >
        {isLoading ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            분석 중...
          </>
        ) : isDone ? (
          <>
            <Check size={15} />
            분석 완료 · 재분석하기
          </>
        ) : (
          <>
            <Brain size={15} />
            AI 분석 시작
          </>
        )}
      </button>
    </div>
  );
}
