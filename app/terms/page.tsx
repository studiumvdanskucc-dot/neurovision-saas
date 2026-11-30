import type { Metadata } from "next";
import { Footer, Header } from "../site-shell";
import { LegalDocument } from "../legal-document";
import { termsOfUse } from "../legal-texts";

export const metadata: Metadata = { title: "Terms of Use" };

export default function Terms() {
  return (
    <><Header /><main id="main-content" className="legal"><div className="container legal-shell">
      <LegalDocument content={termsOfUse} />
    </div></main><Footer /></>
  );
}
