import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { fmtMonth } from "@/content/essays";
import { MONOGRAPH } from "@/content/monograph";
import { StarRule } from "@/components/site/Marks";
import { Prose } from "@/components/site/Prose";
import { paperTextQuery } from "@/lib/essays.query";

export const Route = createFileRoute("/monograph")({
  loader: async ({ context }) => {
    const text = await context.queryClient.ensureQueryData(paperTextQuery(MONOGRAPH.slug));
    if (!text) throw notFound();
  },
  head: () => ({
    meta: [
      { title: `${MONOGRAPH.title} · Monograph · The Reading Room` },
      { name: "description", content: MONOGRAPH.intro },
      { property: "og:title", content: MONOGRAPH.title },
      { property: "og:description", content: MONOGRAPH.subtitle },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MonographPage,
});

function MonographPage() {
  const { data: text } = useSuspenseQuery(paperTextQuery(MONOGRAPH.slug));
  return (
    <article>
      <header className="essay-head">
        <p className="crumbs">
          <Link to="/papers">Papers</Link>
          <span aria-hidden="true">/</span>
          <span>Monograph</span>
        </p>
        <h1>{MONOGRAPH.title}</h1>
        <p className="dek">{MONOGRAPH.subtitle}</p>
        <p className="paper-credit">{MONOGRAPH.credit}</p>
        <p className="paper-line">{MONOGRAPH.intro}</p>
        <div className="facts meta tnum">
          <span>Monograph</span>
          <span>{fmtMonth(MONOGRAPH.date, true)}</span>
          <span>About {MONOGRAPH.readingMinutes} min read</span>
        </div>
      </header>
      <div className="wrap" style={{ maxWidth: "var(--reading-width)" }}><StarRule /></div>
      <div className="essay-body" style={{ marginTop: 48 }}>
        <Prose text={text ?? ""} quoteCite="From the monograph" />
      </div>
      <section className="further" aria-labelledby="mono-more-h">
        <h2 id="mono-more-h">Keep reading</h2>
        <ol>
          <li><Link to="/papers">All the papers</Link><span className="meta">Papers</span></li>
          <li><Link to="/essays">All the essays</Link><span className="meta">Catalogue</span></li>
        </ol>
      </section>
    </article>
  );
}
