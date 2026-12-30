# Roadmap

- [x] Catch up to David's essay No. 167 and Paper 49 (December 17, by Claude): eight essays (RR 162–169, file Nos. 160–167), Papers 48–49, thirty Brain Quarks (P · 277–306) and Mini Essay No. 2 "One Story"; count checks updated; all 69 tests passed and the production build succeeded.

- [x] Apply David's December 17 file: 25 essays (RR 137–161), Papers 40–47, revised Paper 39, 28 Brain Quarks (P · 249–276), the Leviathan graphic essay, new homepage wording and the Mini Essays page; all 65 tests passed, every new reading page checked at desktop size, and Mini Essays, artwork and homepage wording checked at phone size.

- [x] Apply David's November 24 file: seven essays (RR 118–124), Papers 31–34, fifteen Brain Quarks (P · 215–229), foundation highlight and revised daily selections; checked all new reading pages and essay ↔ paper links at desktop/mobile; 49 tests passed.

- [x] Apply David's November 20 file: three essays (RR 115–117), Papers 29–30, six Brain Quarks (P · 209–214) and two wording fixes; 42 tests passed.

- [x] Apply David's November 17 file: imported 12 essays, five papers (Paper 25 omitted as confirmed), 27 new thoughts and revised wording; updated four books, highlights and homepage/transcript links; verified catalogue search, essay-to-paper navigation and desktop/mobile pages; 37 tests passed.

- [x] Link “Here’s How It Happens” from the main site's footer to its existing separate page.

- [x] Import November 9 file additions: three essays (RR 100–102) and five Pensamientos (P · 177–181), preserving all existing papers, DOIs and numbering; verified in preview and 21 tests passed.

- [x] Add every essay and paper from David's collection file (2026-11-03): 93 essays (file No. n shown as RR n+1, The Road So Far as RR 094) filed on Science/Philosophy/Reflections, 21 papers with their own reading pages, essay ↔ paper links.

- [x] Add academic papers: `src/content/papers.ts` (empty for now), /papers page ("The longer arguments"), essay-page "full argument" links, header link hidden until the first paper arrives, footer link under The Room.
- [x] Add Pensamientos: eight supplied lines, UTC daily homepage band, ruled collection page and header/footer links.

- [x] Apply Mia's October 22 changes: biography, book preparation status and links, simplified header, populated homepage shelves only, motto, short merged note, footer credit and removal of catalogue/card register labels.

- [x] Replace sample essays and placeholder links with the real content from David's Substack (https://davidrbrown1.substack.com/) — titles, dates, excerpts, archive link, and any real Amazon links surfaced there.
- [x] Match the site to what is live on Substack today (2026-10-12): David is releasing his work slowly, so only "Too Much of a Good Thing" (001, featured) and "Welcome to the Reading Room" (002) are listed. The four withdrawn posts are kept in `src/content/essays.unpublished.md` and their text removed from the catalogue, homepage and further-reading links. Shelves with nothing on them read "Coming soon" and are no longer links.

- [x] David's portrait photograph is live on the About page (src/assets/david-rees-brown.jpg.asset.json), replacing the placeholder note.
- [x] Homepage doorway (2026-10-19, at Mia's request): the labels above the headline read "Science · Philosophy · Reflections" and the headline reads "A private corner of the library". Search/social summary uses the same words.
- [x] The site now reads David's Substack itself (2026-10-19): a new post appears the moment he publishes and a withdrawn one disappears, with no one editing files. Filing overrides live in `src/content/essays.meta.ts`.

- [x] Apply updates from Reading-Room-website.html (2026-11-06): 5 new essays (RR 095–099), Paper 022, 18 new Pensamientos (P · 159–176); full file Pensamientos (158) replaced the earlier 8.
- [x] Add Zenodo DOIs beside the papers that have them (2026-11-08): Papers 17, 19 and 21, shown on the /papers list and each paper's own page.

## Still waiting on David
- Amazon links: the Shoreline paperback is live (`SITE.amazonBook`). `SITE.amazonKindle` and `SITE.amazonAuthor` in src/config/site.ts are empty, and hidden on the site, until those pages exist.
- Whether the Substack tagline "Essays on physics, power, and the money behind both. For the fans, not the players." should be used anywhere on the site.
- Confirm the shelf filing chosen for the 93 collection essays, and whether in-text references like "No. 67" should be renumbered to match the site's RR numbers (file No. n = RR n+1).
