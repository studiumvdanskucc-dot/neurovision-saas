import type { Metadata } from "next";
import { GazeStudyArt, RedesignStudyArt, SurveyStudyArt } from "../science-art";
import { ClosingCTA, PageTop, Row } from "../page-parts";
import { Cite, ReferenceList } from "./references";
import { Footer, Header } from "../site-shell";

export const metadata: Metadata = {
  title: "Science & Validation",
  description:
    "The research behind NeuroVision's attention prediction and AI audience feedback, and how we validate each layer against recorded human gaze and human responses.",
};

// Facts to keep exact: 0.93 is a target set in advance, not a result; the MIT300
// and AdGaze-3500 figures belong to other models; results are planned for early
// 2027; SALICON was collected by tracking the mouse; only the Aarhus EyeLink
// recordings are NeuroVision's own data.
export default function Science() {
  return <><Header /><main id="main-content">
    <PageTop title="How we test what we predict." lead="Where do people look, what do they understand, and does a new version do better? Each question has its own test." />

    <section className="section" id="evidence"><div className="container">
      <h2>What a prediction can tell you.</h2>
      <div className="cols">
        <div><h3>What catches the eye</h3><p>Differences in brightness, colour and orientation make something stand out. What a person is looking for matters too: a bright label may draw a glance, but someone who wants decaf goes straight to the product name <Cite ids={["ref-itti-koch", "ref-bruce-tsotsos", "ref-tatler", "ref-murlidaran"]} />.</p></div>
        <div><h3>What a heatmap shows</h3><p>A heatmap shows where looks are likely to gather across many viewers. It does not show the path of one person’s eyes, or whether they understood what they saw <Cite ids={["ref-deepgaze-ii", "ref-deepgaze-iie"]} />.</p></div>
        <div><h3>What AI audiences add</h3><p>AI profiles suggest how people might read a message. They can match some patterns in human answers, but they can also understate disagreement <Cite ids={["ref-horton", "ref-mei", "ref-park"]} />. They help you find the right questions. They don’t replace real people <Cite ids={["ref-pew", "ref-oetzel"]} />.</p></div>
      </div>
    </div></section>

    <section className="section after" id="aarhus-study"><div className="container">
      <h2>Three studies with real people.</h2>
      <p className="intro">Our validation studies with university researchers are under way, and we plan to publish the measured results in early 2027. We’re releasing NeuroVision now to give the industry access to state-of-the-art prediction today, rather than in a year.</p>
      <div className="rows">
        <Row id="study-a" level="h3" title="Do our heatmaps match where people look?" picture={<GazeStudyArt />}>
          <p>People look at ads the model has never seen, while an EyeLink eye tracker records their gaze. We compare each prediction with the recording over the full two seconds, and again over the first 800 milliseconds.</p>
          <p>Our target is an average overlap (SIM) of at least 0.93. We set it before the study. It is a target, not a result.</p>
          <details><summary>How we measure it</summary>
            <p>SIM measures shared probability mass: after each map is normalised to one, we sum the smaller of the two values at every location. Map resolution and smoothing are fixed before scoring. We leave out the fixation imposed by the starting cross and check the first two fixations after it.</p>
            <p>We also report CC (the correlation between the two maps), NSS (the predicted saliency at the points people looked at) and AUC-Judd (how well the map separates the places people looked at from the rest), next to a simple centre-bias baseline <Cite ids={["ref-bylinskii"]} />. For the brand, product, headline and call to action, we report how many viewers looked and how soon.</p>
            <p>A SIM of 0.93 does not mean “93% accuracy”, and it cannot be compared with public benchmarks, which use other images and scoring rules. For context: on the MIT300 leaderboard of 20 November 2026, the highest SIM of any submitted model was 0.7518, by DeepGaze MSDB <Cite ids={["ref-msdb", "ref-mit-tuebingen"]} />. The AdGaze-3500 benchmark goes a step further for advertising and looks at viewing time for the brand, text and image in 3,531 ads <Cite ids={["ref-adgaze", "ref-sign"]} />. None of these figures are NeuroVision results.</p>
          </details>
        </Row>
        <Row id="study-b" level="h3" title="Do AI and real people prefer the same design?" picture={<SurveyStudyArt />}>
          <p>Real participants and matching AI profiles see the same ads and answer the same questions. The AI has to rank the designs in the same order and show the same spread of answers, on campaigns it was not calibrated on.</p>
          <details><summary>How we measure it</summary>
            <p>We calibrate on one set of campaigns, freeze the model and the prompts, and evaluate on different campaigns. Spearman’s rank correlation compares the rankings. Jensen–Shannon distance compares the spread of answers. We set the thresholds beforehand and report each audience group separately where the sample allows.</p>
            <p>Matching the average is not enough. An AI panel could pick the right winner and still miss that many people misunderstood the message <Cite ids={["ref-horton", "ref-mei", "ref-park", "ref-oetzel", "ref-pew"]} />.</p>
          </details>
        </Row>
        <Row id="study-c" level="h3" title="Does the redesign solve the problem?" picture={<RedesignStudyArt />}>
          <p>In a planned follow-up study, new viewers see either the original or the redesign. Only the agreed parts change. The redesign succeeds only if it improves the goal we set beforehand, such as how many shoppers can explain “50% less plastic”.</p>
          <details><summary>How we measure it</summary>
            <p>Viewers are assigned at random, and the brief, logo, packshot and legal copy stay fixed. Before testing, we set the smallest improvement that matters and any acceptable trade-off, such as a less visible brand. We report the difference in percentage points, together with production time and cost.</p>
            <p>More attention is not success by itself. A 2026 eye-tracking experiment found that AI-refined ads could attract more fixations without being preferred <Cite ids={["ref-goncalves"]} />.</p>
          </details>
        </Row>
      </div>
    </div></section>

    <section className="section after"><div className="container pair">
      <h2>How we keep ourselves honest.</h2>
      <div><p>We lock the test ads, exclusions and scoring rules before we start. Every result will name its dataset, metric and test conditions, with a 95% confidence interval and a comparison with how much groups of people agree with each other.</p><p>NeuroVision predicts patterns across audiences. It cannot guarantee what one person will notice, feel or buy, and any claim about sales needs campaign or purchase data.</p></div>
    </div></section>

    <section className="section after" id="model"><div className="container pair">
      <div><h2>What the model learned from.</h2><p>Our attention model builds on the published DeepGaze approach and three public datasets <Cite ids={["ref-judd", "ref-deepgaze-iie"]} />. We then fine-tuned it with our own gaze recordings.</p></div>
      <dl className="lines">
        <div><dt>ImageNet</dt><dd>Public. Learned visual representations.</dd></div>
        <div><dt>SALICON</dt><dd>Public. Large-scale saliency data, collected by tracking the mouse rather than the eyes.</dd></div>
        <div><dt>MIT1003</dt><dd>Public. Eye-tracking recordings with documented calibration.</dd></div>
        <div><dt>Aarhus University</dt><dd>Our own. Gaze recordings made with an EyeLink 1000.</dd></div>
      </dl>
    </div></section>

    <ClosingCTA />

    <section className="section after" id="references"><div className="container">
      <h2>References</h2>
      <ReferenceList />
    </div></section>
  </main><Footer /></>;
}
