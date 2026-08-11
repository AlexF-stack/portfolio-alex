"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { Magnetic } from "@/components/motion/Magnetic";
import { gsap, useGSAP, registerGsap } from "@/lib/gsap";

registerGsap();

const links = [
  { href: "#confiance", label: "Confiance" },
  { href: "#formateur", label: "Formateur" },
  { href: "#projets", label: "Projets" },
  { href: "#parcours", label: "Parcours" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      gsap.from(".nav-item", {
        y: -16,
        autoAlpha: 0,
        stagger: 0.06,
        duration: 0.7,
        ease: "power3.out",
        delay: 0.35,
      });
    },
    { scope: root },
  );

  return (
    <header
      ref={root}
      className={`fixed inset-x-0 top-0 z-40 transition-[background,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-b border-line bg-bg/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[4.5rem]">
        <a href="#top" className="nav-item flex items-center gap-3" data-cursor>
          <Image
            src={profile.logo}
            alt="GenIA"
            width={40}
            height={40}
            className="h-9 w-9 object-contain md:h-10 md:w-10"
            priority
          />
          <span className="flex flex-col leading-tight">
            <span className="font-[family-name:var(--font-display)] text-base font-semibold tracking-tight text-ink md:text-lg">
              {profile.brand}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
              {profile.org}
            </span>
          </span>
        </a>

        <div className="nav-item hidden items-center gap-8 text-sm text-muted md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative transition-colors hover:text-ink after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="nav-item flex items-center gap-2">
          <Magnetic>
            <a
              href={profile.cvPath}
              download={profile.cvFilename}
              className="btn-primary hidden px-4 py-2 text-xs tracking-wide sm:inline-flex md:text-sm"
              data-cursor
            >
              Télécharger le CV
            </a>
          </Magnetic>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-line text-ink md:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute left-0 block h-px w-full bg-ink transition ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-px w-full bg-ink transition ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 block h-px w-full bg-ink transition ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-bg/95 px-5 py-6 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4 text-base">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              href={profile.cvPath}
              download={profile.cvFilename}
              className="btn-primary mt-2 w-fit px-4 py-2 text-sm"
            >
              Télécharger le CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
