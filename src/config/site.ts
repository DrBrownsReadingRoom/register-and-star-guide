export const SITE = {
  substack: "https://davidrbrown1.substack.com",
  /** A Shoreline Without a Chart, paperback. */
  amazonBook: "https://www.amazon.com/dp/B0HX35XCCT",
  /** Leave empty until the page exists; the site hides the link while it is empty. */
  amazonKindle: "",
  amazonAuthor: "",
};

export const substackPost = (slug: string) => `${SITE.substack}/p/${slug}`;
export const substackFeed = `${SITE.substack}/feed`;
export const substackArchive = `${SITE.substack}/archive`;
export const substackSubscribe = `${SITE.substack}/subscribe`;
export const subscribeUrl = (email: string) =>
  `${substackSubscribe}?email=${encodeURIComponent(email)}`;

export const SHELVES = [
  { slug: "science", name: "Science" },
  { slug: "philosophy", name: "Philosophy" },
  { slug: "reflections", name: "Reflections" },
] as const;

export type ShelfSlug = (typeof SHELVES)[number]["slug"];
