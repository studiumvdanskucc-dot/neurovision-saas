import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../site-shell";
import { sitePath } from "../site-path";
import { adidasAttention, creativeExamples } from "../creative-examples";
import { AdNotice } from "../ad-notice";
import { ChecklistIcon, CoinsIcon, EyesIcon, GlassesIcon, KeyIcon, ShieldIcon, SurveyIcon } from "../brand-icons";
import { SurveyIllustration } from "../survey-illustration";
import { questionTypes, surveys } from "../survey-data";
import { ToolShowcase } from "../tool-showcase";
import { tools } from "../tools";
import { ANALYSIS_TOKENS, euros, FREE_TOKENS, STUDIO_OPTIMISE_TOKENS, SURVEY_QUESTIONS, surveyTokens, TOKEN_PRICE_CENTS } from "../token-pricing-data";

export const metadata: Metadata = {
  title: "How It Works",
  description: "Predict the first two seconds of attention, ask AI-simulated audiences what they think, get a suggested redesign and compare versions, all in one workflow.",
};

export default function HowItWorks() {
  return (
    <><Header /><main id="main-content">
      <section className="page-hero how-hero"><div className="container page-hero-grid"><div><p className="kicker">How it works</p><h1>From a first look to a better version.</h1></div><p className="lead">See where people are likely to look, hear what a simulated audience makes of it, and turn both into a stronger design. All in one workflow, before you launch.</p></div></section>
      <section className="inner-section why-started"><div className="container story-layout"><div className="story-intro"><h2>More creative was being produced.<br />Too little was truly understood.</h2></div><div className="story-body"><p>Creating more options became easier. Choosing between them did not. Teams still needed to know what people would notice, what the message meant to them, and which version to develop.</p><p>We built NeuroVision to bring those questions into one place, while there is still time to change the design. NeuroVision helps teams test ideas; people bring the judgement and creative direction.</p><p>Our mission is to help marketers and designers make confident creative decisions on every piece of work, not only the big launches. That takes evidence that is independent, transparent and validated, at a price that lets you test as often as you need: one token balance and no subscription.</p></div></div></section>
        <section className="section value" id="details">
          <div className="container">
            <div className="section-head"><div><h2>What’s behind every result.</h2></div><p>How the predictions and answers are made, what you get back, what it costs and where it runs.</p></div>
            <div className="bento">
              
              <article className="bento-card bento-heat">
                <span className="bento-icon"><EyesIcon size={22} /></span>
                <h3>See where people look first.</h3>
                <p>Our attention model builds on state-of-the-art published research, combining established attention models with our specific research data. It predicts which parts of a design catch the eye in the first seconds: the product, the headline, the logo or the call to action. You get a heatmap and the share of attention each area is likely to receive, so you can compare versions on the same terms.</p>
                <div className="bento-visual heat-visual">
                  <span className="heat-shot"><img src={sitePath(adidasAttention.src)} alt="" width={adidasAttention.width} height={adidasAttention.height} loading="lazy" /><AdNotice /></span>
                  <span className="heat-aois" aria-hidden="true">
                    <span><b>Runner</b><i style={{ width: "86%" }} /><small>25.4%</small></span>
                    <span><b>Headline</b><i style={{ width: "48%" }} /><small>11.2%</small></span>
                    <span><b>Shoes</b><i style={{ width: "16%" }} /><small>3.3%</small></span>
                    <span><b>Logo</b><i style={{ width: "13%" }} /><small>2.7%</small></span>
                    <small className="bento-note">Share of predicted attention · illustrative</small>
                  </span>
                </div>
              </article>
              <article className="bento-card bento-survey">
                <span className="bento-icon"><SurveyIcon size={22} /></span>
                <h3>Hear what people understood.</h3>
                <p>Ask AI audience profiles, grounded in behavioural and cognitive research, up to {SURVEY_QUESTIONS} questions each. They flag what a heatmap can’t: text that grabs the eye but can’t be read, a joke that falls flat, a claim nobody believes. You choose the country, age, income and education of the people you ask, and get their answers with a summary report.</p>
                <div className="bento-visual survey-visual"><SurveyIllustration /></div>
              </article>
              <article className="bento-card bento-pay">
                <span className="bento-icon"><CoinsIcon size={22} /></span>
                <h3>Pay only when you test.</h3>
                <p>No plans, no monthly fee and no annual licence. A token costs {euros(TOKEN_PRICE_CENTS)}, and a month without testing costs nothing.</p>
                <div className="bento-visual pay-feed" aria-hidden="true">
                  <span className="pay-balance"><CoinsIcon size={16} />470 tokens</span>
                  <span><b>Image analysed</b><i>−{ANALYSIS_TOKENS}</i></span>
                  <span><b>Survey, 25 profiles</b><i>−{surveyTokens(25)}</i></span>
                  <span><b>Design optimised</b><i>−{STUDIO_OPTIMISE_TOKENS}</i></span>
                </div>
              </article>
              <article className="bento-card bento-all">
                <span className="bento-icon"><ChecklistIcon size={22} /></span>
                <h3>All the analysis you need, in one place.</h3>
                <p>Attention, audience feedback, version comparison, shelf placement and design suggestions, in one workspace with one token balance.</p>
                <div className="bento-visual all-tools" aria-hidden="true">{tools.map(tool => <span className={`tool-${tool.key}`} key={tool.key}><tool.Icon size={18} /></span>)}</div>
              </article>
              <article className="bento-card bento-science">
                <span className="bento-icon"><GlassesIcon size={22} /></span>
                <h3>Built on neuroscience. Validated in the open.</h3>
                <p>The attention model is based on state-of-the-art neuroscience and eye-tracking research, and it returns insight in seconds instead of weeks. Our university validation studies have been positive so far, and the full results will be published in early 2027.</p>
                <div className="bento-visual science-stat" aria-hidden="true"><strong>Seconds,<br />not weeks</strong><span>Full results published<br />early 2027</span></div>
              </article>
              <article className="bento-card bento-eu">
                <span className="bento-icon"><ShieldIcon size={22} /></span>
                <h3>Deployed in the EU. Your data, your choice.</h3>
                <p>NeuroVision runs on European servers. Bring your own API keys for reports to keep everything in-house instead of sending data elsewhere.</p>
                <div className="bento-visual eu-visual">
                  <span className="eu-chips" aria-hidden="true"><span><ShieldIcon size={16} />European servers</span><span><KeyIcon size={16} />Your own API keys</span></span>
                  
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section platform" id="platform">
          <div className="container">
            <div className="section-head"><div><h2>One workflow. One token balance.</h2></div><p>Predict what people notice, understand how they read it, and decide what to change, all from the same balance.</p></div>
            <ToolShowcase />
          </div>
        </section>

        <section className="section survey-library" id="surveys">
          <div className="container">
            <div className="section-head"><div><h2>Three surveys. Eight questions each.</h2></div><p>Every survey combines five rating questions, two choices and one open answer, and rests on established theory.</p></div>
            <div className="survey-library-list">{surveys.map(survey => <article key={survey.key}>
              <div><h3>{survey.name}</h3><p>{survey.summary}</p><p className="survey-basis"><b>Based on</b>{survey.basis}</p></div>
              <ol>{survey.questions.map(question => <li key={question.text}><span>{question.text}</span><small>{questionTypes[question.type]}</small></li>)}</ol>
            </article>)}</div>
          </div>
        </section>
      <section className="section case-study-teaser"><div className="container compare-grid"><div><h2>See the creative examples.</h2><p>Explore the supplied Adidas, Fanta, Adobe and McDonald’s examples. See the original and recreated designs, with a clear explanation of what to test next.</p><Link className="btn secondary" href="/case-studies">Explore the creative examples →</Link></div><div className="case-triptych supplied-triptych">{[creativeExamples[0],creativeExamples[1],creativeExamples[2]].map(item=><img key={item.id} src={sitePath(item.recreated.src)} alt={item.recreated.alt} loading="lazy" />)}</div></div></section>
      <section className="final-cta"><div className="container"><h2>Start with one visual.</h2><p>Use the complete workflow or begin with the layer your project needs today.</p><div className="actions center"><a className="btn white" href="https://app.neurovision-ai.com/register">Start your first analysis →</a><Link className="btn ghost" href="/case-studies#use-cases">Explore use cases</Link></div><small>Start with {FREE_TOKENS} free tokens. One token system for every tool. No subscription.</small></div></section>
    </main><Footer /></>
  );
}
