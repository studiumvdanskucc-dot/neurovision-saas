import Link from "next/link";
import { Footer, Header } from "./site-shell";
import { TwoSecondHero } from "./two-second-hero";
import { AskPeople } from "./ask-people";
import { ImproveAndCompare } from "./improve-compare";
import { ClosingCTA } from "./page-parts";
import { PricingComparison } from "./pricing-comparison";
import { ANALYSIS_TOKENS, FREE_TOKENS, MIN_TOPUP_TOKENS, OWN_KEYS_DISCOUNT, OWN_KEYS_TOKEN_PRICE_CENTS, STUDIO_GENERATE_TOKENS, STUDIO_OPTIMISE_TOKENS, TOKEN_PRICE_CENTS, euros, surveyTokens, tokenRate } from "./token-pricing-data";

const price = (tokens: number) => euros(tokens * TOKEN_PRICE_CENTS);

const faqs = [
  ["What can I analyse?", "Upload an ad, social creative, landing page, website screenshot, packaging concept, product image or marketplace listing."],
  ["Do I need eye-tracking equipment?", "No. NeuroVision uses predictive models built on neuroscience research and trained on behavioural, cognitive and eye-tracking data. It all runs in your browser."],
  ["How do tokens work?", `You top up one balance and spend it as you work. One token costs ${euros(TOKEN_PRICE_CENTS)}, excluding VAT, and new accounts start with ${FREE_TOKENS} for free. An image analysis uses ${ANALYSIS_TOKENS} tokens (${price(ANALYSIS_TOKENS)}). A survey of 25 people uses ${surveyTokens(25)} (${price(surveyTokens(25))}), a suggested redesign ${STUDIO_OPTIMISE_TOKENS} (${price(STUDIO_OPTIMISE_TOKENS)}) and a completely new design ${STUDIO_GENERATE_TOKENS} (${price(STUDIO_GENERATE_TOKENS)}).`],
  ["Is there a subscription or a minimum term?", `No. You top up when you choose, from ${MIN_TOPUP_TOKENS} tokens (${price(MIN_TOPUP_TOKENS)}). There is no monthly plan and no licence.`],
  ["Can I use my own API keys?", `Yes. Connect your own AI provider keys, and reports run through your own accounts. Every price then drops by ${Math.round(OWN_KEYS_DISCOUNT * 100)}%, to ${tokenRate(OWN_KEYS_TOKEN_PRICE_CENTS)} per token. NeuroVision itself runs on European servers.`],
  ["How is NeuroVision different from other attention-testing tools?", "We are independent and open about our method. Our attention model builds on published research, refined with our own research data, and validation studies with university researchers are under way. Beyond where people look, NeuroVision shows how they read a design and helps you decide what to change. And you pay per action, not per month."],
  ["Can Generative Studio make production-ready designs?", "Not yet, but that’s where we’re heading. It already suggests revisions and checks them against the original, so you can see what is likely to work better. Today’s image generation can’t guarantee production-ready artwork, so your designers should finish the final version. As soon as that changes, we’ll let you know."],
];

export default function Home() {
  return <>
    <Header />
    <main id="main-content">
      <TwoSecondHero />
      <AskPeople />
      <ImproveAndCompare />

      <section className="section after" id="pricing"><div className="container">
        <h2>Pay for the tests you run, not the months in between.</h2>
        <p className="intro">One balance for every tool. New accounts start with {FREE_TOKENS} free tokens, worth {price(FREE_TOKENS)} of testing.</p>
        <PricingComparison />
        <Link className="btn primary" href="/pricing">Work out your price <span aria-hidden="true">→</span></Link>
      </div></section>

      <section className="section after"><div className="container pair">
        <div id="why"><h2>Hosted in Europe.</h2><p>NeuroVision runs on European servers. You can also connect your own API keys, so reports run through your own provider accounts.</p></div>
        <div id="agency"><h2>Prefer us to do the work?</h2><p>Our specialists can analyse your campaign, improve the design and test it again. Projects start at €690, excluding VAT.</p><Link className="text-link" href="/pricing#agency">See expert services <span aria-hidden="true">→</span></Link></div>
      </div></section>

      <section className="section after"><div className="container pair">
        <div><h2>Common questions.</h2><p>Something else on your mind? <a href="mailto:info@neurovision-ai.com">Write to our team.</a></p></div>
        <div className="faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </div></section>

      <ClosingCTA />
    </main>
    <Footer />
  </>;
}
