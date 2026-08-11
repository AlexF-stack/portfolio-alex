"use client";

import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";
import { Magnetic } from "@/components/motion/Magnetic";

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-20 md:py-28"
      aria-label="Services"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(59,167,255,0.1),transparent_60%)]" />

      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="label">Offre</p>
          <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-5xl">
            Ce que je livre pour vos projets
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Missions freelance à Cotonou et à distance — du brief au déploiement
            en production, avec un interlocuteur unique.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {profile.services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.06}>
              <article className="glass-panel flex h-full flex-col rounded-2xl p-6 md:p-7">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-ink">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted md:text-base">
                  {s.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.deliverables.map((d) => (
                    <li
                      key={d}
                      className="orbit-chip rounded-full px-3 py-1 text-xs text-ink/90"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 flex justify-center">
            <Magnetic>
              <a href="#contact" className="btn-primary px-8 py-3 text-sm" data-cursor>
                Discuter d&apos;un projet
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
