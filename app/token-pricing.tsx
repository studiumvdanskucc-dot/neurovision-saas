"use client";
// Price list and calculator in one table: set how many of each you plan to run,
// and the total follows. Every price comes from token-pricing-data.ts.
import { useId, useState } from "react";
import {
  ANALYSIS_TOKENS,
  MAX_TOPUP_TOKENS,
  MIN_TOPUP_TOKENS,
  OWN_KEYS_DISCOUNT,
  OWN_KEYS_TOKEN_PRICE_CENTS,
  REVISION_TOKENS,
  STUDIO_GENERATE_TOKENS,
  STUDIO_OPTIMISE_TOKENS,
  SURVEY_EXTRA_BLOCK_TOKENS,
  SURVEY_QUESTIONS,
  TOKEN_PRICE_CENTS,
  euros,
  planTokens,
  surveySizes,
  surveyTokens,
  tokenRate,
  type UsagePlan,
} from "./token-pricing-data";

// The table opens on a small example: two images and one survey of 25 people.
const startingPlan: UsagePlan = { images: 2, surveys: 1, responses: 25, optimisations: 0, newDesigns: 0, revisions: 0 };
const MAX_COUNT = 999;
const whole = (value: number) => value.toLocaleString("en-GB");

function Stepper({ id, label, value, onChange }: { id: string; label: string; value: number; onChange: (value: number) => void }) {
  const set = (next: number) => onChange(Number.isFinite(next) ? Math.min(MAX_COUNT, Math.max(0, Math.trunc(next))) : 0);
  return <span className="stepper">
    <button type="button" onClick={() => set(value - 1)} disabled={value <= 0} aria-label={`One fewer: ${label}`}>−</button>
    <input id={id} type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" value={String(value)} onChange={event => set(Number(event.target.value.replace(/\D/g, "")))} />
    <button type="button" onClick={() => set(value + 1)} disabled={value >= MAX_COUNT} aria-label={`One more: ${label}`}>+</button>
  </span>;
}

export function TokenPricing() {
  const [plan, setPlan] = useState<UsagePlan>(startingPlan);
  const [ownKeys, setOwnKeys] = useState(false);
  const id = useId();
  const rate = ownKeys ? OWN_KEYS_TOKEN_PRICE_CENTS : TOKEN_PRICE_CENTS;
  const price = (tokens: number) => euros(tokens * rate);
  const used = planTokens(plan);
  const topUp = Math.max(MIN_TOPUP_TOKENS, used);
  const change = (key: keyof UsagePlan) => (value: number) => setPlan(current => ({ ...current, [key]: value }));

  const rows = [
    { key: "images", label: "Analyse an image", detail: "Attention heatmap and AI critique", tokens: ANALYSIS_TOKENS },
    { key: "surveys", label: "Ask an AI audience", detail: "", tokens: surveyTokens(plan.responses) },
    { key: "optimisations", label: "Improve a design", detail: "One revised version, analysed again", tokens: STUDIO_OPTIMISE_TOKENS },
    { key: "newDesigns", label: "Generate a new design", detail: "One refined version, analysed again", tokens: STUDIO_GENERATE_TOKENS },
    { key: "revisions", label: "Ask for another revision", detail: "One more version, analysed again", tokens: REVISION_TOKENS },
  ] as const;

  const mail = topUp > MAX_TOPUP_TOKENS
    ? "mailto:info@neurovision-ai.com?subject=NeuroVision%20larger%20volume"
    : `mailto:info@neurovision-ai.com?subject=${encodeURIComponent(`NeuroVision balance top-up: ${topUp} tokens`)}&body=${encodeURIComponent(`Hello NeuroVision,\n\nPlease arrange a top-up of ${topUp} tokens at ${tokenRate(rate)} per token${ownKeys ? ", using my own API keys" : ""} (${price(topUp)}, excluding VAT).\n\nMy account email:\n\nPlease confirm payment details before proceeding.\n\nThank you.`)}`;

  return <div className="prices" id="calculator">
    <span id="tokens" /><span id="credits" />
    <button className="switch" type="button" role="switch" aria-checked={ownKeys} onClick={() => setOwnKeys(on => !on)}><i aria-hidden="true" />I use my own API keys, so every price drops by {Math.round(OWN_KEYS_DISCOUNT * 100)}%</button>
    <table>
      <thead className="sr-only"><tr><th scope="col">What you run</th><th scope="col">Price each</th><th scope="col">How many</th><th scope="col">Total</th></tr></thead>
      <tbody>{rows.map(row => <tr key={row.key}>
        <th scope="row">
          <label htmlFor={`${id}-${row.key}`}>{row.label}</label>
          {row.key === "surveys"
            ? <small><select aria-label="People per survey" value={plan.responses} onChange={event => change("responses")(Number(event.target.value))}>{surveySizes.map(size => <option value={size} key={size}>{size} people</option>)}</select>up to {SURVEY_QUESTIONS} questions</small>
            : <small>{row.detail}</small>}
        </th>
        <td className="prices-each"><b>{price(row.tokens)}</b><small>{row.tokens} tokens</small></td>
        <td><Stepper id={`${id}-${row.key}`} label={row.label} value={plan[row.key]} onChange={change(row.key)} /></td>
        <td className="prices-line">{price(plan[row.key] * row.tokens)}</td>
      </tr>)}</tbody>
    </table>
    <div className="prices-total">
      <p aria-live="polite">Your plan uses {whole(used)} tokens <b>{price(used)}</b></p>
      <a className="btn primary" href={mail}>{topUp > MAX_TOPUP_TOKENS ? "Ask about larger volumes" : "Top up your balance"} <span aria-hidden="true">→</span></a>
    </div>
    <p className="small">Prices exclude VAT. Top-ups start at {MIN_TOPUP_TOKENS} tokens ({price(MIN_TOPUP_TOKENS)}) and are arranged by email. What you don’t use stays on your balance. Above 100 people, each further 100 costs {SURVEY_EXTRA_BLOCK_TOKENS} tokens. A/B Testing and Digital Shelf use the same balance; resizing is quoted separately. In the app, tokens are called credits.</p>
  </div>;
}
