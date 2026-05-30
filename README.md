# Samsung Securities PB Insight Hub

> VVIP 맞춤 자산관리 제안 대시보드

PB가 VVIP 고객 상담 메모를 입력하면 고객 유형, 세금, 유동성, 위험성향을 분석하고 맞춤형 포트폴리오와 금융상품 제안을 제공하는 웹앱입니다.

## 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3
- **Icons**: Lucide React
- **Deployment**: Vercel

## 프로젝트 구조

```
pb-insight-hub/
├── app/
│   ├── components/
│   │   ├── Header.tsx           # 헤더 + 다크모드 토글
│   │   ├── StatusBar.tsx        # 분석 상태 표시바
│   │   ├── SectionLabel.tsx     # 섹션 구분 레이블
│   │   ├── CustomerTypeCards.tsx # 고객 유형 선택 카드 3개
│   │   ├── MemoInput.tsx        # 상담 메모 textarea + AI 분석 버튼
│   │   ├── RRTTLLUPanel.tsx     # RRTTLLU 분석 카드 패널
│   │   ├── PortfolioCards.tsx   # 포트폴리오 추천안 A/B 카드
│   │   └── ClientExplainSection.tsx # 고객 친화 설명 카드
│   ├── data/
│   │   └── mockData.ts          # ← API 연동 시 이 파일만 교체
│   ├── types/
│   │   └── index.ts             # 공유 TypeScript 타입
│   ├── lib/
│   │   └── utils.ts             # cn() 유틸리티
│   ├── globals.css              # CSS 변수 + Tailwind directives
│   ├── layout.tsx               # 루트 레이아웃 + 메타데이터
│   └── page.tsx                 # 메인 페이지 (상태 관리 중심)
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

## 로컬 실행

```bash
npm install
npm run dev
# http://localhost:3000
```

## GitHub 업로드

```bash
git init
git add .
git commit -m "feat: initial Samsung Securities PB Insight Hub"
git branch -M main
git remote add origin https://github.com/<your-username>/pb-insight-hub.git
git push -u origin main
```

## Vercel 배포

### 방법 1 — Vercel 웹 대시보드 (권장)

1. [vercel.com](https://vercel.com) 로그인
2. **Add New → Project** 클릭
3. GitHub 저장소 `pb-insight-hub` 선택
4. Framework Preset: **Next.js** (자동 감지)
5. **Deploy** 클릭 → 약 60초 후 배포 완료

### 방법 2 — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel          # 첫 배포
vercel --prod   # 프로덕션 배포
```

## API 연동 가이드

현재 모든 데이터는 `app/data/mockData.ts`에 정의된 mock 데이터를 사용합니다.
백엔드 API 준비 시 아래 세 가지만 교체하면 됩니다.

```typescript
// app/data/mockData.ts 대신 API 호출로 교체

// 예시: RRTTLLU 분석 API 연동
export async function fetchRRTTLLUAnalysis(
  memo: string,
  customerType: string
): Promise<RRTTLLUData> {
  const res = await fetch("/api/analyze", {
    method: "POST",
    body: JSON.stringify({ memo, customerType }),
  });
  return res.json();
}
```

`app/page.tsx`의 `handleAnalyze` 함수에서 해당 fetch를 호출하도록 연결하면 됩니다.

## 환경 변수

API 키가 필요한 경우 `.env.local` 파일을 생성하세요.

```
NEXT_PUBLIC_API_URL=https://your-api.example.com
ANTHROPIC_API_KEY=sk-ant-...
```

Vercel에서는 **Settings → Environment Variables**에서 동일하게 설정합니다.
