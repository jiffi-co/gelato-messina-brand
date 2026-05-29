import * as React from "react";

/**
 * Messina Card — for flavours, specials, cakes, news tiles.
 * Cream-on-raised by default with a cocoa hairline; flip `inverse` for
 * a cocoa tile with cream text. Generous rounding, no heavy shadows —
 * Messina leans flat and confident, not glossy.
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  inverse?: boolean;
}

export function Card({ inverse = false, className = "", children, ...props }: CardProps) {
  const skin = inverse
    ? "bg-[var(--brand-bg-inverse)] text-[var(--brand-text-inverse)]"
    : "bg-[var(--brand-bg-raised)] text-[var(--brand-text-primary)] border border-[var(--brand-border-default)]";
  return (
    <div
      className={`rounded-[var(--radius-lg)] overflow-hidden p-6 ${skin} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardTitle({ className = "", ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={`font-[Neutral_Face] uppercase tracking-[-0.03em] text-xl leading-none mb-2 ${className}`}
      {...props}
    />
  );
}

export default Card;
