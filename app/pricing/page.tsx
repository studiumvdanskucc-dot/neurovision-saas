import type { Metadata } from "next";
import { Footer, Header } from "../site-shell";
import { ClosingCTA, PageTop } from "../page-parts";
import { agencyPackages } from "../pricing-data";
import { PricingComparison } from "../pricing-comparison";
import { TokenPricing } from "../token-pricing";
import { FREE_TOKENS, TOKEN_PRICE_CENTS, euros } from "../token-pricing-data";

export const metadata: Metadata = { title: "Pricing", description: "Pay-as-you-go NeuroVision tokens, usage costs and one-off expert creative services." };

export default function Pricing() {
  return <><Header /><main id="main-content">
    <PageTop title={<><span>Use the platform.</span> <span>Or let us do the work.</span></>} lead="Pay only for the tests you run, or choose a one-off project with our specialists." />

    <section className="section" id="pricing"><div className="container">
      <h2>One token costs {euros(TOKEN_PRICE_CENTS)}.</h2>
      <p className="intro">Every tool uses the same balance, without a subscription. New accounts start with {FREE_TOKENS} free tokens, worth {euros(FREE_TOKENS * TOKEN_PRICE_CENTS)} of testing. Change the numbers to work out your price.</p>
      <TokenPricing />
    </div></section>

    <section className="section after"><div className="container">
      <h2>Pay for the tests you run, not the months in between.</h2>
      <PricingComparison />
    </div></section>

    <section className="section after" id="agency"><div className="container">
      <h2>Prefer us to do the work?</h2>
      <p className="intro">Choose a one-off project. Our team runs the analysis and helps you turn the findings into a design you can use.</p>
      <div className="packages">{agencyPackages.map(item => <article key={item.name}>
        <h3>{item.name}</h3>
        <p className="package-price"><b>{item.price}</b> per campaign, excluding VAT</p>
        <p>{item.description}</p>
        <a className="btn primary" href={`mailto:info@neurovision-ai.com?subject=NeuroVision%20${encodeURIComponent(item.name)}`}>Choose {item.name}</a>
        <details><summary>What’s included</summary><ul>{item.features.map(feature => <li key={feature}>{feature}</li>)}</ul></details>
      </article>)}</div>
    </div></section>

    <ClosingCTA />
  </main><Footer /></>;
}
