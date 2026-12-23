import Link from "next/link";
import { Footer, Header } from "./site-shell";
import { RotatingHeadline } from "./rotating-headline";
import { KeyIcon, ShieldIcon } from "./brand-icons";
import { WorkflowStory } from "./workflow-story";
import { PricingComparison } from "./pricing-comparison";
import { ANALYSIS_TOKENS, FREE_TOKENS, MIN_TOPUP_TOKENS, OWN_KEYS_DISCOUNT, OWN_KEYS_TOKEN_PRICE_CENTS, REVISION_TOKENS, STUDIO_GENERATE_TOKENS, STUDIO_OPTIMISE_TOKENS, SURVEY_QUESTIONS, TOKEN_PRICE_CENTS, euros, surveyTokens, tokenRate } from "./token-pricing-data";

const price = (tokens: number) => euros(tokens * TOKEN_PRICE_CENTS);

const faqs = [
  ["What can I analyse?", "Upload an ad, social creative, landing page, website screenshot, packaging concept, product image or marketplace listing."],
  ["Do I need eye-tracking equipment?", "No. NeuroVision uses predictive models built on neuroscience research and trained on behavioural, cognitive and eye-tracking data, so teams can evaluate early creative in the browser."],
  ["How do tokens work?", `New accounts start with ${FREE_TOKENS} free tokens. After that, top up one token balance and spend it as you use NeuroVision. Each token costs ${euros(TOKEN_PRICE_CENTS)}, excluding VAT. An image analysis uses ${ANALYSIS_TOKENS} tokens (${price(ANALYSIS_TOKENS)}); a survey of 25 AI audience profiles, with up to ${SURVEY_QUESTIONS} questions each, uses ${surveyTokens(25)} tokens (${price(surveyTokens(25))}). In Generative Studio, optimising a design uses ${STUDIO_OPTIMISE_TOKENS} tokens (${price(STUDIO_OPTIMISE_TOKENS)}) and generating a new one uses ${STUDIO_GENERATE_TOKENS} (${price(STUDIO_GENERATE_TOKENS)}); both include a re-analysis, and each extra revision uses ${REVISION_TOKENS} (${price(REVISION_TOKENS)}). Your balance reduces with each action. Resizing is quoted separately.`],
  ["Is there a subscription or a minimum term?", `No. You top up a token balance when you choose, from ${MIN_TOPUP_TOKENS} tokens (${price(MIN_TOPUP_TOKENS)}), and spend it as you work. There is no monthly plan and no licence.`],
  ["Can I use my own API keys?", `Yes. Connect your own AI provider keys for reports to keep that data in your own accounts instead of sending it elsewhere. Every price then drops by ${Math.round(OWN_KEYS_DISCOUNT * 100)}%, to ${tokenRate(OWN_KEYS_TOKEN_PRICE_CENTS)} per token. NeuroVision itself runs on European servers.`],
  ["How is NeuroVision different from other attention-testing tools?", "We are independent and open about our method. Our attention model builds on state-of-the-art published models, refined with our specific research data. It is deployed in Europe and validated in university studies, with full results published in early 2027. Beyond where people look, NeuroVision shows how they read a creative and helps you decide what to change. And you pay per action, not per month."],
  ["Can Generative Studio make production-ready designs?", "Not yet, but that’s where we’re heading. Generative Studio already suggests revisions and re-checks them against the original, so you can see what is likely to work better. Image generation is getting better every month, but today’s technology can’t yet guarantee production-ready artwork, so your designers should finish the final version. We’re working to push it further, and as soon as it can deliver production-ready designs, we’ll let you know."],
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="hero hero-solo" id="top">
          <div className="container hero-grid">
            <div className="hero-copy">
              <RotatingHeadline />
              <p className="hero-lead">NeuroVision brings neuroscience and AI together to predict what people notice and how they read your creative. See where they look, hear what they understand, and decide with confidence before you commit to a design.</p>
              <div className="actions">
                <a className="btn primary" href="https://app.neurovision-ai.com/register">Try NeuroVision free <span aria-hidden="true">→</span></a>
                <Link className="text-link" href="/how-it-works">Take a closer look <span aria-hidden="true">→</span></Link>
              </div>
              <p className="hero-proof">{FREE_TOKENS} free tokens to get started (no credit card required) · Powered by proprietary neuroscience research · Hosted in Europe · Pay as you go</p>
            </div>
          </div>

        </section>

        <WorkflowStory />

        <section className="section home-proof" id="why">
          <div className="container home-proof-panel">
            <div className="home-proof-lead"><h2>Evidence you can check.<br />Paid for only when you use it.</h2><p>We help marketers and designers make confident creative decisions on every piece of work, not only the big launches.</p></div>
            <div className="home-proof-eu"><h3>Deployed in the EU. Your data, your choice.</h3><p>NeuroVision runs on European servers. Bring your own API keys for reports to keep everything in-house instead of sending data elsewhere.</p><ul><li><ShieldIcon size={18} />European servers</li><li><KeyIcon size={18} />Your own API keys</li></ul></div>
          </div>
        </section>

        <section className="section pricing" id="pricing">
          <div className="container">
            <div className="pricing-head"><h2>Top up once. Spend as you work.</h2><p>One token balance for every tool. New accounts start with {FREE_TOKENS} free tokens, worth {euros(FREE_TOKENS * TOKEN_PRICE_CENTS)} of testing. After that, every token costs {euros(TOKEN_PRICE_CENTS)}, excluding VAT. No plans or monthly subscriptions.</p></div><PricingComparison details={false} />
          </div>
        </section>

        <section className="section agency-pricing agency-teaser" id="agency">
          <div className="container"><h2>Prefer us to do the work?</h2><p>Our specialists can analyse your campaign, improve the design and test it again. One-off projects start at €690, excluding VAT.</p><Link className="btn primary" href="/pricing#agency">Explore expert services <span aria-hidden="true">→</span></Link></div>
        </section>

        <section className="section faq">
          <div className="container faq-grid">
            <div><h2>Common questions.</h2><p>Still deciding how NeuroVision fits? <a href="mailto:info@neurovision-ai.com">Talk to our team.</a></p></div>
            <div>{faqs.map(([q,a], index) => <details key={q} open={index===0}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div>
          </div>
        </section>

        <section className="final-cta"><div className="container"><h2>Try it with your own creative.</h2><p>Upload a visual, see what people notice and understand, and decide what to change next.</p><div className="actions center"><a className="btn white" href="https://app.neurovision-ai.com/register">Try NeuroVision free →</a><a className="btn ghost" href="mailto:info@neurovision-ai.com?subject=NeuroVision%20demo">Book a demo</a></div><small>Start with {FREE_TOKENS} free tokens. One token system for every tool. No subscription.</small></div></section>
      </main>
      <Footer />
    </>
  );
}
