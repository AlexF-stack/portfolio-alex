"use client";

import Image from "next/image";
import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";
import { Magnetic } from "@/components/motion/Magnetic";

const whatsapp = `https://wa.me/2290159037159?text=${encodeURIComponent(
  "Bonjour Alex, je souhaite échanger sur un projet.",
)}`;

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="contact-hex-frame relative overflow-hidden">
            <div className="clip-notch glass-panel relative px-6 py-10 md:px-12 md:py-14">
              <div className="mb-6 flex items-center gap-3">
                <Image
                  src={profile.logo}
                  alt="GenIA"
                  width={48}
                  height={48}
                  className="h-12 w-12 object-contain drop-shadow-[0_0_18px_rgba(59,167,255,0.5)]"
                />
                <p className="label">Contact · GenIA</p>
              </div>

              <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-6xl">
                Un projet à lancer ?{" "}
                <span className="text-accent">Écrivons-nous.</span>
              </h2>
              <p className="mt-4 max-w-lg text-muted">
                Disponible pour missions freelance, sites corporate et produits
                Next.js — de la conception au déploiement. Réponse sous 24–48h.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic>
                  <a
                    href={profile.emailHref}
                    className="btn-primary px-6 py-3 text-sm"
                    data-cursor
                  >
                    {profile.email}
                  </a>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost px-6 py-3 text-sm"
                    data-cursor
                  >
                    WhatsApp
                  </a>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <a
                    href={profile.phoneHref}
                    className="btn-ghost px-6 py-3 text-sm"
                    data-cursor
                  >
                    {profile.phone}
                  </a>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost px-6 py-3 text-sm"
                    data-cursor
                  >
                    GitHub · {profile.githubLabel}
                  </a>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <a
                    href={profile.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost px-6 py-3 text-sm"
                    data-cursor
                  >
                    Facebook · {profile.facebookLabel}
                  </a>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <a
                    href={profile.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost px-6 py-3 text-sm"
                    data-cursor
                  >
                    Instagram · @{profile.instagramLabel}
                  </a>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <a
                    href={profile.cvPath}
                    download={profile.cvFilename}
                    className="btn-ghost border-accent/50 px-6 py-3 text-sm font-medium text-accent"
                    data-cursor
                  >
                    Télécharger le CV (PDF)
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </Reveal>

        <footer className="mt-10 flex flex-col gap-3 border-t border-line pt-8 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Image
              src={profile.logo}
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 object-contain opacity-90"
              aria-hidden
            />
            <p>
              © {new Date().getFullYear()} {profile.name} · {profile.org} ·{" "}
              {profile.location}
            </p>
          </div>
          <p>Next.js · GSAP · Vercel</p>
        </footer>
      </div>
    </section>
  );
}
