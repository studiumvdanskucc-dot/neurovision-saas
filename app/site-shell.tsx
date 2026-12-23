"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { sitePath } from "./site-path";
import { LOGIN_URL, REGISTER_URL } from "./site-links";

const navigation = [
  ["/how-it-works", "How it works"],
  ["/case-studies", "Examples"],
  ["/science", "Science"],
  ["/pricing", "Pricing"],
  ["/about", "About"],
] as const;

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);
  const links = navigation.map(([href, label]) => (
    <Link href={href} key={href} aria-current={pathname?.replace(/\/$/, "").endsWith(href) ? "page" : undefined}>{label}</Link>
  ));
  return (
    <header className="header">
      <div className="container nav">
        <Link className="brand" href="/" aria-label="NeuroVision home">
          <img src={sitePath("/logo.webp")} alt="" width="38" height="38" />
          <span><strong>NeuroVision</strong></span>
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">{links}</nav>
        <div className="nav-actions">
          <a className="btn secondary compact sign-in" href={LOGIN_URL}>Sign in</a>
          <a className="btn primary compact" href={REGISTER_URL}>Start free <span aria-hidden="true">→</span></a>
        </div>
        <details className="mobile-nav" ref={menu}>
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation" onClick={(event) => {
            if ((event.target as HTMLElement).closest("a") && menu.current) menu.current.open = false;
          }}>
            {links}
            <a className="btn secondary" href={LOGIN_URL}>Sign in</a>
            <a className="btn primary" href={REGISTER_URL}>Start free</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand" href="/" aria-label="NeuroVision home"><img src={sitePath("/logo.webp")} alt="" width="38" height="38" /><span><strong>NeuroVision</strong></span></Link>
          <p>Attention science and AI tools for testing creative before launch.</p>
        </div>
        <nav aria-label="Pages"><Link href="/how-it-works">How it works</Link><Link href="/case-studies">Examples</Link><Link href="/science">Science</Link><Link href="/pricing">Pricing</Link></nav>
        <nav aria-label="Company"><Link href="/about">About us</Link><Link href="/about#why-neurovision-is-different">Why NeuroVision is different</Link><Link href="/pricing#agency">Expert services</Link><a href="mailto:info@neurovision-ai.com?subject=NeuroVision%20demo">Request a demo</a></nav>
        <nav aria-label="Contact and legal"><a href="mailto:info@neurovision-ai.com">info@neurovision-ai.com</a><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav>
        <p className="footer-end">© {new Date().getFullYear()} NeuroVision Technologies</p>
      </div>
    </footer>
  );
}
