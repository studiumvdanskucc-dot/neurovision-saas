"use client";
// Homepage headline: "Make your creative" + a rotating phrase on the signature gradient.
// Both lines share the H1's typography exactly (family, size, weight, tracking, leading);
// only the gradient marks the second line. The phrase changes every 3 seconds with no
// controls. The gradient box animates its width to the next phrase, measured in the
// H1's own font, so the font size never changes and nothing around it moves.
import { useEffect, useLayoutEffect, useRef, useState } from "react";

export const HEADLINE_LEAD = "Make your creative";
export const HEADLINE_PHRASES = [
  "impossible to ignore.",
  "easier to remember.",
  "clearer at a glance.",
  "ready before launch.",
] as const;

const INTERVAL_MS = 3000;
const SWAP_MS = 520;

export function RotatingHeadline() {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [widths, setWidths] = useState<number[] | null>(null);
  const measure = useRef<HTMLSpanElement>(null);

  // Measure every phrase in the H1's font; again on resize and once web fonts are ready.
  useLayoutEffect(() => {
    const read = () => {
      const items = measure.current?.querySelectorAll<HTMLElement>("[data-phrase]");
      if (items) setWidths(Array.from(items, item => item.getBoundingClientRect().width));
    };
    read();
    const observer = new ResizeObserver(read);
    if (measure.current) observer.observe(measure.current);
    document.fonts?.ready.then(read).catch(() => {});
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swap: number | undefined;
    const tick = () => {
      if (document.hidden) return;
      setIndex(current => {
        setLeaving(current);
        window.clearTimeout(swap);
        swap = window.setTimeout(() => setLeaving(null), SWAP_MS);
        return (current + 1) % HEADLINE_PHRASES.length;
      });
    };
    const timer = window.setInterval(tick, INTERVAL_MS);
    return () => { window.clearInterval(timer); window.clearTimeout(swap); };
  }, []);

  return <h1 className="rotating-headline">
    <span className="rh-line">{HEADLINE_LEAD}</span>{" "}
    <span className="rh-line rh-line-highlight">
      <span className="sr-only">{HEADLINE_PHRASES[0]}</span>
      <span className="rh-pill" aria-hidden="true" style={widths ? { width: widths[index] } : undefined}>
        {leaving !== null && <span className="rh-phrase is-leaving" key={`out-${leaving}`}>{HEADLINE_PHRASES[leaving]}</span>}
        <span className={leaving !== null ? "rh-phrase is-entering" : "rh-phrase"} key={`in-${index}`}>{HEADLINE_PHRASES[index]}</span>
      </span>
      {/* Invisible copies in the same font, used only to measure each phrase's width. */}
      <span className="rh-measure" ref={measure} aria-hidden="true">
        {HEADLINE_PHRASES.map(phrase => <span className="rh-pill" data-phrase key={phrase}><span className="rh-phrase">{phrase}</span></span>)}
      </span>
    </span>
  </h1>;
}
