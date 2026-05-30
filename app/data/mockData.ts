// ─────────────────────────────────────────────
// Mock data – replace each export with an API
// call when the backend is ready.
// ─────────────────────────────────────────────

import type {
  CustomerProfile,
  RRTTLLUData,
  PortfolioRecommendation,
  ClientExplain,
} from "@/app/types";

// ── 1. 고객 유형 프로파일 ────────────────────
export const customerProfiles: CustomerProfile[] = [
  {
    id: "corp",
    icon: "🏢",
    name: "법인 고객",
    tags: ["유휴자금", "IPO/M&A", "승계", "법인세", "단기 유동성"],
    sampleMemo:
      "고객명: 박○○ 대표 (62세, 법인 대표). 업종: 제조업. 법인 보유 현금 약 80억, 개인 금융자산 40억. 최근 자녀에게 지분 승계 고려 중. 법인세 절감 방안 문의. 유동성은 단기 6개월 내 30억 운용 필요. 위험 성향: 중립형 (원금 5% 이내 손실 허용). 부동산 매각 예정 자금 20억 추가 예상.",
  },
  {
    id: "realty",
    icon: "🏘️",
    name: "부동산 비중 높은 개인 고객",
    tags: ["부동산 편중", "임대소득", "공실", "보유세", "증여/상속"],
    sampleMemo:
      "고객명: 이○○ (58세, 개인사업자). 부동산 자산 비중 75% 이상. 임대소득 월 3천만원. 최근 공실 리스크 우려. 보유세 부담 증가로 금융자산 전환 검토. 상속세 절감 방안 문의. 원금 보전 우선, 연 5% 이상 수익 희망.",
  },
  {
    id: "cash",
    icon: "💰",
    name: "현금 비중 높은 초고액자산가",
    tags: ["현금 보유", "인플레이션", "분할투자", "안정성 선호"],
    sampleMemo:
      "고객명: 최○○ (55세, 전문직). 현금성 자산 150억 보유. 인플레이션 대비 고민. 분할 투자 선호. 원금 보전 최우선. 글로벌 분산 관심. 금융소득 종합과세 이미 해당. 해외 투자 경험 있음.",
  },
];

// ── 2. RRTTLLU 분석 데이터 ───────────────────
export const rrttlluAnalysis: Record<string, RRTTLLUData> = {
  corp: {
    Return: {
      label: "R",
      full: "Return (목표 수익률)",
      value: "6~8%",
      barPct: 55,
      badge: "MID",
    },
    Risk: {
      label: "Risk",
      full: "Risk (위험 성향)",
      value: "중립형 / ±5%",
      barPct: 40,
      badge: "MID",
    },
    TimeHorizon: {
      label: "T",
      full: "Time Horizon (투자 기간)",
      value: "3~5년",
      barPct: 45,
      badge: "MID",
    },
    Tax: {
      label: "Tax",
      full: "Tax (세금 이슈)",
      value: "법인세·양도세 절감 최우선",
      barPct: 85,
      badge: "HIGH",
    },
    Liquidity: {
      label: "L",
      full: "Liquidity (유동성)",
      value: "단기 6개월 30억 유동화",
      barPct: 70,
      badge: "HIGH",
    },
    Legal: {
      label: "Legal",
      full: "Legal (법적 제약)",
      value: "지분승계 가업상속공제",
      barPct: 75,
      badge: "HIGH",
    },
    Unique: {
      label: "U",
      full: "Unique Circumstances",
      value: "M&A 검토 IPO 준비 가능",
      barPct: 50,
      badge: "MID",
    },
  },
  realty: {
    Return: {
      label: "R",
      full: "Return (목표 수익률)",
      value: "5~7%",
      barPct: 50,
      badge: "MID",
    },
    Risk: {
      label: "Risk",
      full: "Risk (위험 성향)",
      value: "보수형 / ±3%",
      barPct: 25,
      badge: "LOW",
    },
    TimeHorizon: {
      label: "T",
      full: "Time Horizon (투자 기간)",
      value: "5~10년",
      barPct: 60,
      badge: "MID",
    },
    Tax: {
      label: "Tax",
      full: "Tax (세금 이슈)",
      value: "보유세·양도세 증여세 이슈",
      barPct: 90,
      badge: "HIGH",
    },
    Liquidity: {
      label: "L",
      full: "Liquidity (유동성)",
      value: "부동산 편중 현금 부족",
      barPct: 80,
      badge: "HIGH",
    },
    Legal: {
      label: "Legal",
      full: "Legal (법적 제약)",
      value: "상속·증여 사전 설계 필요",
      barPct: 70,
      badge: "HIGH",
    },
    Unique: {
      label: "U",
      full: "Unique Circumstances",
      value: "임대수익 공실 리스크",
      barPct: 55,
      badge: "MID",
    },
  },
  cash: {
    Return: {
      label: "R",
      full: "Return (목표 수익률)",
      value: "4~6%",
      barPct: 40,
      badge: "LOW",
    },
    Risk: {
      label: "Risk",
      full: "Risk (위험 성향)",
      value: "안정형 / ±2%",
      barPct: 20,
      badge: "LOW",
    },
    TimeHorizon: {
      label: "T",
      full: "Time Horizon (투자 기간)",
      value: "3~7년",
      barPct: 55,
      badge: "MID",
    },
    Tax: {
      label: "Tax",
      full: "Tax (세금 이슈)",
      value: "금융소득 종합과세 대상",
      barPct: 65,
      badge: "MID",
    },
    Liquidity: {
      label: "L",
      full: "Liquidity (유동성)",
      value: "즉시 유동화 가능",
      barPct: 30,
      badge: "LOW",
    },
    Legal: {
      label: "Legal",
      full: "Legal (법적 제약)",
      value: "해외투자 신고 의무",
      barPct: 40,
      badge: "MID",
    },
    Unique: {
      label: "U",
      full: "Unique Circumstances",
      value: "인플레이션 헤지 최우선",
      barPct: 60,
      badge: "MID",
    },
  },
};

// ── 3. 포트폴리오 추천 데이터 ────────────────
export const portfolioRecommendations: Record<
  string,
  PortfolioRecommendation[]
> = {
  corp: [
    {
      id: "corp-a",
      badge: "추천안 A",
      variant: "A",
      name: "안정형 인컴 포트폴리오",
      expectedReturn: "7.2%",
      volatility: "4.8%",
      afterTaxReturn: "5.9%",
      mdd: "-6.1%",
      products: [
        { name: "법인 RP", primary: true },
        { name: "MMF", primary: true },
        { name: "ELB", primary: true },
        { name: "단기채권", primary: false },
        { name: "달러예금", primary: false },
        { name: "금 ETF", primary: false },
      ],
      description:
        "법인 단기 유동성 확보에 최적화된 안정적 인컴 구조. 원금 손실 최소화하면서 법인세 절감 효과를 극대화합니다.",
    },
    {
      id: "corp-b",
      badge: "추천안 B",
      variant: "B",
      name: "글로벌 분산 포트폴리오",
      expectedReturn: "9.8%",
      volatility: "8.3%",
      afterTaxReturn: "8.1%",
      mdd: "-11.4%",
      products: [
        { name: "글로벌 주식 ETF", primary: true },
        { name: "ELS", primary: true },
        { name: "채권혼합", primary: true },
        { name: "달러", primary: false },
        { name: "RP", primary: false },
        { name: "인프라 펀드", primary: false },
      ],
      description:
        "중장기 자산 성장과 승계 설계를 동시에 고려한 분산 포트폴리오. IPO/M&A 이후 추가 유입 자금 편입에 유연하게 대응합니다.",
    },
  ],
  realty: [
    {
      id: "realty-a",
      badge: "추천안 A",
      variant: "A",
      name: "부동산 리밸런싱 인컴형",
      expectedReturn: "6.0%",
      volatility: "3.5%",
      afterTaxReturn: "4.8%",
      mdd: "-4.5%",
      products: [
        { name: "리츠 ETF", primary: true },
        { name: "채권", primary: true },
        { name: "ELB", primary: true },
        { name: "달러", primary: false },
        { name: "MMF", primary: false },
        { name: "금", primary: false },
      ],
      description:
        "부동산 편중 자산을 단계적으로 금융자산으로 전환하는 리밸런싱 전략. 임대소득을 대체할 안정적 현금흐름을 생성합니다.",
    },
    {
      id: "realty-b",
      badge: "추천안 B",
      variant: "B",
      name: "세금 최적화 분산형",
      expectedReturn: "8.1%",
      volatility: "6.9%",
      afterTaxReturn: "6.5%",
      mdd: "-9.0%",
      products: [
        { name: "해외 채권", primary: true },
        { name: "ELS", primary: true },
        { name: "주식 ETF", primary: false },
        { name: "달러예금", primary: false },
        { name: "RP", primary: true },
        { name: "원자재 ETF", primary: false },
      ],
      description:
        "상속·증여세 절감을 위한 사전 설계와 연계한 세금 최적화 구조. 증여 시 평가액 절감 효과가 있는 상품 우선 편입합니다.",
    },
  ],
  cash: [
    {
      id: "cash-a",
      badge: "추천안 A",
      variant: "A",
      name: "원금보전 인컴 포트폴리오",
      expectedReturn: "5.1%",
      volatility: "2.2%",
      afterTaxReturn: "4.2%",
      mdd: "-2.8%",
      products: [
        { name: "ELB", primary: true },
        { name: "MMF", primary: true },
        { name: "단기국채", primary: true },
        { name: "달러예금", primary: false },
        { name: "RP", primary: false },
        { name: "금 ETF", primary: false },
      ],
      description:
        "원금 보전을 최우선으로 하는 초안정형 포트폴리오. 금융소득 종합과세 기준을 고려해 계좌별 상품 배분을 최적화합니다.",
    },
    {
      id: "cash-b",
      badge: "추천안 B",
      variant: "B",
      name: "인플레이션 헤지 분산형",
      expectedReturn: "7.5%",
      volatility: "5.8%",
      afterTaxReturn: "6.1%",
      mdd: "-7.9%",
      products: [
        { name: "금 ETF", primary: true },
        { name: "달러", primary: true },
        { name: "물가채", primary: true },
        { name: "해외 ETF", primary: false },
        { name: "ELS", primary: false },
        { name: "인프라 펀드", primary: false },
      ],
      description:
        "150억 현금 자산의 실질 구매력 보전에 집중한 전략. 인플레이션 헤지 자산(금·달러·물가채) 비중을 높여 장기 가치를 지킵니다.",
    },
  ],
};

// ── 4. 고객 친화 설명 카드 ───────────────────
export const clientExplains: ClientExplain[] = [
  {
    id: "after-tax",
    icon: "💡",
    title: "세후 수익률 기준",
    text: "세전 수익률보다 실제 손에 남는 세후 수익률을 기준으로 비교했습니다. 같은 7%라도 세금을 떼고 나면 실제 수익은 다릅니다.",
  },
  {
    id: "mdd",
    icon: "🛡️",
    title: "MDD란 무엇인가요?",
    text: "투자 기간 중 가장 많이 떨어졌을 때의 손실폭입니다. 최악의 상황에서 얼마나 버틸 수 있는지를 나타냅니다.",
  },
  {
    id: "diversify",
    icon: "🌏",
    title: "분산 투자 효과",
    text: "하나의 자산에 집중하지 않고 여러 나라, 여러 자산에 나눠 투자해 특정 자산 폭락 시에도 전체 손실을 제한합니다.",
  },
  {
    id: "time",
    icon: "📅",
    title: "투자 기간과 수익",
    text: "투자 기간이 길수록 복리 효과가 커져 같은 수익률이라도 실제 손에 쥐는 금액이 크게 달라집니다.",
  },
  {
    id: "tax-opt",
    icon: "⚖️",
    title: "세금 절감 전략",
    text: "금융소득 종합과세 기준(2천만원)을 고려해 계좌 및 상품 구성을 최적화하여 고객님의 세금 부담을 줄입니다.",
  },
  {
    id: "liquidity",
    icon: "💧",
    title: "유동성 확보",
    text: "긴급 자금이 필요할 때 즉시 찾을 수 있는 유동성 비중을 전체 포트폴리오의 20~30%로 유지합니다.",
  },
];
