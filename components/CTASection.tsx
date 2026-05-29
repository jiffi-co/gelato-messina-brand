import * as React from "react";
import { Button } from "./Button";

/**
 * Messina CTA band — a pistachio strip to close a page with a single ask.
 * Cocoa text on pistachio passes contrast comfortably. Keep the copy short
 * and a little cheeky ("Want free gelato?", "Get me free gelato!").
 */
export interface CTASectionProps {
  heading: string;
  body?: string;
  ctaLabel: string;
  onCta?: () => void;
  className?: string;
}

export function CTASection({
  heading,
  body,
  ctaLabel,
  onCta,
  className = "",
}: CTASectionProps) {
  return (
    <section
      className={`bg-[var(--brand-accent-primary)] text-[var(--brand-text-primary)] px-6 py-16 text-center ${className}`}
    >
      <div className="mx-auto max-w-2xl">
        <h2 className="font-[Neutral_Face] uppercase tracking-[-0.03em] leading-none text-4xl md:text-5xl mb-4">
          {heading}
        </h2>
        {body && <p className="font-[Poppins] text-lg mb-8">{body}</p>}
        <Button variant="primary" onClick={onCta}>
          {ctaLabel}
        </Button>
      </div>
    </section>
  );
}

export default CTASection;
