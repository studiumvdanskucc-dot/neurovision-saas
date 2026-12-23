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

const designs = [
  { name: "Design A", asset: adidasLarge, performance: 60, clarity: 80, layout: 40 },
  { name: "Design B", asset: adidasRecreatedLarge, performance: 75, clarity: 95, layout: 45 },
] as const;

function Gauge({ label, value }: { label: string; value: number }) {
  return <div className="score score-gauge">
    {label}
    <svg viewBox="0 0 48 27" aria-hidden="true"><path d="M5 24a19 19 0 0 1 38 0" pathLength={100} /><path className={value >= 70 ? "is-good" : "is-fair"} d="M5 24a19 19 0 0 1 38 0" pathLength={100} strokeDasharray={`${value} 100`} /></svg>
    <b>{value}%</b>
  </div>;
}

/** scores: show performance, clarity and layout under each design (landing page). */
export function AbTestArt({ scores = false }: { scores?: boolean }) {
  return <figure className={scores ? "art art-pair art-scores" : "art art-pair"}>
    {designs.map((design, index) => <div className={index === 1 ? "is-better" : undefined} key={design.name}>
      <Ad asset={design.asset} notice={index === 0} />
      <p>{!scores && <b>{design.performance}</b>}{design.name}</p>
      {scores && <div className="scores">
        <div className="score score-bar">Performance<b>{design.performance}</b><i aria-hidden="true"><i style={{ width: `${design.performance}%` }} /></i></div>
        <Gauge label="Clarity" value={design.clarity} />
        <Gauge label="Layout" value={design.layout} />
      </div>}
    </div>)}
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
