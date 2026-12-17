import { createFileRoute } from "@tanstack/react-router";
import { MINI_ESSAYS, MINI_ESSAYS_INTRO } from "@/content/mini-essays";
import { Prose } from "@/components/site/Prose";

export const Route = createFileRoute("/mini-essays")({
  head: () => ({
    meta: [
      { title: "Mini Essays — The Reading Room" },
      { name: "description", content: "David Rees Brown’s Mini Essays: bigger than a quark, smaller than an essay." },
      { property: "og:title", content: "Mini Essays — The Reading Room" },
      { property: "og:description", content: "Short standalone pieces by David Rees Brown, kept so they don’t vanish." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MiniEssaysPage,
});

function MiniEssaysPage() {
  return (
    <div className="wrap pensamientos-page">
      <div className="page-top">
        <p className="label gold">Mini Essays</p>
        <h1>Mini Essays</h1>
        <p>{MINI_ESSAYS_INTRO}</p>
      </div>
      <ol className="mini-essays-list">
        {MINI_ESSAYS.map((essay) => (
          <li key={essay.no} className="mini-essay">
            <p className="label gold">M · {essay.no} · {essay.dateLabel}</p>
            <h2>{essay.title}</h2>
            <div className="essay-body">
              <Prose text={essay.body} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
