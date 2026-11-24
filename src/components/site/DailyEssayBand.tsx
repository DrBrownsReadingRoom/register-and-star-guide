import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { EssayCard } from "@/content/essays";
import { dailyEssay } from "@/lib/daily-reading";

export function DailyEssayBand({ initialDate, essays }: { initialDate: string; essays: readonly EssayCard[] }) {
  const [date, setDate] = useState(initialDate);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => {
      const now = new Date();
      setDate(now.toISOString());
      const midnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
      timer = setTimeout(refresh, midnight - now.getTime() + 100);
    };
    refresh();
    return () => clearTimeout(timer);
  }, []);
  const essay = dailyEssay(new Date(date), essays);
  if (!essay) return null;
  return (
    <section className="sec wrap" aria-labelledby="daily-essay-h">
      <p className="label gold">Essay of the day</p>
      <h2 id="daily-essay-h" className="text-3xl font-medium mt-3 mb-4">
        <Link to="/essays/$slug" params={{ slug: essay.slug }}>{essay.title}</Link>
      </h2>
      <p className="tease">{essay.excerpt}</p>
      <p className="meta tnum my-3">{essay.readingMinutes} min read</p>
      <Link to="/essays/$slug" params={{ slug: essay.slug }}>Read the essay →</Link>
    </section>
  );
}