// Renders a legal text (Terms of Use, Privacy Policy) from structured content.
// Email addresses become mail links and "section N" references link to that section.
import { Fragment, type ReactNode } from "react";

export type LegalParagraph = { lead?: string; text: string };
export type LegalSection = { id: string; number?: string; heading: string; paragraphs: LegalParagraph[] };
export type LegalDocumentContent = { title: string; meta: string[]; intro: string[]; sections: LegalSection[] };

function linkify(text: string, sectionIds: Set<string>): ReactNode {
  const parts = text.split(/(info@neurovision-ai\.com|[Ss]ection \d+)/g);
  return parts.map((part, index) => {
    if (part === "info@neurovision-ai.com") return <a key={index} href="mailto:info@neurovision-ai.com">{part}</a>;
    const section = part.match(/^[Ss]ection (\d+)$/);
    if (section && sectionIds.has(`section-${section[1]}`)) return <a key={index} href={`#section-${section[1]}`}>{part}</a>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export function LegalDocument({ content }: { content: LegalDocumentContent }) {
  const ids = new Set(content.sections.map(section => section.id));
  return <>
    <p className="kicker">Legal</p>
    <h1>{content.title}</h1>
    <p className="legal-meta">{content.meta.map(item => <span key={item}>{item}</span>)}</p>
    <div className="legal-content">
      <div className="legal-intro">{content.intro.map(text => <p key={text.slice(0, 32)}>{linkify(text, ids)}</p>)}</div>
      {content.sections.map(section => <section id={section.id} key={section.id}>
        <h2>{section.number && <span className="legal-number">{section.number}</span>}{section.heading}</h2>
        {section.paragraphs.map(paragraph => <p key={paragraph.text.slice(0, 40)}>{paragraph.lead && <strong>{paragraph.lead} </strong>}{linkify(paragraph.text, ids)}</p>)}
      </section>)}
    </div>
  </>;
}
