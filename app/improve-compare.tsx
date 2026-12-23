"use client";
// Steps three and four on the home page: drag between the ad and its redesign,
// then compare versions or products. The redesign, scores and shelf are
// illustrative, and each demo says so.
import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { AdNotice } from "./ad-notice";
import { adidasLarge, adidasRecreatedLarge as recreated } from "./creative-examples";
import { AbTestArt, ShelfArt } from "./feature-art";
import { sitePath } from "./site-path";
import { STUDIO_OPTIMISE_TOKENS } from "./token-pricing-data";

function RedesignSlider() {
  const [split, setSplit] = useState(50);
  return <div className="redesign-frame" style={{ "--split": `${split}%` } as CSSProperties}>
    <img src={sitePath(recreated.src)} alt={recreated.alt} width={recreated.width} height={recreated.height} loading="lazy" />
    <img className="redesign-before" src={sitePath(adidasLarge.src)} alt={adidasLarge.alt} width={adidasLarge.width} height={adidasLarge.height} loading="lazy" />
    <span className="redesign-label is-before" aria-hidden="true">Original</span><span className="redesign-label is-after" aria-hidden="true">Suggested</span>
    <span className="redesign-handle" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg></span>
    <input type="range" min={0} max={100} value={split} aria-label="Compare the original with the suggested version" aria-valuetext={`${split}% original, ${100 - split}% suggested`} onChange={event => setSplit(Number(event.target.value))} />
    <AdNotice />
  </div>;
}

export function ImproveAndCompare() {
  return <>
    <section className="section improve" id="improve">
      <div className="container improve-grid">
        <RedesignSlider />
        <div className="improve-copy">
          <h2>Turn what you learned into a better design.</h2>
          <p className="improve-lead">Generative Studio uses state-of-the-art generative AI to show you the improvement, for {STUDIO_OPTIMISE_TOKENS} tokens. Your designers make the final call.</p>
          <dl className="redesign-notes">
            <div><dt>What works</dt><dd>The runner. She draws the eye straight away.</dd></div>
            <div><dt>What gets in the way</dt><dd>The headline is spread across her, so people have to piece it together.</dd></div>
            <div><dt>What we suggest</dt><dd>One clear headline block beside her, with a larger logo below.</dd></div>
          </dl>
          <Link className="text-link" href="/case-studies">See more redesigns <span aria-hidden="true">→</span></Link>
          <p className="demo-note">Illustrative redesign. Test the new version before you choose it.</p>
        </div>
      </div>
    </section>

    <section className="section compete" aria-labelledby="compete-title">
      <div className="container">
        <h2 id="compete-title">Still not sure? Let&nbsp;them compete.</h2>
        <div className="compete-grid">
          <div className="tool-ab" id="compare"><p><b>A/B Testing</b> puts two versions side by side and names the stronger one for the goal you set.</p><AbTestArt frame="layer-media" /></div>
          <div className="tool-shelf" id="shelf"><p><b>Digital Shelf</b> places your product among its competitors, so you see whether it holds its own where people actually choose.</p><ShelfArt frame="layer-media" /></div>
        </div>
      </div>
    </section>
  </>;
}
