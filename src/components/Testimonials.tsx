"use client";

import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";

export function Testimonials() {
  return (
    <section
      id="temoignages"
      className="relative overflow-hidden border-y border-line py-20 md:py-28"
      aria-label="Témoignages"
    >
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="label">Confiance</p>
          <h2 className="mt-3 max-w-xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-5xl">
            Ce qu&apos;on dit des livraisons
          </h2>
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {profile.testimonials.map((t, i) => (
            <Reveal key={t.org} delay={i * 0.07}>
              <li className="glass-panel flex h-full flex-col rounded-2xl p-6 md:p-7">
                <blockquote className="flex-1 text-sm leading-relaxed text-muted md:text-base">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <footer className="mt-5 border-t border-line pt-4">
                  <p className="text-sm font-semibold text-ink">{t.author}</p>
                  <p className="mt-0.5 text-xs text-accent">{t.org}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </footer>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
