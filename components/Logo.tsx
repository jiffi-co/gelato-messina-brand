import * as React from "react";

/**
 * Messina primary wordmark.
 * Renders the SVG variant that matches the background you're placing it on.
 * Clear space = at least the cap-height of the wordmark on all sides;
 * minimum legible width ~120px. Never recolour outside the approved set,
 * never stretch, never add effects.
 *
 * colour: cocoa | cream | black | charcoal | white
 *   cocoa  → on cream / pistachio / light backgrounds
 *   cream  → on cocoa / charcoal / photography
 *   white  → on dark photography where cream is too warm
 */
type LogoColour = "cocoa" | "cream" | "black" | "charcoal" | "white";

export interface LogoProps {
  colour?: LogoColour;
  /** rendered height in px; width scales with the wordmark ratio */
  height?: number;
  className?: string;
  /** path prefix to the repo /logo folder, if not served from root */
  basePath?: string;
}

export function Logo({
  colour = "cocoa",
  height = 40,
  className = "",
  basePath = "/logo",
}: LogoProps) {
  return (
    <img
      src={`${basePath}/svg/logo-primary-${colour}.svg`}
      alt="Gelato Messina"
      height={height}
      style={{ height, width: "auto", display: "block" }}
      className={className}
    />
  );
}

export default Logo;
