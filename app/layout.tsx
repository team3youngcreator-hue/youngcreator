import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Samsung Securities PB Insight Hub",
  description:
    "VVIP 맞춤 자산관리 제안 대시보드 – 상담 메모 입력만으로 고객의 자산 구조, 유동성, 세금 이슈를 분석하고 포트폴리오 제안서까지 생성합니다.",
  keywords: ["삼성증권", "PB", "자산관리", "VVIP", "포트폴리오", "RRTTLLU"],
  openGraph: {
    title: "Samsung Securities PB Insight Hub",
    description: "VVIP 맞춤 자산관리 제안 대시보드",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
