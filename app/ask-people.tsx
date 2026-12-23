"use client";
// Step two on the home page. The heading is the control: change the underlined
// words and the panel answers one statement again. How the surveys work follows
// below. The answers are made up for the demo, and the page says so.
import { useEffect, useRef, useState } from "react";
import { AdNotice } from "./ad-notice";
import { adidasLarge } from "./creative-examples";
import { ageGroups, educationLevels, incomeLevels, questionTypes, surveys } from "./survey-data";
import { sitePath } from "./site-path";
import { euros, surveyTokens, TOKEN_PRICE_CENTS } from "./token-pricing-data";

type Option = readonly [value: string, text: string];
const ANY = "any";
const sizes: readonly Option[] = [["25", "25"], ["50", "50"], ["100", "100"]];
const countries: readonly Option[] = [["Czech Republic", "the Czech Republic"], ["Denmark", "Denmark"], ["Germany", "Germany"], ["United Kingdom", "the United Kingdom"], ["United States", "the United States"]];
const ages: readonly Option[] = [[ANY, "of any age"], ...ageGroups.map(age => [age, `aged ${age}`] as const)];
const incomeText: Record<(typeof incomeLevels)[number], string> = { "Low": "a low income", "Below Average": "a below-average income", "Average": "an average income", "Above Average": "an above-average income", "High": "a high income" };
const incomes: readonly Option[] = [[ANY, "any income"], ...incomeLevels.map(level => [level, incomeText[level]] as const)];
const educationText: Record<(typeof educationLevels)[number], string> = { "No Formal Education": "no formal education", "Middle School": "a middle-school education", "High School": "a high-school education", "Bachelor’s Degree": "a bachelor’s degree", "Master’s Degree": "a master’s degree", "Doctorate": "a doctorate" };
const education: readonly Option[] = [[ANY, "any level of education"], ...educationLevels.map(level => [level, educationText[level]] as const)];

// One statement, rated from 1 to 5: the first question of the Brand Perception survey.
const statement = surveys.find(survey => survey.key === "brand")!.questions[0];
const shares = statement.type === "scale" ? statement.demo : [];
const scale = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];

// Moves a few made-up answers around so each audience gives its own picture.
// It carries no assumption about any group; the demo is labelled as made up.
function vary(base: readonly number[], seed: string) {
  let hash = 7;
  for (const letter of seed) hash = (hash * 31 + letter.charCodeAt(0)) >>> 0;
  const result = [...base];
  const from = hash % result.length;
  const to = (from + 1 + (hash >>> 8) % (result.length - 1)) % result.length;
  const moved = Math.min((hash >>> 16) % 7, Math.max(result[from] - 2, 0));
  result[from] -= moved;
  result[to] += moved;
  return result;
}

// Turns percentages into whole people that add up to the size of the panel.
function toPeople(percentages: readonly number[], total: number) {
  const exact = percentages.map(share => share * total / 100);
  const people = exact.map(Math.floor);
  const order = exact.map((value, index) => [value - people[index], index] as const).sort((a, b) => b[0] - a[0]);
  for (let left = total - people.reduce((sum, count) => sum + count, 0), i = 0; left > 0; left--, i++) people[order[i][1]]++;
  return people;
}

/* ---- One dot per person, gathered by answer ---- */
const WIDTH = 1180, HEIGHT = 244, SPREAD = 15.6, DOT = 12.4;
// The grain gradient, read out as a grid of 12 by 8 colours.
const GRADIENT = "f86417f96018f95b19f9581bf8541df85221f85523f95b25f96225f96a25f97128f97629f85420f84f27f74a33f64844f54752f5495ef44b67f44c6ff24e73f04e73ef4e6ef14e63f6463cf5454cf4485ff34a72f24e85ec5196ce54a29754a4644e984948884546824c4787f2456bf34979f24d8bec509cc754a87453a629478810335822273d44203b571e3e4c1f3cf14e96ed51a0d955aba156ad44529e0e3c7013293d441f35891749bb1a58cc245dc6215bd254adb257af7959ac34519b0b396a132638471e3494154bcb215ce04063e85267e751666c58aa4a57a5214e95093b6e0c263a341e2e811545c31b58e04162ee626af3746ff477701b4e940f4788073a6c0729431c212c5b1938ae1352d8345fec5e69f57d72f79178f89679";
const shade = (across: number, down: number) => {
  const cell = Math.min(7, Math.max(0, Math.floor(down * 8))) * 12 + Math.min(11, Math.max(0, Math.floor(across * 12)));
  return `#${GRADIENT.slice(cell * 6, cell * 6 + 6)}`;
};
const round = (value: number) => Math.round(value * 10) / 10;

function place(counts: readonly number[]) {
  const most = counts.indexOf(Math.max(...counts));
  return counts.flatMap((count, answer) => {
    const radius = SPREAD * Math.sqrt(Math.max(count, 1)) + DOT;
    const x = (answer + 0.5) * WIDTH / counts.length, y = HEIGHT - radius;
    return Array.from({ length: count }, (_, person) => {
      const away = SPREAD * Math.sqrt(person + 0.5), turn = person * 2.399963;
      const dx = away * Math.cos(turn), dy = away * Math.sin(turn);
      return { x: round(x + dx), y: round(y + dy), fill: answer === most ? shade(0.5 + dx / radius / 2, 0.5 + dy / radius / 2) : undefined };
    });
  });
}

function Crowd({ counts }: { counts: readonly number[] }) {
  const field = useRef<SVGSVGElement>(null);
  const [sorted, setSorted] = useState(false);
  // The crowd stands together until it comes into view, then walks to its answers.
  useEffect(() => {
    if (!field.current) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setSorted(true); observer.disconnect(); }
    }, { threshold: 0.4 });
    observer.observe(field.current);
    return () => observer.disconnect();
  }, []);
  const spots = place(counts);
  return <svg className={sorted ? "ask-crowd is-sorted" : "ask-crowd"} ref={field} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
    {Array.from({ length: 100 }, (_, person) => {
      const spot = spots[person];
      const x = sorted && spot ? spot.x : round((person % 25 + 0.5) * WIDTH / 25);
      const y = sorted && spot ? spot.y : round(HEIGHT / 2 + (Math.floor(person / 25) - 1.5) * 44);
      return <circle key={person} r={DOT} style={{ transform: `translate(${x}px, ${y}px)`, fill: sorted ? spot?.fill : undefined, opacity: spot ? 1 : 0, transitionDelay: `${person * 37 % 100 * 2}ms` }} />;
    })}
  </svg>;
}

function Pick({ label, options, value, onChange }: { label: string; options: readonly Option[]; value: string; onChange: (value: string) => void }) {
  return <span className="ask-pick">
    <span aria-hidden="true">{options.find(([key]) => key === value)?.[1]}</span>
    <select aria-label={label} value={value} onChange={event => onChange(event.target.value)}>{options.map(([key, text]) => <option value={key} key={key}>{text}</option>)}</select>
  </span>;
}

const surveyAsks: Record<string, string> = {
  emotion: "How does the design make people feel?",
  brand: "What do they think of the brand?",
  clarity: "Does the message land?",
};

export function AskPeople() {
  const [size, setSize] = useState("100");
  const [country, setCountry] = useState("Denmark");
  const [age, setAge] = useState("25–34");
  const [income, setIncome] = useState("High");
  const [school, setSchool] = useState(ANY);
  const total = Number(size);
  const counts = toPeople(vary(shares, [country, age, income, school].join()), total);

  return <section className="section ask-people" id="audience">
    <div className="container">
      <div className="ask-say">
        <h2>For everything after that, ask</h2>{" "}
        <Pick label="How many people" options={sizes} value={size} onChange={setSize} /> simulated people in <Pick label="Country" options={countries} value={country} onChange={setCountry} />, <Pick label="Age group" options={ages} value={age} onChange={setAge} />, with <Pick label="Income level" options={incomes} value={income} onChange={setIncome} /> and <Pick label="Education level" options={education} value={school} onChange={setSchool} />.
      </div>

      <div className="ask-statement">
        <span className="ask-ad"><img src={sitePath(adidasLarge.src)} alt={adidasLarge.alt} width={adidasLarge.width} height={adidasLarge.height} loading="lazy" /><AdNotice /></span>
        <blockquote>“{statement.text}”</blockquote>
      </div>

      <Crowd counts={counts} />
      <ul className="ask-answers" aria-live="polite">{scale.map((label, answer) => <li key={label}><b>{counts[answer]}</b>{label}</li>)}</ul>
      <p className="ask-cost"><b>{total} answers cost {euros(surveyTokens(total) * TOKEN_PRICE_CENTS)} and take minutes.</b> The answers shown here are made up.</p>

      <div className="ask-how">
        <div className="ask-how-copy">
          <h3>Want to know what high earners think of your product? Good luck getting them into a research lab for a couple of euros.</h3>
          <p>Our agentic surveys do it in minutes. You choose the country, age, income and education, and we put your design in front of up to hundreds of AI-simulated people. Each profile draws on the cultural, behavioural and contextual knowledge held in today’s leading AI models.</p>
          <p>For a big launch, take those answers to real customers as well.</p>
        </div>
        <div className="ask-surveys">
          <p>Every panel answers one of three surveys. Each has eight questions and builds on decades of research in psychology and consumer behaviour.</p>
          {surveys.map(survey => <details name="survey" key={survey.key}>
            <summary><b>{survey.name}</b><span>{surveyAsks[survey.key]}</span></summary>
            <ol>{survey.questions.map(question => <li key={question.text}>{question.text}<small>{questionTypes[question.type]}</small></li>)}</ol>
          </details>)}
        </div>
        <p className="ask-lab">Research is part of our work, too. We are currently running a consumer behaviour study at COBE Lab, Aarhus University’s Cognition and Behavior Lab.</p>
      </div>
    </div>
  </section>;
}
