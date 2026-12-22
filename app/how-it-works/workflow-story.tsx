"use client";
// "How it works", told in four steps with one ad carried all the way through.
// Each step has something to try. The steps are joined by a scanpath: the
// circles and lines eye-tracking researchers use to draw where a gaze went.
// The heatmap is a NeuroVision prediction; audience answers, scores and the
// shelf are illustrative, and each demo says so.
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { AdNotice } from "../ad-notice";
import { adidasAttention, creativeExamples } from "../creative-examples";
import { AbTestArt, ShelfArt } from "../feature-art";
import { sitePath } from "../site-path";
import { ToolTag, type ToolKey } from "../tools";
import { euros, STUDIO_OPTIMISE_TOKENS, surveyTokens, TOKEN_PRICE_CENTS } from "../token-pricing-data";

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

/* ---- Step 2: choose an audience and a survey ---- */
const surveys = [
  { key: "clarity", name: "Message clarity", question: "What is this ad telling you?", answers: ["Be your better self", "Buy running gear", "Not sure"] },
  { key: "emotion", name: "Emotional response", question: "How does it make you feel?", answers: ["Motivated", "Neutral", "Put off"] },
  { key: "brand", name: "Brand perception", question: "Does this feel like a brand for you?", answers: ["Yes", "Maybe", "No"] },
] as const;
type SurveyKey = (typeof surveys)[number]["key"];

const audiences: { name: string; results: Record<SurveyKey, { split: [number, number, number]; quote: string }> }[] = [
  { name: "High earners", results: {
    clarity: { split: [52, 27, 21], quote: "I get the ambition. I had to work to read it." },
    emotion: { split: [41, 46, 13], quote: "It looks confident, though I’ve seen this mood before." },
    brand: { split: [48, 34, 18], quote: "I’d wear it. I’d like to know what makes the shoe better." },
  } },
  { name: "Gen Z shoppers", results: {
    clarity: { split: [38, 30, 32], quote: "I’d scroll past before I finished the sentence." },
    emotion: { split: [49, 33, 18], quote: "The photo is great. The text gets in her way." },
    brand: { split: [57, 29, 14], quote: "Yes, but show me people who run like I do." },
  } },
  { name: "New parents", results: {
    clarity: { split: [44, 35, 21], quote: "Better self? Right now that means ten minutes outside." },
    emotion: { split: [35, 42, 23], quote: "A little guilty, if I’m honest." },
    brand: { split: [36, 41, 23], quote: "Maybe later, when I have an hour to myself." },
  } },
  { name: "Marathon runners", results: {
    clarity: { split: [63, 26, 11], quote: "It’s about why you run, more than the run itself." },
    emotion: { split: [66, 25, 9], quote: "That stride makes me want to go now." },
    brand: { split: [61, 28, 11], quote: "Yes. I’d still check the shoe before the slogan." },
  } },
];

const PANEL = 100;

function AudiencePanel() {
  const [audience, setAudience] = useState(0);
  const [survey, setSurvey] = useState(0);
  const { key, question, answers } = surveys[survey];
  const { split, quote } = audiences[audience].results[key];
  const tokens = surveyTokens(PANEL);
  const answerOf = (person: number) => person < split[0] ? 0 : person < split[0] + split[1] ? 1 : 2;

  return <div className="panel-demo">
    <fieldset className="panel-audiences"><legend>Who do you want to ask?</legend>
      <div>{audiences.map((item, index) => <button type="button" key={item.name} aria-pressed={audience === index} onClick={() => setAudience(index)}>{item.name}</button>)}</div>
    </fieldset>
    <fieldset className="panel-surveys"><legend>Which survey?</legend>
      <div>{surveys.map((item, index) => <button type="button" key={item.key} aria-pressed={survey === index} onClick={() => setSurvey(index)}>{item.name}</button>)}</div>
    </fieldset>
    <div className="panel-result">
      <span className="panel-ad"><img src={sitePath(adidas.original.src)} alt={adidas.original.alt} width={adidas.original.width} height={adidas.original.height} loading="lazy" /><AdNotice /></span>
      <div className="panel-answers" aria-live="polite">
        <h3>{question}</h3>
        <span className="panel-crowd" aria-hidden="true">{Array.from({ length: PANEL }, (_, person) => <i className={`answer-${answerOf(person)}`} style={{ "--d": `${(person % 20) * 14}ms` } as CSSProperties} key={person} />)}</span>
        <ul>{answers.map((answer, index) => <li className={`answer-${index}`} key={answer}><b>{split[index]}%</b>{answer}</li>)}</ul>
        <blockquote key={`${audience}-${survey}`}>“{quote}”</blockquote>
      </div>
    </div>
    <p className="panel-foot"><b>{PANEL} AI profiles, {tokens} tokens, {euros(tokens * TOKEN_PRICE_CENTS)}.</b> Illustrative answers.</p>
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
      <p>NeuroVision’s agentic surveys do it in minutes. We built three surveys on decades of research in psychology and consumer behaviour, and put them to panels of up to hundreds of AI-simulated people. Each profile draws on the cultural, behavioural and contextual knowledge held in today’s leading AI models.</p>
      <p>You learn what your message says to them, how it feels and where it loses them. For a big launch, take those answers to real customers as well.</p>
      <p className="step-lab"><b>From the lab</b>Research is part of our work, too. We are currently running a consumer behaviour study at COBE Lab, Aarhus University’s Cognition and Behavior Lab.</p>
    </>,
    link: { href: "/pricing#calculator", label: "See what a survey costs" }, demo: <AudiencePanel />,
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
