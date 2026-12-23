import type { Metadata } from "next";
import { Footer, Header } from "../site-shell";
import { CreativeCompare } from "../creative-compare";
import { ClosingCTA, PageTop } from "../page-parts";
import { UseCaseList } from "../use-case-list";

export const metadata: Metadata = { title: "Examples & Use Cases", description: "Explore original and recreated Adidas, Fanta, Adobe and McDonald’s creative examples, and how teams use NeuroVision for campaigns, websites, digital shelf and packaging." };

export default function Examples() {
  return <><Header /><main id="main-content">
    <PageTop title="From original idea to a new direction." lead="Four well-known ads, each beside a version we suggest." />
    <section className="section"><div className="container">
      <CreativeCompare />
      <p className="small">Independent examples, with no affiliation to the brands. The suggested versions are ideas to test, not measured improvements.</p>
    </div></section>
    <UseCaseList />
    <ClosingCTA title="What could your next version do?" />
  </main><Footer /></>;
}
