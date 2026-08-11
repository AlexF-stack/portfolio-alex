"use client";

import Image from "next/image";
import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";
import { Magnetic } from "@/components/motion/Magnetic";

export function CaseStudy() {
  const cs = profile.caseStudy;

  return (
    <section
      id="etude-de-cas"
      className="relative overflow-hidden py-20 md:py-28"
      aria-label="Étude de cas"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_30%,rgba(59,167,255,0.08),transparent_55%)]" />

      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="label">Étude de cas</p>
          <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-5xl">
            {cs.title} — {cs.subtitle}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <Reveal delay={0.05}>
            <div className="relative overflow-hidden rounded-2xl border border-line">
              <div className="relative aspect-[16/10]">
                <Image
                  src={cs.image}
                  alt={`Capture — ${cs.title}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-accent">
                  Problème
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                  {cs.problem}
                </p>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-accent">
                  Approche
                </h3>
                <ul className="mt-2 space-y-2">
                  {cs.approach.map((step) => (
                    <li
                      key={step}
                      className="flex gap-2 text-sm text-muted md:text-base"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-accent">
                  Résultat
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                  {cs.result}
                </p>
              </div>

              <p className="text-xs text-muted/80">{cs.stack.join(" · ")}</p>

              <Magnetic strength={0.2}>
                <a
                  href={cs.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost w-fit px-5 py-2.5 text-sm"
                  data-cursor
                >
                  Voir le site live →
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
