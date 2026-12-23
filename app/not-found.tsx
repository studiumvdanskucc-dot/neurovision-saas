import Link from "next/link";
import { Footer, Header } from "./site-shell";
import { PageTop } from "./page-parts";

export default function NotFound() {
  return <><Header /><main id="main-content">
    <PageTop title="We can’t find that page." lead="It may have moved. The homepage is a good place to start again." />
    <section className="section"><div className="container actions"><Link className="btn primary" href="/">Go to the homepage</Link><Link className="text-link" href="/pricing">See the prices <span aria-hidden="true">→</span></Link></div></section>
  </main><Footer /></>;
}
