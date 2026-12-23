"use client";
// The top of the home page: the headline, and beside it an ad you can look at
// for two seconds before its heatmap appears. Press, look, compare. It all
// runs inside the picture. The heatmap is a real NeuroVision prediction.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AdNotice } from "./ad-notice";
import { adidasAttentionLarge, adidasLarge } from "./creative-examples";
import { RotatingHeadline } from "./rotating-headline";
import { REGISTER_URL } from "./site-links";
import { sitePath } from "./site-path";
import { FREE_TOKENS } from "./token-pricing-data";

const LOOK_MS = 2000;

// ready → steady (the picture comes into view, the clock moves to its corner) → looking → result
type Phase = "ready" | "steady" | "looking" | "result";

export function TwoSecondHero() {
  const [phase, setPhase] = useState<Phase>("ready");
  const frame = useRef<HTMLDivElement>(null);
  const again = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  // The button inside the picture is gone now, so the keyboard moves on to "Look again".
  useEffect(() => { if (phase === "result") again.current?.focus({ preventScroll: true }); }, [phase]);

  // Two seconds only count if the whole ad is on screen, clear of the floating menu.
  const showFrame = () => {
    if (!frame.current) return false;
    const box = frame.current.getBoundingClientRect();
    const top = 92, room = window.innerHeight - top - 12;
    if (box.top >= top - 6 && box.bottom <= window.innerHeight - 6) return false;
    const target = top + Math.max(0, (room - box.height) / 2);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: window.scrollY + box.top - target, behavior: calm ? "instant" : "smooth" });
    return true;
  };
  const start = () => {
    if (phase === "steady" || phase === "looking") return;
    window.clearTimeout(timer.current);
    setPhase("steady");
    timer.current = window.setTimeout(() => {
      setPhase("looking");
      timer.current = window.setTimeout(() => setPhase("result"), LOOK_MS);
    }, showFrame() ? 850 : 600);
  };

  return <section className={`look-hero is-${phase}`} id="top">
    <div className="container look-grid">
      <RotatingHeadline />

      <div className="look-intro">
        <p className="hero-lead">See what people notice, ask what they understood, and fix the design before you pay to run it.</p>
        <div className="actions">
          <a className="btn primary" href={REGISTER_URL}>Try NeuroVision free <span aria-hidden="true">→</span></a>
          <Link className="text-link" href="/how-it-works">Take a closer look <span aria-hidden="true">→</span></Link>
        </div>
        <p className="hero-proof"><span>{FREE_TOKENS} free tokens to get started (no credit card required) ·</span>{" "}<span>Powered by proprietary neuroscience research ·</span>{" "}<span>Hosted in Europe ·</span>{" "}<span>Pay as you go</span></p>
      </div>

      <div className="look-stage" id="attention">
        <div className="look-frame" ref={frame}>
          <img className="look-ad" src={sitePath(adidasLarge.src)} alt={phase === "ready" ? "" : adidasLarge.alt} width={adidasLarge.width} height={adidasLarge.height} fetchPriority="high" />
          <img className="look-heat" src={sitePath(adidasAttentionLarge.src)} alt={phase === "result" ? adidasAttentionLarge.alt : ""} aria-hidden={phase !== "result"} width={adidasAttentionLarge.width} height={adidasAttentionLarge.height} />
          {phase !== "result" && <button type="button" className="look-play" onClick={start} aria-disabled={phase !== "ready"}>
            <span className="look-clock" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" /><circle className="look-clock-run" cx="32" cy="32" r="29" pathLength={100} /></svg><b>2s</b></span>
            <span className="look-label">Look for two seconds</span>
          </button>}
          {phase === "result" && <AdNotice />}
        </div>
        <p className="look-caption" aria-live="polite">{phase === "result"
          ? <>The warmer the colour, the more likely people are to look there first. <button type="button" ref={again} onClick={start}>Look again</button></>
          : "Then see where people are likely to look first."}</p>
      </div>

      <div className="look-room">
        <h2>The first two&nbsp;seconds are&nbsp;predictable.</h2>
        <p>Before anyone reads a word, their eyes have already chosen where to go. Our attention model predicts where.</p>
        <Link className="text-link" href="/science">Read the science <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  </section>;
}
