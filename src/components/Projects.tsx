"use client";

import Image from "next/image";
import { useRef } from "react";
import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";
import { gsap, useGSAP, registerGsap } from "@/lib/gsap";

registerGsap();

const shapeClass = [
  "rounded-2xl",
  "rounded-2xl",
  "rounded-2xl",
  "rounded-2xl",
  "rounded-2xl",
  "rounded-2xl",
  "rounded-2xl",
  "rounded-2xl",
] as const;

export function Projects() {
  const list = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const rows = gsap.utils.toArray<HTMLElement>(".project-row");
      if (!rows.length) return;

      // Always visible by default — never leave items stuck at opacity 0
      gsap.set(rows, { clearProps: "opacity,visibility,transform" });

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        rows,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.07,
          duration: 0.75,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: list.current,
            start: "top 90%",
            once: true,
            // If already in view / refresh miss, show anyway
            onRefresh(self) {
              if (self.progress > 0) {
                gsap.set(rows, { opacity: 1, y: 0 });
              }
            },
          },
        },
      );

      const cleanups: Array<() => void> = [];
      rows.forEach((row) => {
        const media = row.querySelector<HTMLElement>(".project-media");
        const enter = () => {
          gsap.to(media, { scale: 1.04, duration: 0.5, ease: "power2.out" });
        };
        const leave = () => {
          gsap.to(media, { scale: 1, duration: 0.45, ease: "power3.out" });
        };
        row.addEventListener("mouseenter", enter);
        row.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          row.removeEventListener("mouseenter", enter);
          row.removeEventListener("mouseleave", leave);
        });
      });

      return () => cleanups.forEach((fn) => fn());
    },
    { scope: list },
  );

  return (
    <section
      id="projets"
      className="relative overflow-hidden border-y border-line py-24 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,167,255,0.08),transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label">Réalisations</p>
              <h2 className="mt-3 max-w-xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-5xl">
                Tous les projets sont livrés — corporate, produit et impact.
              </h2>
            </div>
            <p className="max-w-xs text-sm text-muted md:text-right">
              {profile.projects.length} projets en production · liens live
            </p>
          </div>
        </Reveal>

        <div
          ref={list}
          className="mt-12 grid gap-5 sm:grid-cols-2"
        >
          {profile.projects.map((p, i) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              data-cursor
              className={`project-row group relative block overflow-hidden border border-line/80 bg-bg-elevated/50 opacity-100 transition hover:border-accent/50 hover:shadow-[0_0_40px_rgba(59,167,255,0.14)] ${shapeClass[i % shapeClass.length]}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-bg-soft">
                <Image
                  src={p.image}
                  alt={`Capture — ${p.name}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="project-media object-cover object-top will-change-transform"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/25 to-transparent" />
                <span className="absolute left-4 top-4 bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-ink shadow-[0_0_20px_rgba(59,167,255,0.45)]">
                  {p.kind}
                </span>
              </div>

              <div className="relative p-5 md:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-ink transition group-hover:text-accent md:text-2xl">
                    {p.name}
                  </h3>
                  <span className="shrink-0 text-accent opacity-70 transition group-hover:translate-x-1 group-hover:opacity-100">
                    →
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {p.blurb}
                </p>
                <p className="mt-3 text-xs text-muted/80">
                  {p.stack.join(" · ")}
                </p>
                <p className="mt-2 truncate text-[11px] text-accent/80">
                  {p.href.replace(/^https?:\/\//, "")}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
