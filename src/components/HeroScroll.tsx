"use client";

import { useEffect } from "react";

/**
 * Lifts the hero phone into place as the visitor scrolls. Writes a 0–1
 * progress value to --hero-p on the hero stage; the CSS decides what it
 * does. Without JavaScript, or with reduced motion, the phone just sits
 * in its final position.
 */
export function HeroScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = document.querySelector<HTMLElement>(".lp-hero .lp-stage");
    if (!stage) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const top = stage.getBoundingClientRect().top + window.scrollY;
      // Start once the stage is on screen; finish half a screen later.
      const start = Math.max(0, top - window.innerHeight);
      const distance = window.innerHeight * 0.5;
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / distance));
      stage.style.setProperty("--hero-p", progress.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
      stage.style.removeProperty("--hero-p");
    };
  }, []);

  return null;
}
