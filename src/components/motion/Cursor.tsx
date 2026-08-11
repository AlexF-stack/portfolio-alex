"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";

registerGsap();

export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce || !dot.current || !ring.current || !root.current) return;

    root.current.style.display = "block";
    document.documentElement.classList.add("has-custom-cursor");

    const xDot = gsap.quickTo(dot.current, "x", { duration: 0.15, ease: "power3" });
    const yDot = gsap.quickTo(dot.current, "y", { duration: 0.15, ease: "power3" });
    const xRing = gsap.quickTo(ring.current, "x", { duration: 0.4, ease: "power3" });
    const yRing = gsap.quickTo(ring.current, "y", { duration: 0.4, ease: "power3" });

    const move = (e: MouseEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };

    const down = () => {
      gsap.to(ring.current, { scale: 0.7, duration: 0.2 });
      gsap.to(dot.current, { scale: 1.6, duration: 0.2 });
    };
    const up = () => {
      gsap.to(ring.current, { scale: 1, duration: 0.25 });
      gsap.to(dot.current, { scale: 1, duration: 0.25 });
    };

    const enterInteractive = () =>
      gsap.to(ring.current, { scale: 1.8, opacity: 0.35, duration: 0.25 });
    const leaveInteractive = () =>
      gsap.to(ring.current, { scale: 1, opacity: 1, duration: 0.25 });

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);

    const nodes = document.querySelectorAll("a, button, [data-cursor]");
    nodes.forEach((n) => {
      n.addEventListener("mouseenter", enterInteractive);
      n.addEventListener("mouseleave", leaveInteractive);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      nodes.forEach((n) => {
        n.removeEventListener("mouseenter", enterInteractive);
        n.removeEventListener("mouseleave", leaveInteractive);
      });
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div ref={root} className="contents" style={{ display: "none" }} aria-hidden>
      <div
        ref={ring}
        className="pointer-events-none fixed top-0 left-0 z-[100] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/70 will-change-transform"
      />
      <div
        ref={dot}
        className="pointer-events-none fixed top-0 left-0 z-[100] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent will-change-transform"
      />
    </div>
  );
}
