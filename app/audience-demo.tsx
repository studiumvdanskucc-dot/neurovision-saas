// The "Audience" view of the home-page showcase: the design, smaller, beside
// an AI audience survey (who was asked, the question, how answers split and
// one reply). All answers and shares are illustrative, and the panel says so.
import type { CSSProperties } from "react";
import { CreativeVisual } from "./creative-visual";
import type { CreativeAsset } from "./creative-examples";

const profiles = ["#1f5aa8", "#ed2f91", "#ff712e", "#7a4cc2", "#13a38b"];

function Person({ color }: { color: string }) {
  return <span className="aud-person" style={{ "--c": color } as CSSProperties}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="4" /><path d="M4.5 21c.8-4 3.8-6.2 7.5-6.2s6.7 2.2 7.5 6.2" /></svg>
  </span>;
}

export type AudienceSurvey = {
  question: string;
  answers: readonly (readonly [string, number])[];
  quote: string;
};

export function AudienceDemo({ asset, survey }: { asset: CreativeAsset; survey: AudienceSurvey }) {
  return <div className="aud-demo">
    <div className="aud-poster"><CreativeVisual asset={asset} priority /></div>
    <div className="aud-panel" role="img" aria-label={`Illustrative AI audience survey. ${survey.question} ${survey.answers.map(([label, share]) => `${label}: ${share}%`).join(", ")}. One reply: ${survey.quote}`}>
      <div className="aud-who" aria-hidden="true">
        <span className="aud-people">{profiles.map(color => <Person color={color} key={color} />)}</span>
        <span>25 AI audience profiles</span>
      </div>
      <p className="aud-question" aria-hidden="true">{survey.question}</p>
      <ul className="aud-bars" aria-hidden="true">
        {survey.answers.map(([label, share], index) => <li key={label} style={{ "--w": `${share}%`, "--i": index } as CSSProperties}><span>{label}</span><b>{share}%</b><i /></li>)}
      </ul>
      <p className="aud-quote" aria-hidden="true"><Person color={profiles[1]} /><span>{survey.quote}</span></p>
      <p className="aud-flag" aria-hidden="true">Illustrative answers</p>
    </div>
  </div>;
}
