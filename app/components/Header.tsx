"use client";

import { Moon, Sun } from "lucide-react";

interface HeaderProps {
  darkMode: boolean;
  onToggleDark: () => void;
}

export default function Header({ darkMode, onToggleDark }: HeaderProps) {
  return (
    <header
      className="rounded-2xl p-7 mb-6 relative overflow-hidden flex justify-between items-center gap-4"
      style={{
        background:
          "linear-gradient(135deg, var(--navy) 0%, var(--navy-3) 60%, #1B5FB8 100%)",
      }}
    >
      {/* Decorative circles */}
      <div
        className="absolute top-[-40px] right-[-40px] w-48 h-48 rounded-full pointer-events-none"
        style={{ border: "40px solid rgba(255,255,255,0.04)" }}
      />
      <div
        className="absolute bottom-[-30px] right-20 w-28 h-28 rounded-full pointer-events-none"
        style={{ border: "20px solid rgba(200,168,75,0.12)" }}
      />

      <div className="relative z-10">
        <span
          className="inline-block text-[10px] font-mono-en tracking-[2px] mb-2.5 px-2 py-1 rounded"
          style={{
            color: "var(--gold-light)",
            background: "rgba(200,168,75,0.15)",
            border: "1px solid rgba(200,168,75,0.3)",
            letterSpacing: "2px",
          }}
        >
          SAMSUNG SECURITIES · PB INSIGHT HUB
        </span>

        <h1
          className="font-serif-en text-[26px] text-white leading-tight mb-1.5"
          style={{ letterSpacing: "0.5px" }}
        >
          VVIP 맞춤 자산관리
          <br />
          제안 대시보드
        </h1>

        <p className="text-[15px] font-medium mb-1.5 text-white/85">
          AI 기반 고객 분석 &amp; 포트폴리오 생성 플랫폼
        </p>

        <p
          className="text-[12px] leading-relaxed max-w-lg"
          style={{ color: "rgba(255,255,255,0.55)" }}
        >
          상담 메모 입력만으로 고객의 자산 구조, 유동성, 세금 이슈를 분석하고
          포트폴리오 제안서까지 생성합니다.
        </p>
      </div>

      <button
        onClick={onToggleDark}
        className="relative z-10 flex items-center gap-1.5 text-white text-xs px-3.5 py-2 rounded-lg flex-shrink-0 transition-all duration-200"
        style={{
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.2)",
          fontFamily: "var(--font-noto-kr)",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "rgba(255,255,255,0.2)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = "rgba(255,255,255,0.1)")
        }
        aria-label={darkMode ? "라이트 모드로 전환" : "다크 모드로 전환"}
      >
        {darkMode ? <Sun size={14} /> : <Moon size={14} />}
        {darkMode ? "라이트 모드" : "다크 모드"}
      </button>
    </header>
  );
}
