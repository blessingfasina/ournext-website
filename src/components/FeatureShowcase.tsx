"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ObjectTile, type TileKind } from "@/components/ObjectTile";

type Feature = {
  kind: TileKind;
  label: string;
  title: string;
  body: string;
  src: string;
  height: number;
  alt: string;
};

const features: Feature[] = [
  {
    kind: "plan",
    label: "Today",
    title: "See the day at a glance",
    body: "Every appointment and task for Mum or Dad, and what still needs someone.",
    src: "/screens/today.png",
    height: 1598,
    alt: "Today screen with two requests that need someone, each with ‘I can do this’ and ‘Ask someone’ buttons",
  },
  {
    kind: "ask",
    label: "Requests",
    title: "Always know who said yes",
    body: "Ask one person for a lift or a form. Each request says where it stands: needs someone, waiting, or on it.",
    src: "/screens/asked.png",
    height: 1598,
    alt: "A request for a lift to a hearing aid review, showing ‘Asked, waiting’",
  },
  {
    kind: "update",
    label: "Updates",
    title: "Share the news once",
    body: "A short note after each visit reaches the whole family, and your parent too if you choose.",
    src: "/screens/updates.png",
    height: 1162,
    alt: "Family updates shared after recent visits",
  },
  {
    kind: "people",
    label: "People",
    title: "Let a neighbour help without sharing everything",
    body: "Helpers see the time, the place and who to call. Family notes and files stay with the family.",
    src: "/screens/people.png",
    height: 1280,
    alt: "People list showing family members and a helper who sees one appointment",
  },
  {
    kind: "recipient",
    label: "Their own screen",
    title: "A quieter view for your parent",
    body: "Large type showing what’s happening today and who is coming. Optional, if they’d like it.",
    src: "/screens/recipient.png",
    height: 1458,
    alt: "A large-type screen for the person being cared for, showing today’s district nurse visit and who will be there",
  },
];

/**
 * One phone, five features. Moves on by itself while it is on screen,
 * stops for hover, keyboard focus and the pause button, and never moves
 * on its own when the visitor prefers reduced motion.
 */
export function FeatureShowcase() {
  const [{ active, previous }, setShown] = useState({
    active: 0,
    previous: features.length - 1,
  });
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const [autoplay, setAutoplay] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAutoplay(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const running = autoplay && inView && !paused && !held;
  const show = (i: number) =>
    setShown((s) => (s.active === i ? s : { active: i, previous: s.active }));
  const next = () => show((active + 1) % features.length);

  return (
    <div
      ref={rootRef}
      className="sc"
      data-tone={features[active].kind}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false);
      }}
    >
      <div className="sc__list">
        <ul>
          {features.map((feature, i) => {
            const open = i === active;
            return (
              <li key={feature.kind} className={open ? "is-open" : undefined}>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`sc-panel-${feature.kind}`}
                  onClick={() => show(i)}
                >
                  <ObjectTile kind={feature.kind} className="tile--sm" />
                  <span className="sc__text">
                    <span className="sc__label">{feature.label}</span>
                    <span className="sc__title">{feature.title}</span>
                  </span>
                </button>
                <div
                  id={`sc-panel-${feature.kind}`}
                  className="sc__body"
                  hidden={!open}
                >
                  <p>{feature.body}</p>
                  {autoplay && open ? (
                    <span className="sc__bar" aria-hidden>
                      <span
                        key={active}
                        style={{
                          animationPlayState: running ? "running" : "paused",
                        }}
                        onAnimationEnd={next}
                      />
                    </span>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="sc__foot">
          <span className="mono">
            {active + 1} of {features.length}
          </span>
          {autoplay ? (
            <button
              type="button"
              className="sc__pause"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play the feature tour" : "Pause the feature tour"}
            >
              {paused ? (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <rect x="6" y="4.5" width="4" height="15" rx="1" />
                  <rect x="14" y="4.5" width="4" height="15" rx="1" />
                </svg>
              )}
              {paused ? "Play" : "Pause"}
            </button>
          ) : null}
        </div>
      </div>

      <div className="sc__stage">
        <div className="sc__phone">
          {features.map((feature, i) => (
            <div
              key={feature.kind}
              className={`sc__slide${
                i === active ? " is-active" : i === previous ? " is-prev" : ""
              }`}
              aria-hidden={i !== active}
            >
              <Image
                src={feature.src}
                alt={i === active ? feature.alt : ""}
                width={780}
                height={feature.height}
                sizes="282px"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
