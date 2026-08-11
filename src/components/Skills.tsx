"use client";

import { useRef } from "react";
import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";
import { gsap, useGSAP, registerGsap } from "@/lib/gsap";

registerGsap();

const marqueeItems = Object.values(profile.skills).flat();

export function Skills() {
  const marquee = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const track = marquee.current?.querySelector<HTMLElement>(".marquee-track");
      if (!track) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const width = track.scrollWidth / 2;
      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: -width,
          duration: 28,
          ease: "none",
          repeat: -1,
        },
      );

      gsap.from(".skill-panel", {
        y: 36,
        stagger: 0.1,
        duration: 0.75,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: root.current,
          start: "top 70%",
          once: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="competences"
      className="relative overflow-hidden border-y border-line bg-bg-elevated/40 py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,167,255,0.1),transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label">Stack</p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-5xl">
                Compétences
              </h2>
            </div>
            <p className="text-sm text-muted">Orbites tech · marquee incliné</p>
          </div>
        </Reveal>

        <div
          ref={marquee}
          className="marquee-angle relative mt-12 overflow-hidden border border-accent/20 bg-bg/60 py-5 shadow-[0_0_40px_rgba(59,167,255,0.08)]"
          aria-hidden
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg-elevated to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg-elevated to-transparent" />
          <div className="marquee-track flex w-max gap-3 will-change-transform">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="shrink-0 bg-accent/10 px-4 py-2 text-sm font-medium text-accent"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {Object.entries(profile.skills).map(([group, items], i) => (
            <div
              key={group}
              className={`skill-panel glass-panel p-6 md:p-7 ${
                i % 2 === 0 ? "clip-slant-tl" : "clip-slant-br"
              }`}
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_rgba(59,167,255,0.8)]" />
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                  {group}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="orbit-chip rounded-sm px-3 py-1.5 text-sm text-ink/90">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
