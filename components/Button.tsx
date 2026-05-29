import * as React from "react";

/**
 * Messina Button.
 * Colours are pulled from the brand CSS variables (tokens/tokens.css), so a button
 * automatically re-skins under [data-brand-mode="creative"] or ="eats".
 *
 * variant:
 *   primary   — cocoa fill, cream text (the workhorse)
 *   secondary — cocoa outline on transparent
 *   accent    — pistachio fill, cocoa text (playful, top-of-funnel)
 */
type Variant = "primary" | "secondary" | "accent";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] " +
  "px-6 py-3 font-[Poppins] text-sm font-semibold uppercase tracking-wide " +
  "transition-colors duration-150 focus-visible:outline focus-visible:outline-[3px] " +
  "focus-visible:outline-offset-2 focus-visible:outline-[color:var(--brand-focus-ring)] " +
  "cursor-pointer disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--brand-action-bg)] text-[var(--brand-action-text)] " +
    "hover:bg-[var(--brand-action-hover)]",
  secondary:
    "bg-transparent text-[var(--brand-text-primary)] border-2 " +
    "border-[var(--brand-border-default)] hover:bg-[var(--brand-text-primary)] " +
    "hover:text-[var(--brand-text-inverse)]",
  accent:
    "bg-[var(--brand-accent-primary)] text-[var(--brand-text-primary)] " +
    "hover:brightness-95",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export default Button;
