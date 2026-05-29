import * as React from "react";
import { Nav } from "../components/Nav";
import { Hero } from "../components/Hero";
import { Card, CardTitle } from "../components/Card";
import { CTASection } from "../components/CTASection";
import { Footer } from "../components/Footer";
import { Character } from "../components/Character";

/**
 * Reference landing page wiring the Messina components together.
 * Demonstrates the page rhythm: cocoa hero → cream content → pistachio CTA
 * → cocoa footer. Drop it into any Tailwind app that imports styles/globals.css.
 */
const specials = [
  { name: "Robert Brownie Jnr.", note: "Milk chocolate gelato, fudge, brownie" },
  { name: "Dr. Evil's Magic Mushroom", note: "The cake that started the cult" },
  { name: "How Now", note: "Boysenberry cheesecake, but make it a cake" },
];

export default function Landing() {
  return (
    <main className="bg-[var(--brand-bg-default)] text-[var(--brand-text-primary)]">
      <Nav />

      <Hero
        eyebrow="Since 2002"
        heading="The benchmark for gelato"
        body="40 flavours in every cabinet, made fresh on the premises, daily. 35 permanent, 5 specials, and over 5,000 in the bank."
        ctaLabel="Find a store"
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-[Neutral_Face] uppercase tracking-[-0.03em] text-4xl md:text-5xl leading-none">
            This week's specials
          </h2>
          <Character scoop="cone" size={88} className="hidden md:block" />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {specials.map((s) => (
            <Card key={s.name}>
              <CardTitle>{s.name}</CardTitle>
              <p className="font-[Poppins] text-sm m-0 opacity-80">{s.note}</p>
            </Card>
          ))}
        </div>
      </section>

      <CTASection
        heading="Want free gelato?"
        body="Earn 10% back in points on every order, a free scoop on your birthday, and specials up to two weeks early. Only on the Messina app."
        ctaLabel="Get me free gelato"
      />

      <Footer />
    </main>
  );
}
