"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { QuickInquiryForm } from "./quick-inquiry-form";

export function QuickInquiryWidget() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Avoid duplicating the full contact form right next to itself.
  if (pathname?.startsWith("/contact")) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="quick-inquiry-panel"
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-2 border border-r-0 border-[#202938] bg-[#F5F7FA] px-2.5 py-4 text-[#080B12] shadow-[0_4px_24px_rgba(0,0,0,0.5)] transition-all duration-200 hover:bg-[#60A5FA] hover:text-[#080B12] hover:-translate-x-1 sm:flex"
        style={{ writingMode: "vertical-rl" }}
      >
        <span className="rotate-180 text-xs font-semibold tracking-[0.14em] uppercase">Quick Inquiry</span>
      </button>

      {/* Mobile fallback: a bottom-anchored bar instead of a side tab, since
          a vertical edge tab doesn't work well at phone widths. */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="quick-inquiry-panel"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#202938] bg-[#F5F7FA] px-4 py-3 text-center text-sm font-semibold tracking-wide text-[#080B12] transition-colors duration-200 hover:bg-[#60A5FA] sm:hidden"
      >
        Quick Inquiry
      </button>

      {open && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div
            id="quick-inquiry-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Quick inquiry"
            className="absolute right-0 top-0 h-full w-full max-w-sm overflow-y-auto border-l border-[#202938] bg-[#111827] p-6 shadow-2xl text-[#F5F7FA]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#3B82F6]">Quick Inquiry</p>
                <h2 className="mt-1 font-display text-xl text-[#F5F7FA]">Send us a message</h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="text-2xl leading-none text-[#A8B1C2] hover:text-[#60A5FA] transition-colors"
              >
                ×
              </button>
            </div>

            <p className="mt-3 text-sm text-[#A8B1C2]">
              For a full project brief, use the{" "}
              <Link href="/contact" className="underline underline-offset-4 text-[#F5F7FA] hover:text-[#60A5FA] transition-colors">Contact page</Link>{" "}
              instead — this is for quick questions.
            </p>

            <div className="mt-6">
              <QuickInquiryForm />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
