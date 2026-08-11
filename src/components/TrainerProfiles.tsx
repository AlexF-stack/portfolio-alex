"use client";

import Image from "next/image";
import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";
import { Magnetic } from "@/components/motion/Magnetic";

export function TrainerProfiles() {
  return (
    <section
      id="formateur"
      className="relative overflow-hidden border-y border-line py-20 md:py-28"
      aria-label="Profil formateur"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(59,167,255,0.12),transparent_55%)]" />

      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="label">Transmission</p>
          <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-5xl">
            Profil formateur
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            En parallèle du développement, j&apos;anime des formations IA —
            jeunesse via GenIA, et entreprises via Top Trainer Academy.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {profile.trainerProfiles.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08}>
              <article className="glass-panel flex h-full flex-col rounded-2xl p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-accent/30 bg-bg">
                    <Image
                      src={t.logo}
                      alt={`Logo ${t.org}`}
                      width={64}
                      height={64}
                      className="h-12 w-12 object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-accent">
                      {t.role}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-ink">
                      {t.org}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{t.place}</p>
                  </div>
                </div>

                <p className="mt-5 flex-1 text-sm leading-relaxed text-muted md:text-base">
                  {t.detail}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {t.focus.map((f) => (
                    <li
                      key={f}
                      className="orbit-chip rounded-full px-3 py-1.5 text-xs text-ink/90"
                    >
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Magnetic strength={0.2}>
                    <a
                      href={t.href}
                      {...(t.href.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className="btn-ghost px-5 py-2.5 text-sm"
                      data-cursor
                    >
                      {t.href.startsWith("http")
                        ? "Voir la plateforme"
                        : "Discuter d'une formation"}
                    </a>
                  </Magnetic>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
