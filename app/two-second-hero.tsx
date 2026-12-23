"use client";
// The top of the home page. The headline sits beside a picture you can test
// yourself: two seconds with an ad, mark where you looked first, compare that
// with the heatmap. Everything runs inside the page. The heatmap is a real
// NeuroVision prediction.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AdNotice } from "./ad-notice";
import { adidasAttentionLarge, adidasLarge } from "./creative-examples";
import { RotatingHeadline } from "./rotating-headline";
import { REGISTER_URL } from "./site-links";
import { sitePath } from "./site-path";
import { FREE_TOKENS } from "./token-pricing-data";

const LOOK_MS = 2000;
// Where the heatmap is warmest (share of the picture's width and height).
const HOT = { x: 0.51, y: 0.35, rx: 0.13, ry: 0.14 };

// ready → steady (the page brings the picture into view) → looking → mark → result
type Phase = "ready" | "steady" | "looking" | "mark" | "result";
type Point = { x: number; y: number };

function Clock() {
  return <span className="look-clock" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" /><circle className="look-clock-run" cx="32" cy="32" r="29" pathLength={100} /></svg><b>2s</b></span>;
}

export function TwoSecondHero() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [mark, setMark] = useState<Point | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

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
    window.clearTimeout(timer.current);
    setMark(null);
    setPhase("steady");
    timer.current = window.setTimeout(() => {
      setPhase("looking");
      timer.current = window.setTimeout(() => setPhase("mark"), LOOK_MS);
    }, showFrame() ? 850 : 350);
  };
  const reveal = () => { window.clearTimeout(timer.current); showFrame(); setPhase("result"); };

  const matched = mark !== null && ((mark.x - HOT.x) / HOT.rx) ** 2 + ((mark.y - HOT.y) / HOT.ry) ** 2 <= 1;
  const [title, text] = {
    ready: ["Try it on yourself.", "You get two seconds with an ad. Then show us where you looked first."],
    steady: ["Just look.", "Don’t think about it."],
    looking: ["Just look.", "Don’t think about it."],
    mark: ["Where did you look first?", "Tap that spot on the ad."],
    result: mark === null
      ? ["This is the prediction.", "The warmer the colour, the more likely people are to look there."]
      : matched
        ? ["You looked where the model predicted.", "The runner’s face and upper body pull most first looks."]
        : ["You went your own way.", "The model expects most first looks on the runner. A heatmap describes the crowd, never one person."],
  }[phase];

  return <section className={`hero look-hero is-${phase}`} id="top">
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

      <div className="look-frame" ref={frame}>
        <img className="look-ad" src={sitePath(adidasLarge.src)} alt={phase === "ready" ? "" : adidasLarge.alt} width={adidasLarge.width} height={adidasLarge.height} fetchPriority="high" />
        <img className="look-heat" src={sitePath(adidasAttentionLarge.src)} alt={phase === "result" ? adidasAttentionLarge.alt : ""} aria-hidden={phase !== "result"} width={adidasAttentionLarge.width} height={adidasAttentionLarge.height} />
        {phase === "ready" && <button type="button" className="look-play" onClick={start}><Clock /><span>Start the two seconds</span></button>}
        {phase === "mark" && <button type="button" className="look-target" aria-label="Mark where you looked first" onClick={event => {
          const box = event.currentTarget.getBoundingClientRect();
          // A keyboard press has no position, so it shows the prediction without a mark.
          if (event.detail > 0) setMark({ x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height });
          reveal();
        }}><span>Tap where you looked first</span></button>}
        {phase === "result" && mark && <span className="look-mark" style={{ left: `${mark.x * 100}%`, top: `${mark.y * 100}%` }}><i>You</i></span>}
        {phase === "result" && <AdNotice />}
      </div>

      <div className="look-room" id="attention">
        <h2>The first two seconds are predictable.</h2>
        <p className="look-why">Before anyone reads a word, their eyes have already chosen where to go. Our attention model predicts where.</p>
        <div className="look-say">
          {(phase === "steady" || phase === "looking") && <Clock />}
          <p aria-live="polite"><b>{title}</b> {text}</p>
        </div>
        <div className="look-actions">
          {phase === "ready" && <button type="button" className="btn look-start" onClick={start}>Start the two seconds</button>}
          {(phase === "ready" || phase === "mark") && <button type="button" className="look-skip" onClick={reveal}>Show the prediction</button>}
          {phase === "result" && <button type="button" className="btn look-start" onClick={start}>Try again</button>}
          {phase === "result" && <Link className="look-skip" href="/science">Read the science</Link>}
        </div>
      </div>
    </div>
  </section>;
}
