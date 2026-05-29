import * as React from "react";

/**
 * Fluffy Scoop — Messina's illustrated mascot device.
 * Two illustrations exist: the pattern-wrapped gelato tub and the
 * pistachio-and-cream double cone. Use sparingly as a playful accent
 * (hero corner, empty states, loading, merch nods) — never as a logo
 * substitute and never alongside the formal wordmark in the same lockup.
 *
 * scoop: "cone" | "tub"
 */
type Scoop = "cone" | "tub";

export interface CharacterProps {
  scoop?: Scoop;
  size?: number;
  className?: string;
  basePath?: string;
}

export function Character({
  scoop = "cone",
  size = 160,
  className = "",
  basePath = "/characters",
}: CharacterProps) {
  return (
    <img
      src={`${basePath}/svg/character-fluffy-scoop-${scoop}.svg`}
      alt={`Fluffy Scoop ${scoop}`}
      style={{ width: size, height: "auto", display: "block" }}
      className={className}
    />
  );
}

export default Character;
