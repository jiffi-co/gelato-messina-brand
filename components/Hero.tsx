import * as React from "react";
import { Button } from "./Button";

/**
 * Messina Hero — cocoa canvas, oversized cream display headline set tight
 * and in caps, one punchy line of body, and a primary action. Optional
 * Fluffy Scoop or wallpaper pattern can sit behind/beside as a playful accent.
 */
export interface HeroProps {
  eyebrow?: string;
  heading: string;
  body?: string;
  ctaLabel?: string;
  onCta?: () => void;
  className?: string;
}

export function Hero({
  eyebrow,
  heading,
  body,
  ctaLabel = "Find a store",
  onCta,
  className = "",
}: HeroProps) {
  return (
    <section
      className={`bg-[var(--brand-bg-inverse)] text-[var(--brand-text-inverse)] px-6 py-24 md:py-32 ${className}`}
    >
      <div className="mx-auto max-w-4xl text-center">
        {eyebrow && (
          <p className="font-[Poppins] uppercase tracking-[0.2em] text-sm mb-4 opacity-80">
            {eyebrow}
          </p>
        )}
        <h1 className="font-[Neutral_Face] uppercase tracking-[-0.03em] leading-[0.95] text-5xl md:text-7xl mb-6">
          {heading}
        </h1>
        {body && (
          <p className="font-[Poppins] text-lg md:text-xl max-w-2xl mx-auto mb-10 opacity-90">
            {body}
          </p>
        )}
        {ctaLabel && (
          <Button variant="accent" onClick={onCta}>
            {ctaLabel}
          </Button>
        )}
      </div>
    </section>
  );
}

export default Hero;
