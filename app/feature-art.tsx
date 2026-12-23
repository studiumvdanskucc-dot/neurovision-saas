// Pictures of the five tools. One campaign, the supplied Adidas example, runs
// through most of them. The heatmap is a real NeuroVision output; scores and
// answers are illustrative, and the pictures say so.
import { sitePath } from "./site-path";
import { AdNotice } from "./ad-notice";
import { adidasAttentionLarge, adidasLarge, adidasRecreatedLarge, creativeExamples, type CreativeAsset } from "./creative-examples";

function Ad({ asset, notice = true }: { asset: CreativeAsset; notice?: boolean }) {
  return <span className="art-ad"><img src={sitePath(asset.src)} alt={asset.alt} width={asset.width} height={asset.height} loading="lazy" />{notice && <AdNotice />}</span>;
}

export function AttentionArt() {
  return <figure className="art art-one"><Ad asset={adidasAttentionLarge} /></figure>;
}

export function SurveyArt() {
  return <figure className="art art-answers">
    <Ad asset={adidasLarge} />
    <blockquote>“The text covers the runner, as if the brand mattered more than her.”</blockquote>
    <blockquote>“…because it seems to be about becoming better, not just running.”</blockquote>
    <figcaption>Illustrative answers.</figcaption>
  </figure>;
}

export function StudioArt() {
  const fanta = creativeExamples[1];
  return <figure className="art art-pair">
    <div><Ad asset={fanta.original} /><p>Original</p></div>
    <div><Ad asset={fanta.recreated} notice={false} /><p>Suggested</p></div>
  </figure>;
}

export function AbTestArt() {
  return <figure className="art art-pair">
    <div><Ad asset={adidasLarge} /><p><b>60</b>Design A</p></div>
    <div className="is-better"><Ad asset={adidasRecreatedLarge} notice={false} /><p><b>75</b>Design B</p></div>
    <figcaption>The goal: more people notice the product first. Illustrative scores.</figcaption>
  </figure>;
}

const products = [
  { src: "/assets/brand/shoe-grey.webp", alt: "Grey running shoe", yours: false },
  { src: "/assets/brand/shoe-red.webp", alt: "Navy and red running shoe", yours: true },
  { src: "/assets/brand/shoe-black.webp", alt: "Black running shoe", yours: false },
];

export function ShelfArt() {
  return <figure className="art art-shelf">
    <div className="shop">
      <p className="shop-search" aria-hidden="true">running shoes<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg></p>
      <ul>{products.map(product => <li className={product.yours ? "is-yours" : undefined} key={product.src}>
        <img src={sitePath(product.src)} alt={product.alt} width={420} height={420} loading="lazy" />
        <b>{product.yours ? "Your product" : "Competitor"}</b>€200
      </li>)}</ul>
    </div>
    <figcaption>Illustrative example.</figcaption>
  </figure>;
}
