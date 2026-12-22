import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../site-shell";
import { sitePath } from "../site-path";
import { creativeExamples } from "../creative-examples";
import { WorkflowStory } from "./workflow-story";
import { FREE_TOKENS } from "../token-pricing-data";

export const metadata: Metadata = {
  title: "How It Works",
  description: "Predict the first two seconds of attention, ask AI-simulated audiences what they think, get a suggested redesign and compare versions, all in one workflow.",
};

export default function HowItWorks() {
  return (
    <><Header /><main id="main-content">
      <section className="page-hero how-hero"><div className="container page-hero-grid"><div><p className="kicker">How it works</p><h1>From a first look to a better version.</h1></div><p className="lead">See where people are likely to look, hear what a simulated audience makes of it, and turn both into a stronger design. All in one workflow, before you launch.</p></div></section>
      <section className="inner-section why-started"><div className="container story-layout"><div className="story-intro"><h2>More creative was being produced.<br />Too little was truly understood.</h2></div><div className="story-body"><p>Creating more options became easier. Choosing between them did not. Teams still needed to know what people would notice, what the message meant to them, and which version to develop.</p><p>We built NeuroVision to bring those questions into one place, while there is still time to change the design. NeuroVision helps teams test ideas; people bring the judgement and creative direction.</p><p>Our mission is to help marketers and designers make confident creative decisions on every piece of work, not only the big launches. That takes evidence that is independent, transparent and validated, at a price that lets you test as often as you need: one token balance and no subscription.</p></div></div></section>
      <WorkflowStory />
      <section className="section case-study-teaser"><div className="container compare-grid"><div><h2>See the creative examples.</h2><p>Explore the supplied Adidas, Fanta, Adobe and McDonald’s examples. See the original and recreated designs, with a clear explanation of what to test next.</p><Link className="btn secondary" href="/case-studies">Explore the creative examples →</Link></div><div className="case-triptych supplied-triptych">{[creativeExamples[0],creativeExamples[1],creativeExamples[2]].map(item=><img key={item.id} src={sitePath(item.recreated.src)} alt={item.recreated.alt} loading="lazy" />)}</div></div></section>
      <section className="final-cta"><div className="container"><h2>Start with one visual.</h2><p>Use the complete workflow or begin with the layer your project needs today.</p><div className="actions center"><a className="btn white" href="https://app.neurovision-ai.com/register">Start your first analysis →</a><Link className="btn ghost" href="/case-studies#use-cases">Explore use cases</Link></div><small>Start with {FREE_TOKENS} free tokens. One token system for every tool. No subscription.</small></div></section>
    </main><Footer /></>
  );
}
