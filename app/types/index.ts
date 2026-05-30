// ─────────────────────────────────────────────
// Shared TypeScript types
// ─────────────────────────────────────────────

export type CustomerProfileId = "corp" | "realty" | "cash";

export interface CustomerProfile {
  id: CustomerProfileId;
  icon: string;
  name: string;
  tags: string[];
  sampleMemo: string;
}

// ── RRTTLLU ──────────────────────────────────

export type RRTTLLUBadge = "HIGH" | "MID" | "LOW";

export interface RRTTLLUItem {
  label: string;
  full: string;
  value: string;
  barPct: number;
  badge: RRTTLLUBadge;
}

export type RRTTLLUData = Record<string, RRTTLLUItem>;

// ── Portfolio ─────────────────────────────────

export interface Product {
  name: string;
  primary: boolean;
}

export type PortfolioVariant = "A" | "B";

export interface PortfolioRecommendation {
  id: string;
  badge: string;
  variant: PortfolioVariant;
  name: string;
  expectedReturn: string;
  volatility: string;
  afterTaxReturn: string;
  mdd: string;
  products: Product[];
  description: string;
}

// ── Client Explain ────────────────────────────

export interface ClientExplain {
  id: string;
  icon: string;
  title: string;
  text: string;
}

// ── UI State ──────────────────────────────────

export type AnalysisStatus = "idle" | "loading" | "done";
