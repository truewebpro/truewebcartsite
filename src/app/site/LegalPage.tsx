// src/app/site/LegalPage.tsx
// Terms, Privacy, Cookies, Data processing and Acceptable use: one readable column with a contents list.
import Link from "next/link";
import type { ReactNode } from "react";
import { FileText } from "lucide-react";
import PageShell from "../PageShell";
import { GlassPage, Hero, Sec } from "./glass";
import type { LegalBlock, LegalDoc } from "@/lib/legal";

/** **bold** and [text](/path) inside a line. */
function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={m.index}>{m[1]}</strong>);
    else if (m[3].startsWith("/")) out.push(<Link key={m.index} href={m[3]}>{m[2]}</Link>);
    else if (m[3].startsWith("mailto:")) out.push(<a key={m.index} href={m[3]}>{m[2]}</a>);
    else out.push(<a key={m.index} href={m[3]} rel="noopener noreferrer" target="_blank">{m[2]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

function Block({ b }: { b: LegalBlock }) {
  if ("p" in b) return <p><Inline text={b.p} /></p>;
  if ("ul" in b) return <ul>{b.ul.map((t, i) => <li key={i}><Inline text={t} /></li>)}</ul>;
  if ("ol" in b) return <ol>{b.ol.map((t, i) => <li key={i}><Inline text={t} /></li>)}</ol>;
  return (
    <div className="gx-legaltable">
      <table>
        <thead><tr>{b.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{b.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row"><Inline text={c} /></th> : <td key={j}><Inline text={c} /></td>))}</tr>)}</tbody>
      </table>
    </div>
  );
}

const slug = (h: string) => h.toLowerCase().replace(/^\d+\.\s*/, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <PageShell>
      <GlassPage>
        <Hero compact>
          <span className="gx-pill"><FileText size={14} aria-hidden /> Last updated {doc.updated}</span>
          <h1 className="gx-h1">{doc.title}</h1>
          <p className="gx-lead">{doc.lead}</p>
        </Hero>
        <Sec tone="a">
          <div className="gx-legal">
            {doc.sections.length > 3 && (
              <nav className="gx-panel gx-lg gx-legalnav" aria-label="On this page">
                <p>On this page</p>
                <ol>{doc.sections.map((s) => <li key={s.h}><a href={`#${slug(s.h)}`}>{s.h}</a></li>)}</ol>
              </nav>
            )}
            <article className="gx-panel gx-lg gx-legalbody">
              {doc.intro?.map((b, i) => <Block key={i} b={b} />)}
              {doc.sections.map((s) => (
                <section key={s.h} id={slug(s.h)} className="scroll-mt-28">
                  <h2>{s.h}</h2>
                  {s.blocks.map((b, i) => <Block key={i} b={b} />)}
                </section>
              ))}
            </article>
          </div>
        </Sec>
      </GlassPage>
    </PageShell>
  );
}
