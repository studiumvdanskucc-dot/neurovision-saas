import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../site-shell";
import { AbTestArt, AttentionArt, ShelfArt, StudioArt, SurveyArt } from "../feature-art";
import { ClosingCTA, PageTop, Row } from "../page-parts";
import { questionTypes, surveys } from "../survey-data";
import { ANALYSIS_TOKENS, STUDIO_GENERATE_TOKENS, STUDIO_OPTIMISE_TOKENS, SURVEY_QUESTIONS, TOKEN_PRICE_CENTS, euros, surveyTokens } from "../token-pricing-data";

export const metadata: Metadata = {
  title: "How It Works",
  description: "Predict the first two seconds of attention, ask AI-simulated audiences what they think, get a suggested redesign and compare versions, all in one workflow.",
};

const price = (tokens: number) => euros(tokens * TOKEN_PRICE_CENTS);

export default function HowItWorks() {
  return <><Header /><main id="main-content">
    <PageTop title="From a first look to a better version." lead="See where people look, hear what they understood, and turn both into a stronger design. All before you launch." />

    <section className="section"><div className="container pair">
      <h2>More creative was being produced. Too little was truly understood.</h2>
      <div><p>Making more options became easy. Choosing between them did not. NeuroVision shows what people notice, what the message means to them and which version to develop, while there is still time to change the design.</p><p>Our mission is to help marketers and designers make confident creative decisions on every piece of work, not only the big launches.</p></div>
    </div></section>

    <section className="section after" id="platform"><div className="container rows">
      <Row id="attention" title="Find what gets noticed." picture={<AttentionArt />}>
        <p>Upload a design and get a heatmap of where people are likely to look in the first two seconds. You also see how much attention the product, headline, logo and call to action are likely to get. No eye-tracking equipment needed.</p>
        <p className="small">{ANALYSIS_TOKENS} tokens per image, {price(ANALYSIS_TOKENS)}</p>
      </Row>
      <Row id="audience" title="Hear what people understood." picture={<SurveyArt />}>
        <p>Choose a country, age, income and education, and ask AI-simulated people up to {SURVEY_QUESTIONS} questions. They catch what a heatmap can’t: a joke that falls flat, or a claim nobody believes.</p>
        <p className="small">From {surveyTokens(25)} tokens for 25 people, {price(surveyTokens(25))}</p>
      </Row>
      <Row id="improve" title="Make the next version count." picture={<StudioArt />}>
        <p>Generative Studio turns the findings into a suggested redesign, or a first draft from your brief, and checks it again. Treat it as a strong starting point: your designers finish the final version.</p>
        <p className="small">{STUDIO_OPTIMISE_TOKENS} tokens to improve a design, {price(STUDIO_OPTIMISE_TOKENS)}. {STUDIO_GENERATE_TOKENS} tokens for a new one, {price(STUDIO_GENERATE_TOKENS)}</p>
        <Link className="text-link" href="/case-studies">See more redesigns <span aria-hidden="true">→</span></Link>
      </Row>
      <Row id="compare" title="Pick the stronger version." picture={<AbTestArt />}>
        <p>Put two designs side by side with the goal you care about. NeuroVision checks both on the same measures and names the stronger one, so you know which to develop.</p>
      </Row>
      <Row id="shelf" title="See it where it competes." picture={<ShelfArt />}>
        <p>Your product never appears alone. Place it in an online shop, on a store shelf, on a billboard or in a mall, next to the products it has to beat, and see whether it still gets picked out.</p>
      </Row>
    </div></section>

    <section className="section after" id="surveys"><div className="container">
      <h2>Three surveys, eight questions each.</h2>
      <p className="intro">Every simulated person draws on the cultural, behavioural and contextual knowledge in today’s leading AI models. For a big launch, take the same questions to real customers as well.</p>
      <div className="questionnaires">{surveys.map(survey => <article key={survey.key}>
        <h3>{survey.name}</h3>
        <div>
          <p>{survey.summary}</p>
          <details><summary>See the eight questions</summary>
            <ol>{survey.questions.map(question => <li key={question.text}>{question.text} <small>{questionTypes[question.type]}</small></li>)}</ol>
            <p className="small">Based on {survey.basis}.</p>
          </details>
        </div>
      </article>)}</div>
      <p className="intro">Research is part of our work, too. We are currently running a consumer behaviour study at COBE Lab, Aarhus University’s Cognition and Behavior Lab.</p>
    </div></section>

    <ClosingCTA />
  </main><Footer /></>;
}
