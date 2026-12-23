// Where teams use NeuroVision. Shown on the Examples page (the former Use cases page).
// Pictures: the supplied example ads in phone frames, a website, a shop and the
// NeuroVision-designed Oh Belly cans, all supplied for illustration.
import { sitePath } from "./site-path";
import { AdNotice } from "./ad-notice";
import { creativeExamples } from "./creative-examples";
import { Row } from "./page-parts";

const phones = [creativeExamples[0].recreated, creativeExamples[2].recreated, creativeExamples[1].original];

function PhoneArt() {
  return <div className="phones">
    {phones.map(asset => <span className="phone" key={asset.src}><span className="phone-screen">
      <span className="phone-ad"><img src={sitePath(asset.src)} alt={asset.alt} width={asset.width} height={asset.height} loading="lazy" /><AdNotice /></span>
    </span></span>)}
  </div>;
}

const Picture = ({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) => <img src={sitePath(src)} alt={alt} width={width} height={height} loading="lazy" />;

export function UseCaseList() {
  return <section className="section after" id="use-cases"><div className="container">
    <h2>Where teams use NeuroVision.</h2>
    <div className="rows">
      <Row level="h3" title="Campaigns and ads" picture={<PhoneArt />}><p>Compare ads before you commit to media spend. Check whether the product, headline, logo and call to action stand out as intended.</p></Row>
      <Row level="h3" title="Websites" picture={<Picture src="/assets/use-cases/website-laptop.webp" alt="A laptop showing a pink chocolate-bar landing page, supplied for illustration" width={1000} height={628} />}><p>Upload a screenshot of a page. See whether the main message and the next step are easy to find.</p></Row>
      <Row level="h3" title="Online shops and shelves" picture={<Picture src="/assets/use-cases/shelf-desktop.webp" alt="A desktop screen showing an online sunglasses shop with one listing highlighted" width={900} height={743} />}><p>Put your product among the listings around it. See whether it stands out, and whether the details stay readable in a small picture.</p></Row>
      <Row level="h3" title="Packaging" picture={<Picture src="/assets/use-cases/packaging-cans.webp" alt="Three Oh Belly probiotic soda cans: cucumber lime, ginger lemon and strawberry basil" width={960} height={638} />}><p>Compare packaging before you produce it. Check whether people see the brand, and whether they understand the claims.</p></Row>
    </div>
  </div></section>;
}
