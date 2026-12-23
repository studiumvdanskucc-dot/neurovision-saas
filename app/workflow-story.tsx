"use client";
// The product, told in four steps with one ad carried all the way through.
// Each step has something to try. The steps are joined by a scanpath: the
// circles and lines eye-tracking researchers use to draw where a gaze went.
// The heatmap is a NeuroVision prediction; audience answers, scores and the
// shelf are illustrative, and each demo says so.
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { AdNotice } from "./ad-notice";
import { adidasAttention, creativeExamples } from "./creative-examples";
import { AbTestArt, ShelfArt } from "./feature-art";
import { ageGroups, demoCountries, educationLevels, incomeLevels, questionTypes, surveys } from "./survey-data";
import { sitePath } from "./site-path";
import { ToolTag, type ToolKey } from "./tools";
import { euros, STUDIO_OPTIMISE_TOKENS, surveyTokens, TOKEN_PRICE_CENTS } from "./token-pricing-data";

const adidas = creativeExamples[0];
const LOOK_MS = 2000;

/* ---- Step 1: look for two seconds, mark where you looked, compare ---- */
type LookPhase = "ready" | "looking" | "mark" | "result";
// Where the supplied heatmap is warmest (share of the picture's width and height).
const HOT = { x: 0.51, y: 0.35, rx: 0.13, ry: 0.14 };

function TwoSecondTest() {
  const [phase, setPhase] = useState<LookPhase>("ready");
  const [mark, setMark] = useState<{ x: number; y: number } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const start = () => {
    setMark(null);
    setPhase("looking");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPhase("mark"), LOOK_MS);
  };
  const reveal = () => { window.clearTimeout(timer.current); setPhase("result"); };
  const matched = mark !== null && ((mark.x - HOT.x) / HOT.rx) ** 2 + ((mark.y - HOT.y) / HOT.ry) ** 2 <= 1;

  const message = {
    ready: ["Try it on yourself.", "You get two seconds with an ad. Then show us where you looked first."],
    looking: ["Just look.", "Don’t think about it."],
    mark: ["Where did you look first?", "Tap that spot on the ad."],
    result: mark === null
      ? ["This is the prediction.", "The warmer the colour, the more likely people are to look there."]
      : matched
        ? ["You looked where the model predicted.", "The runner’s face and upper body pull most first looks. Now, what did you make of the ad? That is step two."]
        : ["You went your own way.", "The model expects most first looks on the runner. Yours landed elsewhere, because a heatmap describes the crowd, never one person."],
  }[phase];

  return <div className={`look-test is-${phase}`}>
    <div className="look-frame">
      <img src={sitePath(adidas.original.src)} alt={adidas.original.alt} width={adidas.original.width} height={adidas.original.height} />
      <img className="look-heat" src={sitePath(adidasAttention.src)} alt={phase === "result" ? adidasAttention.alt : ""} aria-hidden={phase !== "result"} width={adidasAttention.width} height={adidasAttention.height} />
      {phase === "mark" && <button type="button" className="look-target" aria-label="Mark where you looked first" onClick={event => {
        const box = event.currentTarget.getBoundingClientRect();
        // A keyboard press has no position, so it shows the prediction without a mark.
        if (event.detail > 0) setMark({ x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height });
        reveal();
      }} />}
      {phase === "result" && mark && <span className="look-mark" style={{ left: `${mark.x * 100}%`, top: `${mark.y * 100}%` }}><i>You</i></span>}
      {phase === "result" && <AdNotice />}
    </div>
    <div className="look-side">
      <span className="look-clock" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" /><circle className="look-clock-run" cx="32" cy="32" r="28" pathLength={100} /></svg><b>2s</b></span>
      <div aria-live="polite"><h3>{message[0]}</h3><p>{message[1]}</p></div>
      <div className="look-actions">
        {(phase === "ready" || phase === "result") && <button type="button" className="btn look-start" onClick={start}>{phase === "ready" ? "Start the two seconds" : "Try again"}</button>}
        {(phase === "ready" || phase === "mark") && <button type="button" className="look-skip" onClick={reveal}>Show the prediction</button>}
      </div>
    </div>
  </div>;
}

/* ---- Step 2: choose an audience, run a survey, read the answers ---- */
const PANEL = 100;
const scaleLabels = ["1 Strongly disagree", "2", "3", "4", "5 Strongly agree"];

// Moves a few made-up answers around so each audience gives its own picture.
// It carries no assumption about any group; the demo is labelled as illustrative.
function vary(shares: readonly number[], seed: string) {
  let hash = 7;
  for (const letter of seed) hash = (hash * 31 + letter.charCodeAt(0)) >>> 0;
  const result = [...shares];
  const from = hash % result.length;
  const to = (from + 1 + (hash >>> 8) % (result.length - 1)) % result.length;
  const moved = Math.min((hash >>> 16) % 7, Math.max(result[from] - 2, 0));
  result[from] -= moved;
  result[to] += moved;
  return result;
}

function Chips({ legend, options, chosen, onToggle }: { legend: string; options: readonly string[]; chosen: string[]; onToggle: (option: string) => void }) {
  return <fieldset><legend>{legend}</legend><div>{options.map(option => <button type="button" key={option} aria-pressed={chosen.includes(option)} onClick={() => onToggle(option)}>{option}</button>)}</div></fieldset>;
}

function AudiencePanel() {
  const [country, setCountry] = useState("");
  const [ages, setAges] = useState<string[]>(["25–34"]);
  const [incomes, setIncomes] = useState<string[]>(["High"]);
  const [education, setEducation] = useState<string[]>([]);
  const [ran, setRan] = useState(false);
  const [survey, setSurvey] = useState(0);
  const [index, setIndex] = useState(0);
  const toggle = (set: (update: (now: string[]) => string[]) => void) => (option: string) => set(now => now.includes(option) ? now.filter(item => item !== option) : [...now, option]);
  const heading = useRef<HTMLHeadingElement>(null);
  const setup = useRef<HTMLSelectElement>(null);
  const tokens = surveyTokens(PANEL);
  const cost = <b>{PANEL} AI profiles, {tokens} tokens, {euros(tokens * TOKEN_PRICE_CENTS)}.</b>;

  const tabs = <div className="panel-surveys" role="group" aria-label="Survey">{surveys.map((item, position) => <button type="button" key={item.key} aria-pressed={survey === position} onClick={() => { setSurvey(position); setIndex(0); }}>{item.name}</button>)}</div>;

  if (!ran) return <div className="panel-demo">
    {tabs}
    <label className="panel-country">Country<select ref={setup} value={country} onChange={event => setCountry(event.target.value)}><option value="">Any country</option>{demoCountries.map(name => <option key={name}>{name}</option>)}</select></label>
    <Chips legend="Age Groups" options={ageGroups} chosen={ages} onToggle={toggle(setAges)} />
    <Chips legend="Income Levels" options={incomeLevels} chosen={incomes} onToggle={toggle(setIncomes)} />
    <Chips legend="Education Levels" options={educationLevels} chosen={education} onToggle={toggle(setEducation)} />
    <div className="panel-run"><p>{cost}</p><button type="button" className="btn primary" onClick={() => { setIndex(0); setRan(true); window.requestAnimationFrame(() => heading.current?.focus({ preventScroll: true })); }}>Run Survey</button></div>
  </div>;

  const question = surveys[survey].questions[index];
  const seed = [country, ...ages, "/", ...incomes, "/", ...education, question.text].join();
  const labels = question.type === "scale" ? scaleLabels : question.type === "choice" ? question.demo.map(([label]) => label) : [];
  const shares = question.type === "open" ? [] : vary(question.type === "scale" ? question.demo : question.demo.map(([, share]) => share), seed);
  const people = shares.flatMap((share, answer) => Array.from({ length: share }, () => answer));
  const audience = [country || "Any country", ages.join(", ") || "All ages", incomes.length ? `${incomes.join(", ")} income` : "All incomes", education.join(", ") || "All education levels"];

  return <div className="panel-demo is-results">
    {tabs}
    <div className="panel-who"><p>{audience.map(item => <span key={item}>{item}</span>)}</p><button type="button" onClick={() => { setRan(false); window.requestAnimationFrame(() => setup.current?.focus({ preventScroll: true })); }}>Change audience</button></div>
    <div className="panel-result">
      <span className="panel-ad"><img src={sitePath(adidas.original.src)} alt={adidas.original.alt} width={adidas.original.width} height={adidas.original.height} loading="lazy" /><AdNotice /></span>
      <div className="panel-answers" aria-live="polite">
        <p className="panel-type">Question {index + 1} of {surveys[survey].questions.length}, {questionTypes[question.type]}</p>
        <h3 ref={heading} tabIndex={-1}>{question.text}</h3>
        {question.type === "open"
          ? <div className="panel-open">{question.demo.map(reply => <blockquote key={reply}>{reply}</blockquote>)}</div>
          : <>
            <span className={`panel-crowd is-${question.type}`} aria-hidden="true" key={seed}>{people.map((answer, person) => <i className={`answer-${answer}`} style={{ "--d": `${(person % 20) * 18 + Math.floor(person / 20) * 40}ms` } as CSSProperties} key={person} />)}</span>
            <ul className={`is-${question.type}`}>{labels.map((label, answer) => <li className={`answer-${answer}`} key={label}><b>{shares[answer]}%</b>{label}</li>)}</ul>
          </>}
      </div>
    </div>
    <div className="panel-steps">
      <button type="button" aria-label="Previous question" disabled={index === 0} onClick={() => setIndex(index - 1)}>←</button>
      <div role="group" aria-label="Questions">{surveys[survey].questions.map((item, position) => <button type="button" key={item.text} aria-label={`Question ${position + 1}`} aria-current={position === index ? "true" : undefined} onClick={() => setIndex(position)}>{position + 1}</button>)}</div>
      <button type="button" aria-label="Next question" disabled={index === surveys[survey].questions.length - 1} onClick={() => setIndex(index + 1)}>→</button>
    </div>
    <p className="panel-foot">{cost} Answers are made up for this demo.</p>
  </div>;
}

/* ---- Step 3: drag between the original and the new version ---- */
function RedesignSlider() {
  const [split, setSplit] = useState(50);
  return <div className="redesign-demo">
    <div className="redesign-frame" style={{ "--split": `${split}%` } as CSSProperties}>
      <img src={sitePath(adidas.recreated.src)} alt={adidas.recreated.alt} width={adidas.recreated.width} height={adidas.recreated.height} loading="lazy" />
      <img className="redesign-before" src={sitePath(adidas.original.src)} alt={adidas.original.alt} width={adidas.original.width} height={adidas.original.height} loading="lazy" />
      <span className="redesign-label is-before" aria-hidden="true">Original</span><span className="redesign-label is-after" aria-hidden="true">Suggested</span>
      <span className="redesign-handle" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg></span>
      <input type="range" min={0} max={100} value={split} aria-label="Compare the original with the suggested version" aria-valuetext={`${split}% original, ${100 - split}% suggested`} onChange={event => setSplit(Number(event.target.value))} />
      <AdNotice />
    </div>
    <dl className="redesign-notes">
      <div><dt>What works</dt><dd>The runner. She draws the eye straight away.</dd></div>
      <div><dt>What gets in the way</dt><dd>The headline is spread across her, so people have to piece it together.</dd></div>
      <div><dt>What we suggest</dt><dd>One clear headline block beside her, with a larger logo below.</dd></div>
    </dl>
    <p className="demo-note">Illustrative redesign. Test the new version before you choose it.</p>
  </div>;
}

/* ---- Step 4: A/B Testing or Digital Shelf ---- */
const comparisons = [
  { key: "ab", name: "A/B Testing", copy: "Your version against your version." },
  { key: "shelf", name: "Digital Shelf", copy: "Your product against its competitors." },
] as const;

function CompareDemo() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  // Links to #compare and #shelf open the matching view.
  useEffect(() => {
    const follow = () => {
      if (window.location.hash === "#shelf") setActive(1);
      if (window.location.hash === "#compare") setActive(0);
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
  const onKey = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = 1 - active;
    setActive(next);
    tabs.current[next]?.focus();
  };
  return <div className={`versus-demo tool-${comparisons[active].key}`} id="shelf">
    <div className="versus-tabs" role="tablist" aria-label="Ways to compare" onKeyDown={onKey}>
      {comparisons.map((item, index) => <button type="button" role="tab" id={`versus-tab-${item.key}`} aria-controls="versus-panel" aria-selected={active === index} tabIndex={active === index ? 0 : -1} ref={node => { tabs.current[index] = node; }} key={item.key} onClick={() => setActive(index)}><b>{item.name}</b><span>{item.copy}</span></button>)}
    </div>
    <div role="tabpanel" id="versus-panel" aria-labelledby={`versus-tab-${comparisons[active].key}`} key={active}>{active === 0 ? <AbTestArt frame="layer-media" /> : <ShelfArt frame="layer-media" />}</div>
  </div>;
}

/* ---- The four steps ---- */
const steps: { id: string; tools: ToolKey[]; title: string; body: ReactNode; link: { href: string; label: string }; demo: ReactNode }[] = [
  {
    id: "attention", tools: ["attention"], title: "The first two seconds are predictable.",
    body: <>
      <p className="step-lead">Before anyone reads a word, their eyes have already chosen where to go.</p>
      <p>Decades of vision science show that first looks follow patterns. Our attention model uses them to predict where people are most likely to look, so you can see whether your product, headline and logo get their moment.</p>
      <p>Then it gets personal. Experience, taste and whatever someone came looking for take over, and no heatmap can tell you what they think.</p>
    </>,
    link: { href: "/science", label: "Read the science" }, demo: <TwoSecondTest />,
  },
  {
    id: "audience", tools: ["audience"], title: "For everything after that, ask.",
    body: <>
      <p className="step-lead">Want to know what high earners think of your product? Good luck getting them into a research lab for a couple of euros.</p>
      <p>NeuroVision’s agentic surveys do it in minutes. Choose a country, age, income and education level, then pick one of three surveys built on decades of research in psychology and consumer behaviour. We put it to panels of up to hundreds of AI-simulated people. Each profile draws on the cultural, behavioural and contextual knowledge held in today’s leading AI models.</p>
      <p>You learn how the design makes them feel, what they think of the brand and whether the message lands. For a big launch, take those answers to real customers as well.</p>
      <p className="step-lab"><b>From the lab</b>Research is part of our work, too. We are currently running a consumer behaviour study at COBE Lab, Aarhus University’s Cognition and Behavior Lab.</p>
    </>,
    link: { href: "/how-it-works#surveys", label: "See all 24 questions" }, demo: <AudiencePanel />,
  },
  {
    id: "improve", tools: ["studio"], title: "Turn what you learned into a better design.",
    body: <>
      <p className="step-lead">You know where they look and what they think. Now put it to work.</p>
      <p>NeuroVision brings both together and shows what works, what gets in the way and what to change. Generative Studio then uses state-of-the-art generative AI to show you the improvement, in the same workflow, for {STUDIO_OPTIMISE_TOKENS} tokens.</p>
      <p>You get a visual recommendation to build on. Your designers make the final call.</p>
    </>,
    link: { href: "/case-studies", label: "See more redesigns" }, demo: <RedesignSlider />,
  },
  {
    id: "compare", tools: ["ab", "shelf"], title: "Still not sure? Let them compete.",
    body: <>
      <p className="step-lead">Two good options, or a crowded shelf? Compare them directly.</p>
      <p>A/B Testing puts two versions side by side and names the stronger one for the goal you set. Digital Shelf places your product among its competitors, so you see whether it holds its own where people actually choose.</p>
    </>,
    link: { href: "/case-studies#use-cases", label: "Explore use cases" }, demo: <CompareDemo />,
  },
];

export function WorkflowStory() {
  const list = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(0);
  // Fill the scanpath up to the step being read.
  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.6;
      setReached(items.filter(item => item.getBoundingClientRect().top < line).length);
    };
    const queue = () => { if (!frame) frame = window.requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, []);

  return <section className="section workflow-story" aria-labelledby="workflow-title"><div className="container">
    <div className="workflow-head"><h2 id="workflow-title">One ad, four steps.</h2><p>Follow it from the first glance to the final choice. You can try every step.</p></div>
    <ol className="workflow-steps" ref={list}>
      {steps.map((step, index) => <li id={step.id} className={`workflow-step tool-${step.tools[0]}${index < reached ? " is-reached" : ""}${index < reached - 1 ? " is-passed" : ""}`} key={step.id}>
        <span className="workflow-node" aria-hidden="true">{index + 1}</span>
        <div className="workflow-copy">
          <div className="workflow-tags">{step.tools.map(tool => <span className={`tool-${tool}`} key={tool}><ToolTag tool={tool} /></span>)}</div>
          <h2>{step.title}</h2>
          {step.body}
          <Link className="text-link" href={step.link.href}>{step.link.label}<span aria-hidden="true">→</span></Link>
        </div>
        <div className="workflow-demo">{step.demo}</div>
      </li>)}
    </ol>
  </div></section>;
}
