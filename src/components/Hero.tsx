"use client";

import Image from "next/image";
import { useRef } from "react";
import { profile } from "@/content/profile";
import { Magnetic } from "@/components/motion/Magnetic";
import { SplitWords } from "@/components/motion/SplitWords";
import { gsap, useGSAP, registerGsap } from "@/lib/gsap";

registerGsap();

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const q = gsap.utils.selector(root);

      if (reduce) {
        gsap.set(q(".hero-fade, .split-word, .hero-media, .hero-mark"), {
          clearProps: "all",
          opacity: 1,
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(q(".hero-media"), { y: 40, scale: 0.96, opacity: 0, duration: 1.2 }, 0)
        .from(q(".hero-mark"), { y: 16, autoAlpha: 0, duration: 0.7 }, 0.15)
        .from(
          q(".split-word"),
          { yPercent: 110, stagger: 0.045, duration: 0.9 },
          0.2,
        )
        .from(
          q(".hero-fade"),
          { y: 22, autoAlpha: 0, stagger: 0.08, duration: 0.7 },
          0.45,
        );

      gsap.to(q(".hero-media-img"), {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.to(q(".hero-frame-glow"), {
        scale: 1.08,
        opacity: 0.9,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      className="relative min-h-[100svh] overflow-hidden mesh"
      aria-label="Introduction"
    >
      <div
        className="pointer-events-none absolute -right-10 top-20 h-80 w-80 opacity-60 md:right-[8%] md:top-24 md:h-[36rem] md:w-[36rem]"
        aria-hidden
      >
        <div className="hero-frame-glow hex-glow absolute inset-0 will-change-transform" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-[1.05fr_0.95fr] md:gap-12 md:pb-20 md:pt-28">
        <div className="order-2 max-w-xl md:order-1">
          <div className="hero-mark mb-6 flex items-center gap-3">
            <Image
              src={profile.logo}
              alt="GenIA"
              width={56}
              height={56}
              className="h-12 w-12 object-contain drop-shadow-[0_0_18px_rgba(59,167,255,0.45)] md:h-14 md:w-14"
              priority
            />
            <div>
              <p className="label">Fondateur · GenIA</p>
              <p className="mt-1 text-sm text-muted">
                {profile.location} · Freelance
              </p>
            </div>
          </div>

          <SplitWords
            as="h1"
            text={profile.brand}
            className="font-[family-name:var(--font-display)] text-[clamp(2.8rem,7.5vw,5rem)] font-semibold leading-[0.95] tracking-tight text-ink"
          />

          <p className="hero-fade mt-3 font-[family-name:var(--font-display)] text-xl font-medium text-accent md:text-2xl">
            {profile.title}
          </p>

          <p className="hero-fade mt-5 max-w-md text-base leading-relaxed text-muted md:text-lg">
            {profile.tagline} Sites corporate, produits web et formation IA —
            livrés de bout en bout.
          </p>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projets" className="btn-primary px-6 py-3 text-sm" data-cursor>
                Voir les projets
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a
                href={profile.cvPath}
                download={profile.cvFilename}
                className="btn-ghost px-6 py-3 text-sm font-medium"
                data-cursor
              >
                Télécharger le CV
              </a>
            </Magnetic>
          </div>

          <div className="hero-fade mt-12 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-muted">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(59,167,255,0.8)]" />
            Scroll
          </div>
        </div>

        <div className="hero-media order-1 relative mx-auto w-full max-w-[420px] md:order-2 md:mx-0 md:max-w-none">
          <div className="absolute -inset-3 rounded-[2rem] bg-accent/20 blur-2xl md:-inset-5" />
          <div className="relative overflow-hidden rounded-[1.6rem] border border-accent/40 bg-bg-elevated shadow-[0_0_0_1px_rgba(59,167,255,0.15),0_30px_80px_rgba(0,0,0,0.45)]">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <div className="hero-media-img absolute inset-0 will-change-transform">
                <Image
                  src={profile.portrait}
                  alt={`Portrait de ${profile.name}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 42vw"
                  className="object-cover object-[center_18%]"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/80 to-transparent" />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-accent/25" />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-accent/20 bg-bg/90 px-4 py-3 backdrop-blur-md">
              <div>
                <p className="text-sm font-semibold text-ink">{profile.shortName}</p>
                <p className="text-xs text-accent">{profile.title}</p>
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
                GenIA
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
