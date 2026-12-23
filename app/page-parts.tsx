// The few parts every inner page is made of: the gradient page top, a picture
// beside a short text, and the closing invitation. One heading each, no labels.
import type { ReactNode } from "react";
import { REGISTER_URL } from "./site-links";
import { FREE_TOKENS } from "./token-pricing-data";

export function PageTop({ title, lead }: { title: ReactNode; lead: ReactNode }) {
  return <section className="page-top"><div className="container"><h1>{title}</h1><p>{lead}</p></div></section>;
}

/** Rows alternate sides on wide screens; on a phone the picture always comes first. */
export function Row({ id, title, level: Heading = "h2", picture, children }: { id?: string; title: string; level?: "h2" | "h3"; picture: ReactNode; children: ReactNode }) {
  return <article className="row" id={id}>
    <div className="row-picture">{picture}</div>
    <div className="row-copy"><Heading>{title}</Heading>{children}</div>
  </article>;
}

export function ClosingCTA({ title = "Try it with your own design.", copy = `Upload one image and see what people notice first. Your first ${FREE_TOKENS} tokens are free.` }: { title?: string; copy?: string }) {
  return <section className="closing"><div className="container">
    <h2>{title}</h2>
    <p>{copy}</p>
    <div className="actions center"><a className="btn primary" href={REGISTER_URL}>Try NeuroVision free <span aria-hidden="true">→</span></a><a className="btn ghost" href="mailto:info@neurovision-ai.com?subject=NeuroVision%20demo">Book a demo</a></div>
  </div></section>;
}
