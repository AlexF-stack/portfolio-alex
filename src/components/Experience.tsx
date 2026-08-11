"use client";

import { useRef } from "react";
import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";
import { gsap, useGSAP, registerGsap } from "@/lib/gsap";

registerGsap();

export function Experience() {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".exp-item");
      if (!items.length) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(items, {
        x: -28,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: track.current,
          start: "top 78%",
          once: true,
        },
      });
    },
    { scope: track },
  );

  return (
    <section id="parcours" className="relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="label">Parcours</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-5xl">
            Expériences & formation
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div ref={track} className="space-y-3">
            {profile.experiences.map((e) => (
              <article
                key={`${e.org}-${e.role}`}
                className="exp-item relative grid gap-3 py-2 md:grid-cols-[140px_1fr] md:gap-6"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-muted md:pt-6">
                  {e.period}
                </p>
                <div className="glass-panel rounded-2xl p-5 md:p-6">
                  <h3 className="font-[family-name:var(--font-display)] text-xl text-ink md:text-2xl">
                    {e.role}
                  </h3>
                  <p className="mt-1 text-sm text-accent">
                    {e.org}
                    {e.place ? ` · ${e.place}` : ""}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {e.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.08}>
              <div className="space-y-8 rounded-2xl border border-accent/25 bg-gradient-to-br from-bg-elevated to-bg p-6 md:p-7">
                <div>
                  <h3 className="label">Formation</h3>
                  <ul className="mt-5 space-y-5">
                    {profile.education.map((ed) => (
                      <li key={ed.title}>
                        <p className="text-sm font-medium text-ink">{ed.title}</p>
                        <p className="mt-1 text-xs text-muted">
                          {[ed.school, ed.year].filter(Boolean).join(" · ")}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="label">Certification</h3>
                  <ul className="mt-5 space-y-4">
                    {profile.certifications.map((c) => (
                      <li key={c.title}>
                        <p className="text-sm font-medium text-ink">{c.title}</p>
                        <p className="mt-1 text-xs text-muted">
                          {c.org} · {c.date}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
