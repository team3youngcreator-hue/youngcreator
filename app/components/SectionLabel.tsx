interface SectionLabelProps {
  children: React.ReactNode;
}

export default function SectionLabel({ children }: SectionLabelProps) {
  return (
    <div
      className="flex items-center gap-2 mb-3 text-[11px] uppercase tracking-[1.5px]"
      style={{ color: "var(--text-3)", fontFamily: "var(--font-space-mono)" }}
    >
      {children}
      <div
        className="flex-1 h-px"
        style={{ background: "var(--border)" }}
      />
    </div>
  );
}
