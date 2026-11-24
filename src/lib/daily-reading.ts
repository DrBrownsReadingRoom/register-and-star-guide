import type { EssayCard } from "@/content/essays";

/** Follow the collection backwards, starting with its latest numbered essay on November 18, 2026. */
export function dailyEssay(date: Date, essays: readonly EssayCard[]): EssayCard | undefined {
  const numbered = essays
    .filter((essay) => essay.slug !== "welcome-to-the-reading-room" && essay.slug !== "the-road-so-far")
    .sort((a, b) => Number(b.no) - Number(a.no));
  if (!numbered.length) return undefined;
  const day = Math.floor(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 86_400_000);
  const start = Math.floor(Date.UTC(2026, 10, 18) / 86_400_000);
  const index = ((day - start) % numbered.length + numbered.length) % numbered.length;
  return numbered[index];
}