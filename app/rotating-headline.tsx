"use client";
// Homepage headline: "Make your creative" + a rotating phrase on the signature gradient.
// Both lines share the H1's typography exactly (family, size, weight, tracking, leading);
// only the gradient marks the second line. The phrase changes every 3 seconds with no
// controls. One phrase at a time: the current one leaves completely before the next appears.
// While a phrase stands still the box simply wraps its words, so it always fits, at any
// window size. Only during a change does it get a width, given in em, to glide from the
// old phrase to the new one.
import { useEffect, useLayoutEffect, useRef, useState } from "react";

export const HEADLINE_LEAD = "Make your creative";
export const HEADLINE_PHRASES = [
  "impossible to ignore.",
  "easier to remember.",
  "clearer at a glance.",
  "ready before launch.",
] as const;

const INTERVAL_MS = 3000;
const OUT_MS = 300;   // the current phrase leaves completely…
const IN_MS = 650;    // …then the box resizes and the next phrase comes in (CSS delay included)

export function RotatingHeadline() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");
  const [widths, setWidths] = useState<number[] | null>(null);
  const measure = useRef<HTMLSpanElement>(null);

  // Measure every phrase in the H1's font; again whenever the font or its size changes.
  useLayoutEffect(() => {
    const items = Array.from(measure.current?.querySelectorAll<HTMLElement>("[data-phrase]") ?? []);
    if (!items.length) return;
    const read = () => {
      const em = parseFloat(getComputedStyle(items[0]).fontSize);
      setWidths(items.map(item => item.getBoundingClientRect().width / em));
    };
    read();
    const observer = new ResizeObserver(read);
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const tick = () => {
      if (document.hidden) return;
      setPhase("out");
      timers.push(window.setTimeout(() => {
        setIndex(current => (current + 1) % HEADLINE_PHRASES.length);
        setPhase("in");
        timers.push(window.setTimeout(() => setPhase("idle"), IN_MS));
      }, OUT_MS));
    };
    const interval = window.setInterval(tick, INTERVAL_MS);
    return () => { window.clearInterval(interval); timers.forEach(window.clearTimeout); };
  }, []);

  return <h1 className="rotating-headline">
    <span className="rh-line">{HEADLINE_LEAD}</span>{" "}
    <span className="rh-line rh-line-highlight">
      <span className="sr-only">{HEADLINE_PHRASES[0]}</span>
      <span className="rh-pill" aria-hidden="true" style={widths && phase !== "idle" ? { width: `${widths[index].toFixed(3)}em` } : undefined}>
        <span className={phase === "out" ? "rh-phrase is-leaving" : phase === "in" ? "rh-phrase is-entering" : "rh-phrase"} key={index}>{HEADLINE_PHRASES[index]}</span>
      </span>
      {/* Invisible copies in the same font, used only to measure each phrase's width. */}
      <span className="rh-measure" ref={measure} aria-hidden="true">
        {HEADLINE_PHRASES.map(phrase => <span className="rh-pill" data-phrase key={phrase}><span className="rh-phrase">{phrase}</span></span>)}
      </span>
    </span>
  </h1>;
}
