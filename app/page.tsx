"use client";

import { useState, useCallback, useEffect } from "react";

// Components
import Header from "@/app/components/Header";
import StatusBar from "@/app/components/StatusBar";
import SectionLabel from "@/app/components/SectionLabel";
import CustomerTypeCards from "@/app/components/CustomerTypeCards";
import MemoInput from "@/app/components/MemoInput";
import CashflowTaxUploader from "@/app/components/CashflowTaxUploader";
import RRTTLLUPanel from "@/app/components/RRTTLLUPanel";
import PortfolioCards from "@/app/components/PortfolioCards";
import ClientExplainSection from "@/app/components/ClientExplainSection";

// Data  ← swap these imports for API calls when backend is ready
import {
  customerProfiles,
  rrttlluAnalysis,
  portfolioRecommendations,
  clientExplains,
} from "@/app/data/mockData";

// Types
import type { CustomerProfileId, AnalysisStatus } from "@/app/types";
import type { CashflowUploadResult } from "@/app/lib/cashflowUpload";

// ─────────────────────────────────────────────────────
// Status message helper
// ─────────────────────────────────────────────────────
function buildStatusMessage(
  status: AnalysisStatus,
  selectedType: CustomerProfileId | null,
  customerProfiles: typeof import("@/app/data/mockData").customerProfiles
): string {
  if (status === "loading") return "AI가 상담 메모를 분석하고 있습니다...";
  if (status === "done" && selectedType) {
    const name = customerProfiles.find((p) => p.id === selectedType)?.name ?? "";
    return `<span style="color:var(--text-1);font-weight:600">${name}</span> · RRTTLLU 분석 및 포트폴리오 추천 완료`;
  }
  if (selectedType) {
    const name = customerProfiles.find((p) => p.id === selectedType)?.name ?? "";
    return `<span style="color:var(--text-1);font-weight:600">${name}</span> 유형 선택됨 · AI 분석 시작 버튼을 눌러주세요.`;
  }
  return "고객 유형을 선택하고 상담 메모를 입력해주세요.";
}

// ─────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────
export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedType, setSelectedType] = useState<CustomerProfileId | null>(null);
  const [memo, setMemo] = useState("");
  const [analysisStatus, setAnalysisStatus] = useState<AnalysisStatus>("idle");
  const [cashflowResult, setCashflowResult] = useState<CashflowUploadResult | null>(null);

  // Sync dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Select customer type → auto-fill memo
  const handleSelectType = useCallback(
    (id: CustomerProfileId) => {
      setSelectedType(id);
      const profile = customerProfiles.find((p) => p.id === id);
      if (profile) setMemo(profile.sampleMemo);
      // Reset analysis if type changes after analyzing
      if (analysisStatus === "done") setAnalysisStatus("idle");
    },
    [analysisStatus]
  );

  // Run analysis (mock: 1.4 s delay – replace with fetch() call)
  const handleAnalyze = useCallback(async () => {
    if (!selectedType) return;
    setAnalysisStatus("loading");
    await new Promise((r) => setTimeout(r, 1400));
    setAnalysisStatus("done");
  }, [selectedType]);

  const analyzed = analysisStatus === "done";

  return (
    <main className="max-w-5xl mx-auto px-5 py-6">
      {/* ── Header ── */}
      <Header darkMode={darkMode} onToggleDark={() => setDarkMode((d) => !d)} />

      {/* ── Status bar ── */}
      <StatusBar
        status={analysisStatus}
        message={buildStatusMessage(analysisStatus, selectedType, customerProfiles)}
      />

      {/* ── 01 · Customer type ── */}
      <SectionLabel>01 · 고객 유형 선택</SectionLabel>
      <CustomerTypeCards
        profiles={customerProfiles}
        selected={selectedType}
        onSelect={handleSelectType}
      />

      {/* ── 02 · Memo + RRTTLLU ── */}
      <SectionLabel>02 · 상담 메모 분석</SectionLabel>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-5 mb-6 items-start">
        <MemoInput
          value={memo}
          onChange={setMemo}
          onAnalyze={handleAnalyze}
          status={analysisStatus}
        />
        <RRTTLLUPanel
          data={selectedType ? rrttlluAnalysis[selectedType] : null}
          analyzed={analyzed}
        />
      </div>

      {/* ── 03 · Cashflow + tax calendar ── */}
      <SectionLabel>03 · 현금흐름/세금 납부 업로드</SectionLabel>
      <CashflowTaxUploader onResultChange={setCashflowResult} />

      {/* ── 04 · Portfolio ── */}
      <SectionLabel>04 · 포트폴리오 추천안</SectionLabel>
      <PortfolioCards
        recommendations={
          analyzed && selectedType
            ? portfolioRecommendations[selectedType]
            : null
        }
        analyzed={analyzed}
        cashflowSummary={cashflowResult?.summary ?? null}
      />

      {/* ── 05 · Client explain ── */}
      <SectionLabel>05 · 고객 친화 설명</SectionLabel>
      <ClientExplainSection items={clientExplains} analyzed={analyzed} />
    </main>
  );
}
