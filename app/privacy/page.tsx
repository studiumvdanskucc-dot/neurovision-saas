import type { Metadata } from "next";
import { Footer, Header } from "../site-shell";
import { LegalDocument } from "../legal-document";
import { privacyPolicy } from "../legal-texts";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <><Header /><main id="main-content" className="legal"><div className="container legal-shell">
      <LegalDocument content={privacyPolicy} />
    </div></main><Footer /></>
  );
}
