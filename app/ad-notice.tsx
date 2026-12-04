"use client";
// Small "i" shown on every third-party advertisement used as an example.
// Hover, keyboard focus or a tap opens the independence notice. The note is
// rendered in a portal so it is never clipped by rounded or animated frames.
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const GAP = 8;
const EDGE = 12;

export function AdNotice({ className = "" }: { className?: string }) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);

  const cancelHide = () => window.clearTimeout(hideTimer.current);
  const show = useCallback(() => { cancelHide(); setOpen(true); }, []);
  const hide = useCallback(() => { cancelHide(); setOpen(false); setPinned(false); setPosition(null); }, []);
  const hideSoon = () => { if (pinned) return; cancelHide(); hideTimer.current = window.setTimeout(hide, 160); };

  // Place the note below the icon (or above it when there is no room), inside the viewport.
  useLayoutEffect(() => {
    if (!open || !button.current || !tip.current) return;
    const anchor = button.current.getBoundingClientRect();
    const note = tip.current.getBoundingClientRect();
    const left = Math.min(Math.max(anchor.right - note.width, EDGE), window.innerWidth - note.width - EDGE);
    const below = anchor.bottom + GAP;
    const top = below + note.height > window.innerHeight - EDGE ? Math.max(anchor.top - note.height - GAP, EDGE) : below;
    setPosition({ top, left });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { hide(); button.current?.focus(); } };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!button.current?.contains(target) && !tip.current?.contains(target)) hide();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("resize", hide);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("scroll", hide);
      window.removeEventListener("resize", hide);
    };
  }, [open, hide]);

  useEffect(() => () => cancelHide(), []);

  return <>
    <button
      ref={button}
      type="button"
      className={`ad-notice ${className}`.trim()}
      aria-label="About this example: independent creative analysis"
      aria-expanded={open}
      aria-describedby={open ? id : undefined}
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onFocus={show}
      onBlur={() => { if (!pinned) hide(); }}
      onClick={event => { event.preventDefault(); event.stopPropagation(); if (open && pinned) hide(); else { setPinned(true); show(); } }}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.25" /><path d="M10 9v5" /><circle className="ad-notice-dot" cx="10" cy="6.4" r=".6" /></svg>
    </button>
    {open && createPortal(
      <div
        ref={tip}
        id={id}
        role="tooltip"
        className="ad-notice-tip"
        style={position ? { top: position.top, left: position.left } : { top: -9999, left: -9999 }}
        onMouseEnter={cancelHide}
        onMouseLeave={hideSoon}
      >
        <strong>Independent creative analysis.</strong>
        <p>This example uses an existing advertisement solely to demonstrate NeuroVision’s independent creative-analysis capabilities. NeuroVision is not affiliated with, endorsed by, or sponsored by the respective brand.</p>
        <p>The heatmap represents a NeuroVision model-generated prediction. Audience responses are illustrative and do not represent actual consumer research conducted for the brand.</p>
        <p>All trademarks and third-party creative rights remain with their respective owners.</p>
      </div>,
      document.body,
    )}
  </>;
}
