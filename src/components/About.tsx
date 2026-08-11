"use client";

import { useRef } from "react";
import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";
import { gsap, useGSAP, registerGsap } from "@/lib/gsap";

registerGsap();

export function About() {
  const stats = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const nums = stats.current?.querySelectorAll<HTMLElement>("[data-count]");
      if (!nums?.length) return;

      nums.forEach((el) => {
        const target = Number(el.dataset.count || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}+`;
          },
        });
      });
    },
    { scope: stats },
  );

  return (
    <section id="apropos" className="relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(ellipse_at_70%_40%,rgba(59,167,255,0.12),transparent_65%)]" />
      <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-5 md:grid-cols-[1fr_1.05fr] md:gap-12">
        <Reveal>
          <div className="clip-slant-tl glass-panel relative h-full p-7 md:p-10">
            <p className="label">Profil</p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              Construire des expériences web utiles, nettes et déployables.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
              Charte GenIA · Navy · Cyan · Full stack Next.js
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative">
            <p className="text-lg leading-relaxed text-muted">{profile.pitch}</p>

            <ul className="mt-8 flex flex-wrap gap-2.5">
              {profile.softSkills.map((s) => (
                <li
                  key={s}
                  className="orbit-chip rounded-full px-3.5 py-1.5 text-xs text-ink/90"
                >
                  {s}
                </li>
              ))}
            </ul>

            <div
              ref={stats}
              className="mt-10 grid grid-cols-3 gap-3 md:gap-4"
            >
              {[
                { count: "11", label: "Projets livrés" },
                { count: "3", label: "Ans d'impact" },
                { count: null, label: "Sites bilingues", static: "FR/EN" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="clip-hex flex min-h-[7.5rem] flex-col items-center justify-center bg-gradient-to-b from-accent/20 to-bg-elevated px-2 text-center shadow-[0_0_30px_rgba(59,167,255,0.12)]"
                >
                  {item.static ? (
                    <p className="font-[family-name:var(--font-display)] text-xl text-accent md:text-2xl">
                      {item.static}
                    </p>
                  ) : (
                    <p
                      className="font-[family-name:var(--font-display)] text-2xl text-accent md:text-3xl"
                      data-count={item.count!}
                    >
                      0+
                    </p>
                  )}
                  <p className="mt-1 max-w-[6.5rem] text-[10px] leading-snug text-muted md:text-xs">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {profile.languages.map((l) => (
                <div
                  key={l.name}
                  className="clip-ticket border border-line bg-bg-soft/80 px-4 py-3"
                >
                  <p className="text-sm text-ink">{l.name}</p>
                  <p className="text-xs text-muted">{l.level}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
