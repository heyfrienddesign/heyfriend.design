"use client";

import type { ServiceId } from "@/lib/content";
import { requestQuote } from "@/lib/quote-intent";

type QuoteButtonProps = {
  children: React.ReactNode;
  services?: ServiceId[];
  className?: string;
  variant?: "solid" | "ghost" | "ink";
};

export function QuoteButton({
  children,
  services,
  className = "",
  variant = "solid",
}: QuoteButtonProps) {
  const styles = {
    solid:
      "bg-ink text-paper hover:bg-orange hover:text-ink border-ink",
    ghost:
      "bg-transparent text-ink hover:bg-ink hover:text-paper border-ink",
    ink: "bg-orange text-ink hover:bg-paper border-ink",
  }[variant];

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center border-2 px-5 py-3 text-sm font-semibold tracking-wide uppercase transition-colors ${styles} ${className}`}
      onClick={() => requestQuote(services)}
    >
      {children}
    </button>
  );
}
