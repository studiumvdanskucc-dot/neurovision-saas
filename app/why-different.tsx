// "Why NeuroVision is different", on the About page. The data behind the model
// is listed on the Science page.
// Wording rules: the attention model builds on published research and public
// datasets NeuroVision did not collect; only the Aarhus University EyeLink 1000
// recordings are NeuroVision's own (proprietary) data.
import Link from "next/link";

export function WhyDifferent({ id }: { id?: string }) {
  return <section className="section after" id={id}><div className="container">
    <h2>Why NeuroVision is different.</h2>
    <div className="cols">
      <div><h3>Established research, refined with our own gaze data</h3><p>Our attention model builds on published research. We fine-tuned it with proprietary gaze recordings, collected at Aarhus University with an EyeLink 1000.</p><Link className="text-link" href="/science#model">What the model learned from <span aria-hidden="true">→</span></Link></div>
      <div><h3>European infrastructure, direct model control</h3><p>We deploy and maintain the model on European servers, so we decide which version analyses your designs and how the results reach you.</p></div>
      <div><h3>Bring your own AI infrastructure</h3><p>Use supported AI providers through your own API keys and billing. Their agreements and data-processing terms apply.</p></div>
    </div>
  </div></section>;
}
