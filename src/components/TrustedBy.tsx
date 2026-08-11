"use client";

import Image from "next/image";
import { useRef } from "react";
import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";
import { gsap, useGSAP, registerGsap } from "@/lib/gsap";

registerGsap();

export function TrustedBy() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".trust-item");
      if (!items.length) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(items, {
        y: 24,
        stagger: 0.05,
        duration: 0.7,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: root.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="confiance"
      className="relative overflow-hidden border-y border-line py-16 md:py-20"
      aria-label="Ceux qui me font confiance"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,167,255,0.08),transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label">Partenaires</p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight md:text-4xl">
                Ceux qui me font confiance
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted md:text-right">
              Marques et projets livrés en production.
            </p>
          </div>
        </Reveal>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 md:gap-4">
          {profile.trustedBy.map((brand) => (
            <li key={brand.name} className="trust-item">
              <a
                href={brand.href}
                target="_blank"
                rel="noreferrer"
                data-cursor
                className="group flex h-28 flex-col items-center justify-center gap-2 rounded-2xl border border-line bg-bg-elevated/50 px-4 py-4 transition hover:border-accent/45 hover:bg-accent/5 hover:shadow-[0_0_28px_rgba(59,167,255,0.12)] md:h-32"
                title={brand.name}
              >
                <span className="relative flex h-12 w-full items-center justify-center md:h-14">
                  <Image
                    src={brand.logo}
                    alt={`Logo ${brand.name}`}
                    width={160}
                    height={56}
                    className="max-h-12 w-auto max-w-[85%] object-contain opacity-90 transition group-hover:opacity-100 md:max-h-14"
                  />
                </span>
                <span className="text-center text-[10px] uppercase tracking-[0.14em] text-muted transition group-hover:text-accent">
                  {brand.name}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
