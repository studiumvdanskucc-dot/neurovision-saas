import { MIN_TOPUP_TOKENS, TOKEN_PRICE_CENTS, euros } from "./token-pricing-data";

// How paying per token differs from other attention-testing platforms.
// The right-hand card summarises the public websites of three established
// platforms, checked in November 2026. No platform is named. Re-check the
// facts before changing the wording.
export function PricingComparison() {
  return <div className="offers">
    <section className="offer offer-us">
      <h3>NeuroVision</h3>
      <p className="offer-price"><b>{euros(TOKEN_PRICE_CENTS)}</b> per token</p>
      <ul>
        <li>Start with a {euros(MIN_TOPUP_TOKENS * TOKEN_PRICE_CENTS)} top-up</li>
        <li>A month without testing costs nothing</li>
        <li>Every price is public</li>
        <li>All five tools on one balance</li>
      </ul>
    </section>
    <section className="offer">
      <h3>Other attention-testing platforms</h3>
      <p className="offer-price">from about <b>€30</b> a month</p>
      <ul>
        <li>A subscription, a yearly licence or a quote</li>
        <li>The fee continues in months without testing</li>
        <li>Two of the three we checked publish no prices</li>
        <li>Shelf tests or suggested designs only on some</li>
      </ul>
    </section>
    <p className="small">Our prices exclude VAT. The comparison is based on the public websites of three established platforms, checked in November 2026. Offers change, so check before you decide.</p>
  </div>;
}
