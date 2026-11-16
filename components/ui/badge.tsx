import { type ReactNode } from "react";

type Tone = "neutral" | "accent" | "demo" | "sponsored" | "featured" | "partner";

const toneClasses: Record<Tone, string> = {
  neutral: "bg-[#111827] text-[#A8B1C2] border-[#202938]",
  accent: "bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/30",
  demo: "bg-[#0D111A] text-[#A8B1C2] border-[#202938]",
  sponsored: "bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/30",
  featured: "bg-[#3B82F6]/15 text-[#60A5FA] border-[#3B82F6]/40",
  partner: "bg-[#111827] text-[#A8B1C2] border-[#202938]",
};

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: Tone }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide uppercase ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
