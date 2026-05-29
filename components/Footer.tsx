import * as React from "react";
import { Logo } from "./Logo";

/**
 * Messina Footer — cocoa canvas, cream wordmark, tidy link columns.
 */
const columns = [
  { title: "Order", links: ["Flavours", "Specials", "Gelato Cakes", "Gift Cards"] },
  { title: "Messina", links: ["Find a Store", "Our Story", "Creative Department", "Careers"] },
  { title: "More", links: ["News", "Merch", "Wholesale", "Contact"] },
];

export function Footer({ className = "" }: { className?: string }) {
  return (
    <footer
      className={`bg-[var(--brand-bg-inverse)] text-[var(--brand-text-inverse)] px-6 py-16 ${className}`}
    >
      <div className="mx-auto max-w-6xl grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo colour="cream" height={32} />
          <p className="font-[Poppins] text-sm mt-4 max-w-xs opacity-80">
            Setting the benchmark for gelato since 2002. Made fresh, in-house,
            daily.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-[Neutral_Face] uppercase tracking-[-0.03em] text-base mb-4">
              {col.title}
            </h4>
            <ul className="list-none m-0 p-0 space-y-2">
              {col.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="font-[Poppins] text-sm no-underline text-[var(--brand-text-inverse)] opacity-80 hover:opacity-100"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
