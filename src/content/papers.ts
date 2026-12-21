import { LIBRARY_DATE } from "@/content/library";

export interface Paper {
  no: string;
  slug: string;
  title: string;
  subtitle?: string;
  /** "A proposal in natural philosophy", as David labels each paper. */
  kind?: string;
  abstract: string;
  /** How the paper is signed, e.g. "David Rees Brown, with Claude." */
  credit?: string;
  /** Any line David adds about where the paper sits (inline marks allowed). */
  note?: string;
  date: string;
  readingMinutes?: number;
  /** An outside host such as PhilPapers. */
  url?: string;
  /** A registered DOI, e.g. a Zenodo record. Shown beside the paper. */
  doi?: string;
  /** A file in /public/papers/. */
  pdf?: string;
  /** The essays that are this paper's short versions. */
  essaySlugs?: string[];
}

/**
 * The longer arguments behind the essays. The full text of each paper lives in
 * src/content/library/papers.json (read on the server only, so these entries stay light).
 */
export const PAPERS: Paper[] = [
  {
    no: "001",
    slug: "reality-exists-knowledge-is-authored",
    title: "Reality Exists, Knowledge Is Authored",
    subtitle: "SOBs, Placeholders and the Existential Boundary",
    kind: "A proposal in natural philosophy",
    abstract: "We defend a position we summarize in five words: Reality exists; knowledge is authored. Against idealism, we hold that there is a world independent of any observer, which punishes us when we misjudge it.",
    credit: "David Rees Brown, with Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 20,
    essaySlugs: ["the-accidental-eye", "what-a-twisted-circle", "sobs-and-placeholders", "the-universe-is-filled-with-questions", "did-we-create-the-universe", "the-wobble-that-created-a-universe", "off-the-transom", "reality-doesnt-have-a-choice-we-do", "you-are-here", "were-only-human"],
  },
  {
    no: "002",
    slug: "the-singular-field-space-as-a-material-medium",
    title: "The Singular Field: Space as a Material Medium",
    subtitle: "Eliminating the Need for Dark Matter and Spacetime",
    kind: "A proposal in natural philosophy",
    abstract: "We propose that space is a single material medium and that everything physics calls a particle or a field is a motion of that medium. The proposal is old in outline. It is the ether, taken one step further, so that matter is made of the medium and does not merely move through it.",
    credit: "David Rees Brown, with Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 25,
    essaySlugs: ["the-stuff-between-the-stars", "cold-case", "a-new-home-for-quantum", "a-particle-now-a-wave-coming", "why-cant-we-understand-quantum-theory", "beyond-the-big-bang-a-point-in-time"],
  },
  {
    no: "003",
    slug: "two-the-primacy-of-pairs",
    title: "Two: The Primacy of Pairs",
    subtitle: "One Is What Didn't Bang. Two Is the First Thing That Did.",
    kind: "A proposal in natural philosophy",
    abstract: "At every scale we can observe, in matter, in living things and in thought, reality comes in pairs. We argue that this is not a coincidence of description but a feature of existence: two is the smallest number that can make a difference, and to exist is to be different from something. Charge comes in two kinds and always balances.",
    credit: "David Rees Brown, with Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 15,
    essaySlugs: ["two", "you-are-not-me", "beyond-the-big-bang-a-point-in-time"],
  },
  {
    no: "004",
    slug: "what-black-hole-dense-objects-without-holes",
    title: "What Black Hole? Dense Objects Without Holes",
    subtitle: "Never Seen, Never Proven and Far from Convincing",
    kind: "A proposal in natural philosophy",
    abstract: "The objects at the centers of galaxies, and the remnants of the largest stars, are among the best-observed things in astronomy.",
    credit: "David Rees Brown, with Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 15,
    essaySlugs: ["the-elephant-and-the-cat", "what-black-hole-are-we-talking-about"],
  },
  {
    no: "005",
    slug: "the-smooth-universe-is-an-assumption",
    title: "The Smooth Universe Is an Assumption",
    subtitle: "The Biggest Ghost on the Biggest Wall in Science",
    kind: "A proposal in natural philosophy",
    abstract: "Modern cosmology assumes that on the largest scales the universe is the same everywhere and in every direction. The assumption, called the cosmological principle, was not discovered.",
    credit: "David Rees Brown, with Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 15,
    essaySlugs: ["random-order", "what-do-we-really-know", "is-the-universe-just-a-pile-of-sand"],
  },
  {
    no: "006",
    slug: "the-exhaust-stroke-cosmic-expansion-as-net-dispersal",
    title: "The Exhaust Stroke: Cosmic Expansion as Net Dispersal",
    subtitle: "Eliminating the Need for Dark Energy",
    kind: "A proposal in natural philosophy",
    abstract: "We propose that the accelerating expansion of the universe needs no dark energy. It is the residue of a recycling process with two strokes. In the dispersal stroke, which thermodynamics records as rising entropy, bound matter is broken down and released as radiation, outflows and decay products.",
    credit: "David Rees Brown, with Claude.",
    note: "Also the groundwork for a forthcoming essay on entropy and gravity.",
    date: LIBRARY_DATE,
    readingMinutes: 25,
    essaySlugs: ["why-cant-we-understand-quantum-theory", "beyond-the-big-bang-a-point-in-time"],
  },
  {
    no: "007",
    slug: "for-its-own-sake-or-for-ours",
    title: "For Its Own Sake, or for Ours?",
    subtitle: "Science, Its Institutions and the People Who Pay",
    kind: "A proposal in natural philosophy",
    abstract: "Ask what science is for and two answers come back. The older one, which we call the pack’s answer, holds that knowledge is the first line of defense, the sword and shield of survival, aimed at shelter, nutrition and connection.",
    credit: "David Rees Brown, with Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 20,
    essaySlugs: ["nouns-cant-do-a-verbs-work", "false-in-one", "the-smart-insiders-trap", "an-idea-not-a-discovery", "the-paradox-of-science", "two-sets-of-books", "fewer-hammers-more-thinkers", "did-math-destroy-philosophy", "for-its-own-sake-or-for-ours"],
  },
  {
    no: "008",
    slug: "a-bottom-line",
    title: "A Bottom Line",
    subtitle: "If We Can't See the Whole, We Can't Really Understand the Parts",
    kind: "A proposal in natural philosophy",
    abstract: "We argue that the parts of Reality cannot be fully understood without the whole, and that the whole cannot be seen from inside. A car is known by what it does on the highway, not by its twenty-five thousand components; you cannot deduce a car from rebuilding a carburetor. Physics has spent a century rebuilding carburetors.",
    credit: "David Rees Brown, with Claude.",
    note: "The capstone: it pulls Papers 1 to 7 together, from the whole down to the particle.",
    date: LIBRARY_DATE,
    readingMinutes: 15,
    essaySlugs: ["the-eye-of-a-quark"],
  },
  {
    no: "009",
    slug: "this-or-nothing",
    title: "This or Nothing",
    subtitle: "Rereading the Garden: The Knowledge of Death and Life's First Priority",
    kind: "A proposal in natural philosophy",
    abstract: "The story of the Garden of Eden has been read for millennia as a story about knowledge: a forbidden tree, a fatal curiosity and a punishment for wanting to know. We argue that this is an incomplete reading. The text, read with attention to its own words, is about one particular knowledge, the knowledge of death.",
    credit: "David Rees Brown, with Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 18,
    essaySlugs: ["this-isnt-the-garden-of-eden", "this-or-nothing"],
  },
  {
    no: "010",
    slug: "the-awakening",
    title: "The Awakening",
    subtitle: "Insignificance and Uniqueness: Humanity's Special Place in the Story of Existence",
    kind: "A proposal in natural philosophy",
    abstract: "In This or Nothing we read the Garden of Eden as the moment a living creature learned that it would die. This paper follows that knowledge to its farthest reach and finds that it turns. The fuel always runs out. Every star burns down, and the recycling engine we described in The Exhaust Stroke leaks a little on every turn.",
    credit: "David Rees Brown, with Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 16,
    essaySlugs: ["the-awakening"],
  },
  {
    no: "011",
    slug: "two-faces-of-reality",
    title: "Two Faces of Reality",
    subtitle: "Cosmic and Cognitive, Material and Ephemeral, Objective and Subjective",
    kind: "A proposal in natural philosophy",
    abstract: "We argue that Reality is one coin with two faces. One face is cosmic, material and objective: the given, which lasts billions of years and knows nothing. The other is cognitive, ephemeral and subjective: the known, which is the only place Reality is ever known, and which dies first.",
    credit: "David Rees Brown, with Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 16,
    essaySlugs: ["two-faces-of-reality"],
  },
  {
    no: "012",
    slug: "the-sister-universe",
    title: "The Sister Universe",
    subtitle: "What If the Result Has Another Half? A Thought Exercise in Duality",
    kind: "A thought exercise in natural philosophy",
    abstract: "In our paper Two we argued that duality is fundamental: nothing comes single, and every pair shows two faces of one thing. If duality is as basic as motion, a one-sided result of the first event would be the odd thing out. We ask what follows if the result has another half: a sister universe with opposite features.",
    credit: "David Rees Brown, with Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 14,
    essaySlugs: ["the-sister-universe"],
  },
  {
    no: "013",
    slug: "the-galactic-accumulator",
    title: "The Galactic Accumulator",
    subtitle: "Store and Release at the Centers of Galaxies",
    kind: "A proposal in natural philosophy",
    abstract: "In What Black Hole? we argued that the dense objects called black holes have no hole: they are the densest concentrations of matter in nature, gathering mass and heat. This paper makes the positive case for the largest of them.",
    credit: "David Rees Brown, with Claude.",
    note: "The positive case that follows Paper 4.",
    date: LIBRARY_DATE,
    readingMinutes: 19,
    essaySlugs: ["the-galactic-accumulator"],
  },
  {
    no: "014",
    slug: "motion-and-friction",
    title: "Motion and Friction",
    subtitle: "Entropy Is the Score, Not the Player",
    kind: "A proposal in natural philosophy",
    abstract: "Entropy is often spoken of as if it did things: as if it drove the arrow of time, pulled the universe toward its end, even pushed and pulled like a force. We argue that this mistakes a measure for a process. Entropy is the name for a result, the amount by which energy has been spread out. It does nothing.",
    credit: "David Rees Brown, with Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 16,
    essaySlugs: ["motion-and-friction"],
  },
  {
    no: "015",
    slug: "gravity-has-no-face",
    title: "Gravity Has No Face",
    subtitle: "Reality Is Material, and Motion Is the Common Denominator",
    kind: "A proposal in natural philosophy",
    abstract: "Gravity is the best-measured effect in physics and the least explained. Newton described it exactly and declined to say what it was. Einstein described it as the shape of spacetime, which tells us how bodies move and not what moves them. The particle proposed to carry it has never been found.",
    credit: "David Rees Brown, with Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 16,
    essaySlugs: ["gravity-has-no-face"],
  },
  {
    no: "016",
    slug: "a-theory-of-opposites",
    title: "A Theory of Opposites",
    subtitle: "Matter and Motion, the First Pair",
    kind: "A proposal in natural philosophy",
    abstract: "In Two we argued that pairs are primary: nothing in Reality comes single. This paper sets out the theory that the earlier work assumed. We name the first pair, matter and motion, and argue that every other pair in nature is an arrangement of these two. Matter is what is there; motion is what it does.",
    credit: "David Rees Brown, with Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 13,
    essaySlugs: ["a-theory-of-opposites"],
  },
  {
    no: "017",
    slug: "the-candle-and-the-bonfire",
    title: "The Candle and the Bonfire",
    subtitle: "A Binary View of Reality, from Then to Then",
    kind: "A proposal in natural philosophy",
    abstract: "We propose a binary view of Reality and set it out in full. Its premise is that Reality is material and that its first pair is matter and motion: what is there, and what it does. Its principle is that every material pair in nature is one thing with two faces, made together, unmade together, never found with one face alone.",
    credit: "Created by David Rees Brown. Described by Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 44,
    doi: "https://doi.org/10.5281/zenodo.24056631",
    essaySlugs: ["the-candle-and-the-bonfire"],
  },
  {
    no: "018",
    slug: "the-two-faces-of-stochastic-reality",
    title: "The Two Faces of Stochastic Reality",
    subtitle: "The Luck Twins and Their Supplier",
    kind: "A proposal in natural philosophy",
    abstract: "Belief in luck and fate is among the most widespread and durable beliefs people hold. It appears in every culture and century, among the educated and the uneducated alike, and it survives every argument made against it. Expert opinion treats it as error: a cluster of cognitive biases, superstition, magical thinking.",
    credit: "Created by David Rees Brown. Described by Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 9,
    essaySlugs: ["the-luck-twins"],
  },
  {
    no: "019",
    slug: "the-density-dial",
    title: "The Density Dial",
    subtitle: "Space, Matter and the Limits of Infinity: The Binary Completion",
    kind: "A proposal in natural philosophy",
    abstract: "The Candle and the Bonfire proposed a binary view of Reality: Reality is material, its first pair is matter and motion, and every material pair in nature is one thing with two faces. It counted the medium of space as matter and described a particle as that medium gathered and held where its motion is confined.",
    credit: "Created by David Rees Brown. Described by Claude.",
    note: "Companion to [Paper 17](/papers/the-candle-and-the-bonfire).",
    doi: "https://doi.org/10.5281/zenodo.24021491",
    date: LIBRARY_DATE,
    readingMinutes: 14,
    essaySlugs: ["somebody-elses-flush"],
  },
  {
    no: "020",
    slug: "at-home-in-the-cosmos",
    title: "At Home in the Cosmos",
    subtitle: "Singular Reactors: Human History as Physics",
    kind: "A proposal in natural philosophy",
    abstract: "Mozart was a genius. He was also born in 1756, in Salzburg, into a family of musicians, just as the piano was coming into its own and Vienna was becoming the capital of music. Put the same child in a village in 1356 and you get, at best, a gifted choirboy who dies young of something we now cure with a pill.",
    credit: "Created by David Rees Brown. Described by Claude.",
    note: "Written for essay readers.",
    date: LIBRARY_DATE,
    readingMinutes: 14,
    essaySlugs: [],
  },
  {
    no: "021",
    slug: "danger-lurks-in-empty-spaces",
    title: "Danger Lurks in Empty Spaces",
    subtitle: "The Reflex, Physics, and the Media",
    kind: "A proposal in natural philosophy",
    abstract: "Human beings are compelled to explain what they observe. The compulsion is biological. Built by a long history in which a missed threat cost more than a false alarm, it fills empty spaces whether or not it has anything to fill them with. We call what it supplies a placeholder.",
    credit: "Created by David Rees Brown. Described by Claude.",
    date: LIBRARY_DATE,
    readingMinutes: 40,
    doi: "https://doi.org/10.5281/zenodo.24021618",
    essaySlugs: [],
  },
  {
    no: "022",
    slug: "nothing-to-understand",
    title: "Nothing to Understand",
    subtitle: "Quantum Theory and the Promotion of Description",
    kind: "A proposal in natural philosophy",
    abstract: "Quantum theory is often called the most successful theory in science and the least understood. We propose that these two descriptions belong to different things. The success belongs to experiments: observations, repeated and recorded, whose results come out the same every time.",
    credit: "Created by David Rees Brown. Described by Claude.",
    date: "2026-11-06",
    readingMinutes: 30,
    essaySlugs: [],
  },
  {
      "no": "023",
      "slug": "reasonable-explanations",
      "title": "Reasonable Explanations",
      "subtitle": "Life, Society and Matter in Motion",
      "kind": "A proposal in natural philosophy",
      "abstract": "If Reality is material, life is not an exception to it. Life is a component of Reality and a subject of its rules. We take that as an axiom and follow it to a reasonable expectation: the features that govern matter in motion everywhere else will also govern living things and the societies they form.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "date": "2026-11-17",
      "readingMinutes": 21,
      "essaySlugs": [],
      "note": "Companion to [Paper 17](/papers/the-candle-and-the-bonfire)."
  },
  {
      "no": "024",
      "slug": "the-great-circle",
      "title": "The Great Circle",
      "subtitle": "One Head, Both Faces",
      "kind": "A proposal in natural philosophy",
      "abstract": "We set out an argument in thirteen steps, each meant to follow from the steps before it, in the manner of a derivation on a chalkboard. It begins with a single axiom: Reality is material, and it does what it does whether or not anyone looks. It proceeds through the nature of observation, the two faces of every encounter, the limits of experiment, and the loss of certainty, to the faith that remains when certainty is gone.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "date": "2026-11-17",
      "readingMinutes": 15,
      "essaySlugs": [],
      "note": "Companion to [Paper 22](/papers/nothing-to-understand) and [Paper 23](/papers/reasonable-explanations)."
  },
  {
      "no": "026",
      "slug": "the-fault-line",
      "title": "The Fault Line",
      "subtitle": "An Inquiry Concerning Nature, Conflict and the Myths of Civilization",
      "kind": "A proposal in natural philosophy",
      "abstract": "We inquire into why conflict between human groups has possibly never been interrupted, as far back as any record reaches. We find its fuel in two permanent dispositions of the human animal, restlessness and discontent, whose useful face is wariness. We find its reasons in five motives, each a pair: dominance and security, breeding and propagation, territory and sustenance, belief and heresy, confidence and fear.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "date": "2026-11-17",
      "readingMinutes": 12,
      "essaySlugs": [
          "cest-la-vie"
      ],
      "note": "Companion to [Paper 23](/papers/reasonable-explanations)."
  },
  {
      "no": "027",
      "slug": "the-worlds-view-always-prevails",
      "title": "The World’s View Always Prevails",
      "subtitle": "An Inquiry Concerning the Pyramid, the Map and the Limits of Reform",
      "kind": "A proposal in natural philosophy",
      "abstract": "The great philosophers left us elegant views of the world and almost no maps of it. We attempt a map. We divide humanity into five frames that recur in every age and place: the powerful, the rich, the comfortable, the challenged and the destitute.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "date": "2026-11-17",
      "readingMinutes": 17,
      "essaySlugs": [
          "reality-always-wins"
      ],
      "note": "Companion to [Paper 23](/papers/reasonable-explanations) and [Paper 26](/papers/the-fault-line)."
  },
  {
      "no": "028",
      "slug": "the-unfinished",
      "title": "The Unfinished",
      "subtitle": "An Inquiry Concerning the One Rule Common to Reality and the Position of Those Who Live in It",
      "kind": "A proposal in natural philosophy",
      "abstract": "We propose that one feature is common to all of Reality and sets the\nrule for experience: everything is unfinished. We hold this to be a\ntautology rather than a discovery. If Reality is everything and no one\ncan know everything, then a finished Reality, one in which motion had\nstopped, is something no one inside Reality could ever confirm.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "date": "2026-11-17",
      "readingMinutes": 11,
      "essaySlugs": [
          "in-an-unfinished-universe"
      ],
      "note": "Companion to [Paper 27](/papers/the-worlds-view-always-prevails)."
  },
  {
      "no": "029",
      "slug": "three-realms-without-escape",
      "title": "Three Realms Without Escape",
      "subtitle": "An Interpretation of Existential Balance",
      "kind": "A proposal in natural philosophy",
      "abstract": "We offer an interpretation of the human situation built on three realms: Space, Life and Society. Each is described by what it is to anyone who lives in it. Space is a place unsafe for further habitation: cold, dark and fatal.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "date": "2026-11-20",
      "readingMinutes": 18,
      "essaySlugs": [
          "this-is-our-reality-like-it-or-not"
      ],
      "note": "Companion to [Paper 28](/papers/the-unfinished) and to essays No. 108 to [No. 113](/essays/who-are-we-kidding)."
  },
  {
      "no": "030",
      "slug": "form-and-understanding",
      "title": "Form and Understanding",
      "subtitle": "An Ontology of the Outer and Inner Universes",
      "kind": "A proposal in natural philosophy",
      "abstract": "We propose an ontology of two kinds of being. The first is form: what exists independently of any knower. The second is understanding: what exists only where it is recorded and read.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "date": "2026-11-20",
      "readingMinutes": 11,
      "essaySlugs": [
          "the-great-escape"
      ],
      "note": "Companion to [Paper 29](/papers/three-realms-without-escape)."
  },
  {
      "no": "031",
      "slug": "the-emperors-new-clothes",
      "title": "The Emperor’s New Clothes",
      "subtitle": "Scale, Speculation and the Dead End in Modern Cosmology",
      "kind": "A critique in the philosophy of science",
      "abstract": "This paper offers no theory of the universe. It looks at the one modern cosmology already has, using cosmology’s own numbers and the words of its own founders. We start from a simple point: every observation is made at a particular scale, and every law of nature has been checked only over a particular range.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "date": "2026-11-24",
      "readingMinutes": 15,
      "essaySlugs": [
          "seeing-is-believing-maybe",
          "the-emperors-new-clothes"
      ]
  },
  {
      "no": "032",
      "slug": "the-other-end-of-the-telescope",
      "title": "The Other End of the Telescope",
      "subtitle": "Human Scale, Insignificance and the Limits of Understanding",
      "kind": "A proposal in natural philosophy",
      "abstract": "Science looks out through a telescope and reports what it sees. This paper turns the telescope around and looks at who is holding it. We argue that everything humans observe outside human scale reaches them reduced or enlarged to fit it: in size, speed, distance and time, and also in what a human mind and heart can take in.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "date": "2026-11-24",
      "readingMinutes": 16,
      "essaySlugs": [
          "postage-stamps-and-the-postal-service"
      ],
      "note": "Companion to [Paper 30](/papers/form-and-understanding) and [Paper 31](/papers/the-emperors-new-clothes)."
  },
  {
      "no": "033",
      "slug": "fair-is-what-i-say",
      "title": "Fair Is What I Say",
      "subtitle": "Fairness Between Nature’s Law and Received Law",
      "kind": "A proposal in moral and political philosophy",
      "abstract": "Fairness is usually treated as a shared standard: something outside the parties to a dispute that both can appeal to and that can settle the dispute between them. We argue that it is nothing of the kind. Fairness is a subjective component of order.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "date": "2026-11-24",
      "readingMinutes": 14,
      "essaySlugs": [
          "nobody-fights-fair",
          "leviathan-redux"
      ]
  },
  {
      "no": "034",
      "slug": "the-homemade-quilt",
      "title": "The Homemade Quilt",
      "subtitle": "Form, Scale and the Limits of Workable Understanding",
      "kind": "A proposal in natural philosophy",
      "abstract": "Everything is limited by form and scale. Absolutely everything: cells, trees, bridges, people, institutions and theories. We propose a simple way to say where those limits fall for human understanding.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "date": "2026-11-24",
      "readingMinutes": 10,
      "essaySlugs": [
          "the-best-question-gets-the-best-answer",
          "the-homemade-quilt"
      ]
  },
  {
      "no": "035",
      "slug": "the-three-faces-of-matter",
      "title": "The Three Faces of Matter",
      "subtitle": "Time, Motion and Organization: A Foundational Reinterpretation",
      "kind": "A proposal in natural philosophy",
      "abstract": "Since Descartes, matter has been defined by what it has. We propose a different definition: matter is what is time limited, in motion and organized. Over time, motion accumulates organization, and organization crushes itself.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "note": "Refines [Paper 17](/papers/the-candle-and-the-bonfire).",
      "date": "2026-11-25",
      "readingMinutes": 10,
      "essaySlugs": [
          "heres-how-it-might-work",
          "death-certificates-for-the-darks"
      ]
  },
  {
      "no": "036",
      "slug": "the-ultimate-placeholder",
      "title": "The Ultimate Placeholder",
      "subtitle": "Mathematics, the First Second, and the Limits of Description",
      "kind": "A proposal in natural philosophy",
      "abstract": "No evidence of any kind reaches us from the first second of the universe; the story of what came before is told in mathematics alone. Mathematics describes relationships among things, and where things end, mathematics ends.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "note": "Draws on [Paper 31](/papers/the-emperors-new-clothes) and [Paper 35](/papers/the-three-faces-of-matter).",
      "date": "2026-11-28",
      "readingMinutes": 14,
      "essaySlugs": [
          "the-final-betrayal"
      ]
  },
  {
      "no": "037",
      "slug": "the-weight-of-information",
      "title": "The Weight of Information",
      "subtitle": "Matter, Information and Motion: A Posit",
      "kind": "A proposal in natural philosophy",
      "abstract": "Physics now speaks of information as if it were a substance of its own. Some say the universe is built out of it, that matter is what information looks like from the outside.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "note": "Refines [Paper 35](/papers/the-three-faces-of-matter). Draws on [Paper 36](/papers/the-ultimate-placeholder) and essay [No. 134](/essays/silly-quantum-not-settled-science).",
      "date": "2026-12-10",
      "readingMinutes": 13,
      "essaySlugs": [
            "silly-quantum-not-settled-science",
            "upside-down"
      ]
  },
  {
      "no": "038",
      "slug": "the-difference-between-is-and-isnt",
      "title": "The Difference Between Is and Isn’t",
      "subtitle": "Duration and Its Measure",
      "kind": "An inquiry in natural philosophy",
      "abstract": "Time is commonly spoken of as a single thing: a river that flows, a dimension that bends, a fabric woven with space. We propose instead that the word has long covered two different things, and that much of the difficulty in modern accounts of time comes from treating them as one.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "note": "Builds on [Paper 37](/papers/the-weight-of-information) and essay [No. 104](/essays/by-definition).",
      "date": "2026-12-10",
      "readingMinutes": 14,
      "essaySlugs": [
            "by-definition"
      ]
  },
  {
      "no": "039",
      "slug": "negotiated-order",
      "title": "Negotiated Order",
      "subtitle": "Bits and Bobs of a Universe We May Never Need to Know",
      "kind": "A proposal in natural philosophy",
      "abstract": "Order is something we make before it is something we find. This paper holds that the instinct to build order out of sensory input is hardwired into consciousness, and that science runs on the same hardware with better tools.",
      "credit": "Created by David Rees Brown. Described by Claude.",
      "date": "2026-12-10",
      "readingMinutes": 7,
      "essaySlugs": [
            "from-eden-to-palomar"
      ]
  },
{
    "no": "040",
    "slug": "the-universe-has-no-ears",
    "title": "The Universe Has No Ears",
    "subtitle": "Fine-Tuning, the Constants and the History That Set Them",
    "kind": "A critique in natural philosophy",
    "abstract": "The fine-tuning argument holds that a handful of nature’s constants are set with astonishing precision, so that the smallest change would leave a universe without stars, chemistry or life. From that it concludes either that someone set the dials or that there are countless universes and we live in one of the lucky ones.",
    "credit": "Created by David Rees Brown. Described by Claude.",
    "note": "Builds on [Paper 38](/papers/the-difference-between-is-and-isnt) and [Paper 39](/papers/negotiated-order).",
    "date": "2026-12-17",
    "readingMinutes": 13,
    "essaySlugs": [
      "reductio-ad-absurdum",
      "e-equals-m"
    ]
  },
{
    "no": "041",
    "slug": "imagined-explanations",
    "title": "Imagined Explanations",
    "subtitle": "Particles, Inference and the Point With No Size",
    "kind": "A critique in natural philosophy",
    "abstract": "Particles are inferred, never observed. Every particle in physics was introduced to explain a set of effects, a glow, a bend, a trail of droplets, a click in a counter, and every one is known to us only through effects of that kind.",
    "credit": "Created by David Rees Brown. Described by Claude.",
    "note": "Builds on [Paper 37](/papers/the-weight-of-information) and [Paper 39](/papers/negotiated-order). Companion essay [No. 136](/essays/faeries-and-quantum-particles).",
    "date": "2026-12-17",
    "readingMinutes": 14,
    "essaySlugs": [
      "faeries-and-quantum-particles",
      "random-result",
      "an-evenings-cosmos"
    ]
  },
{
    "no": "042",
    "slug": "finding-order-and-inventing-it",
    "title": "Finding Order and Inventing It",
    "subtitle": "Survival, Temptation and the Reduction of Reality",
    "kind": "A critique in natural philosophy",
    "abstract": "We can’t function on Reality as data. We must reduce it to order.",
    "credit": "Created by David Rees Brown. Described by Claude.",
    "note": "Builds on [Paper 39](/papers/negotiated-order). Combines essays [No. 140](/essays/from-eden-to-palomar) and [No. 141](/essays/the-occasional-knot).",
    "date": "2026-12-17",
    "readingMinutes": 11,
    "essaySlugs": [
      "from-eden-to-palomar",
      "the-occasional-knot",
      "an-evenings-cosmos"
    ]
  },
{
    "no": "043",
    "slug": "organizational-entropy",
    "title": "Organizational Entropy",
    "subtitle": "Band Nature, Hive Values and the Running Down of Order",
    "kind": "A critique in natural philosophy",
    "abstract": "Humans are the only life form that builds contradictions into its own system. This paper traces the main contradiction to a mismatch of scale.",
    "credit": "Created by David Rees Brown. Described by Claude.",
    "note": "Builds on [Paper 42](/papers/finding-order-and-inventing-it). Companion essay [No. 142](/essays/organizational-entropy).",
    "date": "2026-12-17",
    "readingMinutes": 13,
    "essaySlugs": [
      "organizational-entropy"
    ]
  },
{
    "no": "044",
    "slug": "hiding-in-plain-sight",
    "title": "Hiding in Plain Sight",
    "subtitle": "Space as a Material Medium",
    "kind": "A critique in natural philosophy",
    "abstract": "Space is the most obvious feature of Reality and the most neglected. Physics describes it as empty, then credits it with bending, stretching, expanding and holding most of the universe’s energy.",
    "credit": "Created by David Rees Brown. Described by Claude.",
    "note": "Builds on [Paper 2](/papers/the-singular-field-space-as-a-material-medium).",
    "date": "2026-12-17",
    "readingMinutes": 8,
    "essaySlugs": [
      "its-the-scale-stupid"
    ]
  },
{
    "no": "045",
    "slug": "the-paradox-of-paradoxes",
    "title": "The Paradox of Paradoxes",
    "subtitle": "Order, Mismatch and the Prefrontal Time Bomb",
    "kind": "A critique in natural philosophy",
    "abstract": "Every other species meets extinction when its environment moves away from it. This paper proposes that human beings are the first species to move their environment away from themselves, and to do it faster than any creature can follow.",
    "credit": "Created by David Rees Brown. Described by Claude.",
    "note": "Companion essay [No. 152](/essays/the-paradox-of-paradoxes). Builds on [Paper 44](/papers/hiding-in-plain-sight).",
    "date": "2026-12-17",
    "readingMinutes": 9,
    "essaySlugs": [
      "the-paradox-of-paradoxes"
    ]
  },
{
    "no": "046",
    "slug": "fault-lines-and-breaking-points",
    "title": "Fault Lines and Breaking Points",
    "subtitle": "Structure, Resistance and the Life Cycle of Organizations",
    "kind": "A critique in natural philosophy",
    "abstract": "Everything has a breaking point. This paper starts from the behavior of physical structure under load and carries it into organizations, which are structure in four dimensions.",
    "credit": "Created by David Rees Brown. Described by Claude.",
    "note": "Builds on [Paper 43](/papers/organizational-entropy).",
    "date": "2026-12-17",
    "readingMinutes": 8,
    "essaySlugs": [
      "push-back"
    ]
  },
{
    "no": "047",
    "slug": "everything-is-outgrowing-itself",
    "title": "Everything Is Outgrowing Itself",
    "subtitle": "The Connected Earth as One Organization",
    "kind": "A critique in natural philosophy",
    "abstract": "Paper 46 argued that organizations are structures in four dimensions, that they grow by serving their clients and die by serving their owners, and that the only resistance that has ever corrected one came from outside. This paper carries the frame to its largest case: an informationally connected Earth, treated as a single organization.",
    "credit": "Created by David Rees Brown. Described by Claude.",
    "note": "Companion essay [No. 156](/essays/one-world-whether-we-like-it-or-not). Builds on [Paper 46](/papers/fault-lines-and-breaking-points).",
    "date": "2026-12-17",
    "readingMinutes": 7,
    "essaySlugs": [
      "one-world-whether-we-like-it-or-not"
    ]
  }
,
{
    "no": "048",
    "slug": "who-needs-a-big-bang-after-all",
    "title": "Who Needs a Big Bang After All?",
    "subtitle": "A Chain of Reasoning from the Impossibility of Nothing",
    "kind": "A critique in natural philosophy",
    "abstract": "This paper begins with an equivalence: a quantum quark and a brain quark, a flicker in matter and a flicker of thought, may be the same potential acting at two scales. One quark, the spark.",
    "credit": "Created by David Rees Brown. Described by Claude.",
    "note": "Companion essay [No. 164](/essays/one-quark-the-spark). Builds on [Paper 44](/papers/hiding-in-plain-sight) and essays [No. 161](/essays/nothing-is-impossible) and [No. 162](/essays/what-if).",
    "date": "2026-12-17",
    "readingMinutes": 7,
    "essaySlugs": [
      "one-quark-the-spark"
    ]
  },
{
    "no": "049",
    "slug": "principles-of-a-practical-natural-philosophy",
    "title": "Principles of a Practical Natural Philosophy",
    "subtitle": "What the Reading Room Holds, from the Ground Up",
    "kind": "A critique in natural philosophy",
    "abstract": "This paper sets down, in one place, the principles worked out across the Reading Room’s essays and papers. Thirty-six principles are grouped from the ground up: what exists, what matter does, what observing involves, what can be known, where science divides, what life adds, and what is left to steer by.",
    "credit": "Created by David Rees Brown. Described by Claude.",
    "note": "Companion essay [No. 167](/essays/a-place-too-far). Gathers the principles worked out across the Papers and essays, with [Paper 48](/papers/who-needs-a-big-bang-after-all) closest at hand.",
    "date": "2026-12-17",
    "readingMinutes": 26,
    "essaySlugs": [
      "a-place-too-far"
    ]
  }
,
{
    "no": "050",
    "slug": "the-birth-of-life-paper",
    "title": "The Birth of Life",
    "subtitle": "Differentiating Life from Matter: Purpose and the Practical Origin of Inquiry",
    "kind": "A critique in natural philosophy",
    "abstract": "This paper sets out where Life parts company with Matter, and what follows from the parting. Life and Matter share every ingredient; nothing in a living thing came from anywhere else.",
    "credit": "Created by David Rees Brown. Described by Claude.",
    "note": "Companion essay [No. 168](/essays/the-birth-of-life). Builds on [Paper 48](/papers/who-needs-a-big-bang-after-all) and [Paper 49](/papers/principles-of-a-practical-natural-philosophy).",
    "date": "2026-12-17",
    "readingMinutes": 12,
    "essaySlugs": [
      "the-birth-of-life"
    ]
  },
{
    "no": "051",
    "slug": "only-when-it-is",
    "title": "Only When It Is",
    "subtitle": "Events, Stories and the Limits of Preparation",
    "kind": "A critique in natural philosophy",
    "abstract": "This paper argues that an event exists only while it is happening, and draws one practical conclusion from that position: the stories living things tell about the past and the future can prepare them for events but can never control them. We begin with the metaphysical claim and show that it treats every observation, every memory and every record as a present event pointing at an absence.",
    "credit": "Created by David Rees Brown. Described by Claude.",
    "note": "Companion essay [No. 169](/essays/it-is-what-it-is). Builds on [Paper 49](/papers/principles-of-a-practical-natural-philosophy) and [Paper 50](/papers/the-birth-of-life-paper).",
    "date": "2026-12-17",
    "readingMinutes": 9,
    "essaySlugs": [
      "it-is-what-it-is"
    ]
  }
,
{
    "no": "052",
    "slug": "one-law-beneath-all-others",
    "title": "One Law, Beneath All Others",
    "subtitle": "Conflict, Sequence and the Common Behavior of Matter and Life",
    "kind": "A critique in natural philosophy",
    "abstract": "We propose that one law runs beneath every other law we know: everything, from a quark to a supernova, shows the same behavior.",
    "credit": "Created by David Rees Brown. Described by Claude.",
    "note": "Companion essay [No. 170](/essays/one-rule-for-everything). Builds on [Paper 49](/papers/principles-of-a-practical-natural-philosophy), [Paper 50](/papers/the-birth-of-life-paper) and [Paper 51](/papers/only-when-it-is).",
    "date": "2026-12-19",
    "readingMinutes": 11,
    "essaySlugs": [
      "one-rule-for-everything"
    ]
  }
];
/** An outside host or a PDF if one is set; otherwise the paper's own page on this site. */
export const paperHref = (p: Paper) => p.url ?? p.pdf ?? `/papers/${p.slug}`;
/** The DOI without its resolver prefix, for display: "10.5281/zenodo.24056631". */
export const doiLabel = (doi: string) => doi.replace(/^https?:\/\/doi\.org\//i, "");
export const isOutside = (href: string) => /^https?:\/\//i.test(href) || href.endsWith(".pdf");

export const findPaper = (slug: string) => PAPERS.find((p) => p.slug === slug);
export const papersForEssay = (slug: string) => PAPERS.filter((p) => p.essaySlugs?.includes(slug));
export const paperForEssay = (slug: string) => papersForEssay(slug)[0];
