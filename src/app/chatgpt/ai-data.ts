import { FIG } from "./ai-figures";
import { SITE } from "./site-figures";
import { CITED } from "./cited-figures";

/* ==========================================================================
   CHATGPT REPORT  ·  NYC Dental Smiles  ·  /chatgpt
   --------------------------------------------------------------------------
   Every sentence on the page lives here; every number comes from
   ai-figures.ts (generated, never edited by hand). page.tsx in this folder
   holds the structure and styling; the logo is ../review/brand.ts.

   WHAT IT IS. Yoast AI Brand Insights asks ChatGPT the same 5 questions about
   Manhattan dentists every Tuesday and keeps each full answer, the web
   searches ChatGPT ran and every source it cited. This report reads all 58
   weekly readings (October 21, 2025 to December 1, 2026; none on October 28,
   2025): 290 answers. Reader: Dr. Edgard El Chaar.

   THE STORY. The hero's path row follows how ChatGPT builds an answer:
     01 The questions        what each question brings back (list or advice)
     02 What it looks up     the searches it runs before answering
     03 What it reads        the sources it cites
     04 Who it names         the practices, by question and by week
     05 Why                  what it says about the practices it names
   then the patterns that get a practice named and the practice websites
   ChatGPT cites, then the NYC Dental Smiles sections together (where the
   practice stands, the site work, then what to build), and how the report
   is built.
   Order set by Walter, December 14.

   COUNTING RULES
     named     a practice is named when its name appears in the answer text
               (Yoast's list of brands, checked against the text). Name
               variants are merged; a practice counts once per answer
     sources   every citation, grouped by website domain into 6 kinds
     reasons   the passage next to each name (its line, plus the lines under
               it up to the next practice), checked for 9 kinds of reason

   CLIENT AND INTERNAL. NEXT_PUBLIC_REPORT_VARIANT=internal adds Next moves,
   Data notes and the internal notes in the hero and chapter 06. The client
   build says NYC Dental Smiles has "not been named yet" and does not discuss
   Yoast's own "Found" flags (56 of 290, none of them a real mention: see
   NOTES); its FAQ explains the counting rule in neutral terms.

   NYC DENTAL SMILES FACTS (chapter 06) are from nycdentalsmiles.com as read
   on November 17, 2026 for the Manhattan guide (claude/nycds/manhattan-guide).
   The reviews row uses the Google rating shown on Home and About (5.0,
   370 reviews), read December 8, 2026.
   ========================================================================== */

type Variant = "client" | "internal";
export const VARIANT: Variant =
  process.env.NEXT_PUBLIC_REPORT_VARIANT === "internal" ? "internal" : "client";
export const IS_INTERNAL: boolean = VARIANT === "internal";
const pick = <T,>(internal: T, client: T): T => (IS_INTERNAL ? internal : client);

type SectionDef = { id: string; label: string; internalOnly?: boolean };
export const ALL_SECTIONS: SectionDef[] = [
  { id: "flow", label: "Flow" },
  { id: "questions", label: "Questions" },
  { id: "searches", label: "Searches" },
  { id: "sources", label: "Sources" },
  { id: "names", label: "Who it names" },
  { id: "reasons", label: "Why" },
  { id: "learned", label: "What gets a practice named" },
  { id: "cited", label: "Cited sites" },
  { id: "nycds", label: "NYC Dental Smiles" },
  { id: "site", label: "Site work" },
  { id: "build", label: "What to build" },
  { id: "moves", label: "Next moves", internalOnly: true },
  { id: "notes", label: "Data notes", internalOnly: true },
  { id: "detail", label: "About" },
];
export const NAV = ALL_SECTIONS.filter((x) => IS_INTERNAL || !x.internalOnly);
export const has = (id: string) => NAV.some((n) => n.id === id);

export { FIG, SITE, CITED };

/* ---------- formatting ---------- */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const longDate = (d: string) => `${MONTHS[Number(d.slice(5, 7)) - 1]} ${Number(d.slice(8, 10))}, ${d.slice(0, 4)}`;
export const shortDate = (d: string) => `${MONTHS[Number(d.slice(5, 7)) - 1].slice(0, 3)} ${Number(d.slice(8, 10))}, ${d.slice(0, 4)}`;
export const monthName = (m: string) => MONTHS[Number(m.slice(5, 7)) - 1];
export const fmt = (v: number) => v.toLocaleString("en-US");
export const pct = (v: number, d = 0) => `${(v * 100).toFixed(d)}%`;
const share = (a: number, b: number) => pct(a / b);

/* ---------- derived figures used in the words ---------- */
const T = FIG.totals;
const N = FIG.nycds;
const q = (id: string) => FIG.questions.find((x) => x.id === id)!;
const LIST = ["best", "modern", "rated"].map(q);
const listAnswers = LIST.length * FIG.weeks;
const listNamed = LIST.reduce((s, x) => s + x.withPractices, 0);
const listPer = (LIST.reduce((s, x) => s + x.practicesPerAnswer, 0) / LIST.length).toFixed(1);
const once = FIG.tail.find((t) => t.label === "1")!.practices;
const reason = (id: string) => FIG.reasons.reasons.find((r) => r.id === id)!;
const kind = (id: string) => FIG.sourceKinds.find((k) => k.id === id)!;
const search = (id: string) => FIG.searchKinds.find((k) => k.id === id)!;
const term = (t: string) => FIG.topTerms.find((x) => x.term === t)!.times;
const zocdoc = FIG.topSites.find((s) => s.domain === "zocdoc.com")!;
const adaDir = FIG.topSites.find((s) => s.domain === "findadentist.ada.org")!;
const license = FIG.topSites.find((s) => s.domain === "op.nysed.gov")!;
const centre = FIG.leaders.find((l) => l.name === "Centre Dental NYC")!;
const cityspire = FIG.leaders.find((l) => l.name === "CitySpire Dental")!;
const ADA = term("american dental association find-a-dentist directory");
const YELP = term("yelp best dentists manhattan ny");
const SEARCH_FROM = longDate(T.searchStart);
const NYMAG = term("new york magazine best dentists manhattan");
const practicesShare = FIG.namedMix.find((m) => m.label === "Dental practices")!.share;
/* the practice websites ChatGPT cites (cited-figures.ts) */
const CT = CITED.totals;
const ptype = (id: string) => CITED.pageTypes.find((k) => k.id === id)!;
const qshare = (q: string, k: string) => (CITED.byQuestion.find((b) => b.id === q)!.shares as Record<string, number>)[k] ?? 0;
const lead = (d: string) => CITED.leaders.find((l) => l.domain === d)!;
const L209 = lead("209nycdental.com"), LWV = lead("westvillagedentalstudio.com"), LKOP = lead("koppelmandental.com"), LCDN = lead("centredentalnyc.com");
const SW = CITED.sweep;
/* Google reviews today: Google's own total across the 3 Business Profiles, read Dec 11 (Plaza District 308,
   Lenox Hill 61, Murray Hill 7). It is the figure the rating line on Home and About shows: since Dec 11 a
   WPCode snippet refreshes that line once a day from the Places API. The reviews widget showed 374 the
   same day. The homepage markup carries no review count (aggregateRating removed Dec 11). */
const GREV = 376, GREV_ON = "December 11";
/* Visits from ChatGPT to nycdentalsmiles.com, 2026 to date: GA4, all countries, January 1 to December 13
   (review pull for November, weekly pulls since; matches Walter's Looker Studio table read December 14).
   chatgpt.com tagged ai-assistant 10, referral 5, (not set) 1. By month, January to December; December
   runs through the 13th. */
const GPT_MONTHS = [1, 1, 1, 1, 2, 1, 3, 4, 2, 0, 0, 0] as const;
const GPT_VISITS = GPT_MONTHS.reduce((a: number, b: number) => a + b, 0);
/* Where those visits landed (scripts/chatgpt-visits.mjs, run December 14): homepage 6; /about/ 2,
   /ourdoctors/ 1, /locations/ 1; /cosmetic-dentistry/ 1 (January), /comprehensive-care/ 1 (September);
   landing page (not set) 4, sessions with no page view recorded. */
const GPT_LANDED = [
  { k: "Homepage", v: 6 },
  { k: "About, Our Doctors, Locations", v: 4 },
  { k: "Treatment pages", sub: "Cosmetic Dentistry, Comprehensive Care", v: 2 },
  { k: "Page not recorded", v: 4, other: true },
];
if (GPT_LANDED.reduce((a, x) => a + x.v, 0) !== GPT_VISITS) throw new Error("ChatGPT landing pages do not add up to the visits");

export const QUESTION_LABEL: Record<string, string> = {
  best: "Best practices",
  rated: "Top-rated services",
  modern: "Most modern treatments",
  tech: "High-tech dentist",
  cosmetic: "Cosmetic dentist",
};

export const MODEL_LABEL = (m: string) => (m ? m : "Not reported");

/* ---------- the report ---------- */
export const AI = {
  client: "NYC Dental Smiles",
  studio: "Figment Creative",
  reader: "Dr. Edgard El Chaar",
  period: `${longDate(FIG.first)} to ${longDate(FIG.last)}`,

  hero: {
    kicker: `${FIG.weeks} weekly ChatGPT readings, ${longDate(FIG.first)} to ${longDate(FIG.last)}`,
    headline: "How ChatGPT chooses the Manhattan dentists it recommends",
    deck: `Each week, ChatGPT gets the same 5 questions a patient might ask about finding a dentist in Manhattan. We read all ${T.answers} answers: what it searched, what it read, who it named and what it said about them.`,
    meta: `Prepared for Dr. Edgard El Chaar. Read ${FIG.readOn}. 1 answer per question each week. ChatGPT’s searches are on record from ${SEARCH_FROM}.`,
    go: "Where NYC Dental Smiles stands",
    go2: "The work on the site",
    internalNote: `Internal build. Yoast’s dashboard marks NYC Dental Smiles as found in ${N.yoastFound} of these ${T.answers} answers; none of them names the practice (Data notes). The client build says “not named yet” and leaves the tracking-tool detail out, apart from one neutral FAQ.`,
  },


  /* The flow chart under the hero (Walter, Dec 11: "draw a visual of this whole exchange in the
     style of a CRM flow chart"). Color shows who acts at each step; the dashed outline marks the
     sites NYC Dental Smiles can act on. Every figure is read from FIG. */
  flow: {
    title: "From question to answer",
    lede: `What ChatGPT does with each question, and how often it takes each path across ${T.answers} answers. Color shows who acts at each step.`,
    legendTitle: "Who acts at each step",
    legend: [
      { role: "ask", label: "The question" },
      { role: "gpt", label: "ChatGPT" },
      { role: "dec", label: "A decision ChatGPT makes" },
      { role: "web", label: "The websites it reads" },
      { role: "out", label: "The answer" },
      { role: "act", label: "Where NYC Dental Smiles can act" },
    ],
    ask: { t: "A question a patient might ask", s: `The same 5 every week: ${T.answers} answers` },
    d1: "Search the web first?",
    yes1: `Yes · ${share(T.searched, T.searchBase)}`,
    no1: `No · ${share(T.searchBase - T.searched, T.searchBase)}: answers from what it already knows`,
    search: { t: "Searches the web", s: `About ${T.searchesPerSearchingAnswer} searches each time: review sites, “best dentist” lists, faculty practices, directories` },
    reads: "Reads what it finds",
    web: { t: `The websites it reads: ${fmt(T.citations)} sources from ${T.sites} websites`, act: "Where NYC Dental Smiles can act" },
    sites: [
      { id: "other", label: "News, products and other", v: pct(kind("news").share + kind("brands").share) },
      { id: "schools", label: "Dental schools and hospitals", v: pct(kind("schools").share) },
      { id: "assoc", label: "Associations, licensing and government", v: pct(kind("assoc").share) },
      { id: "dirs", label: "Directories and review sites", v: pct(kind("dirs").share), act: true },
      { id: "practices", label: "Practice websites", v: pct(kind("practices").share), act: true },
    ],
    describes: ["Describes each practice", "from its own website"],
    d2: "Does the question ask for practices?",
    yes2: "Yes",
    no2: "No",
    names: { t: "Names about 5 practices, with reasons", s: `${listNamed} of ${listAnswers} answers to the 3 list questions. Reasons: location ${pct(reason("location").share)}, treatments ${pct(reason("services").share)}, technology ${pct(reason("tech").share)} of mentions` },
    checklist: { t: "Gives a checklist instead", s: `Cosmetic: no practice named in ${FIG.weeks} weeks. High-tech: practices named in ${q("tech").withPractices} of ${FIG.weeks}` },
    toList: "A list with reasons",
    toCheck: "A checklist",
    answer: { t: "The answer a patient reads", s: `${T.practicesNamed} practices named in ${FIG.weeks} weeks, ${once} of them only once` },
    /* the motion and the hover cards (Walter, Dec 11): the chart plays 3 paths in turn, and each step opens a card with more detail */
    motion: {
      pause: "Pause",
      play: "Resume",
      hint: "Hover over a step for details.",
      modesLabel: "Play",
      modes: ["All 3", "List questions", "Cosmetic and high-tech", "Skips the search"],
      /* the flyout on each Play button (Walter, Dec 11) */
      tips: [
        { t: "All 3 paths", b: "Plays each path in turn, then starts over." },
        { t: "List questions", b: `Questions that ask ChatGPT to name practices. It named practices in ${listNamed} of ${listAnswers} answers, about 5 each.`, h: "The 3 list questions", ex: [q("best").q, q("modern").q, q("rated").q] },
        { t: "Cosmetic and high-tech", b: "Questions about what to look for in a dentist. ChatGPT usually answers with a checklist instead of names.", h: "The 2 questions", ex: [q("cosmetic").q, q("tech").q], f: `Practices named: cosmetic in ${q("cosmetic").withPractices} of ${FIG.weeks} weeks, high-tech in ${q("tech").withPractices}.` },
        { t: "Skips the search", b: `In ${T.searchBase - T.searched} of ${T.searchBase} answers (${share(T.searchBase - T.searched, T.searchBase)}), ChatGPT answered from what it already knows, without searching the web.`, f: `Most were the cosmetic question: it skipped the search in ${q("cosmetic").searchWeeks - q("cosmetic").searched} of ${q("cosmetic").searchWeeks} weeks.` },
      ] as { t: string; b: string; h?: string; ex?: string[]; f?: string }[],
      runs: [
        { n: "1 of 3", t: "The 3 list questions: it searches, reads, then names about 5 practices with reasons." },
        { n: "2 of 3", t: "The cosmetic and high-tech questions: it usually gives a checklist instead of a list." },
        { n: "3 of 3", t: `${share(T.searchBase - T.searched, T.searchBase)} of answers skip the search: ChatGPT answers from what it already knows.` },
      ],
    },
    cards: {
      ask: {
        t: "The 5 questions",
        s: `Asked the same way every week since ${shortDate(FIG.first)}`,
        groups: [{ rows: FIG.questions.map((x) => ({ l: x.q })) }],
        f: `1 answer per question each week: ${T.answers} answers in ${FIG.weeks} weeks.`,
      },
      d1: {
        t: "Search the web first?",
        s: `Weeks it searched first, of the ${T.searchWeeks} weeks on record`,
        groups: [{ rows: [...FIG.questions].sort((a, b) => b.searched - a.searched).map((x) => ({ l: QUESTION_LABEL[x.id], v: `${x.searched} of ${x.searchWeeks}` })) }],
        f: `${T.searched} of ${T.searchBase} answers in all (${share(T.searched, T.searchBase)}), on record since ${shortDate(T.searchStart)}.`,
      },
      search: {
        t: "What it searches for",
        s: `Share of the ${T.searched} answers that searched first`,
        groups: [{ rows: FIG.searchKinds.slice(0, 6).map((k) => ({ l: k.label, v: pct(k.share) })) }],
        f: `About ${T.searchesPerSearchingAnswer} searches each time.`,
      },
      other: {
        t: "News, products and other",
        s: `${pct(kind("news").share + kind("brands").share)} of all ${fmt(T.citations)} citations`,
        groups: [{ rows: [kind("news"), kind("brands")].map((k) => ({ l: k.label, v: `${k.citations} citations` })) }],
      },
      schools: {
        t: kind("schools").label,
        s: `${pct(kind("schools").share)} of all citations, in ${kind("schools").answers} answers`,
        groups: [{ h: "Cited most", rows: FIG.topSites.filter((x) => x.kind === "schools").slice(0, 3).map((x) => ({ l: x.domain, v: `${x.citations} citations` })) }],
      },
      assoc: {
        t: kind("assoc").label,
        s: `${pct(kind("assoc").share)} of all citations, in ${kind("assoc").answers} answers`,
        groups: [{ h: "Cited most", rows: FIG.topSites.filter((x) => x.kind === "assoc").slice(0, 3).map((x) => ({ l: x.domain, v: `${x.citations} citations` })) }],
      },
      dirs: {
        t: kind("dirs").label,
        s: `${pct(kind("dirs").share)} of all citations, in ${kind("dirs").answers} answers`,
        groups: [{ h: "Cited most", rows: FIG.topSites.filter((x) => x.kind === "dirs").slice(0, 3).map((x) => ({ l: x.domain, v: `${x.citations} citations` })) }],
        f: `With practice websites, the 2 groups a practice can update hold ${share(kind("practices").citations + kind("dirs").citations, T.citations)} of all citations.`,
      },
      practices: {
        t: kind("practices").label,
        s: `${pct(kind("practices").share)} of all citations: ${T.practiceSites} websites, in ${kind("practices").answers} answers`,
        groups: [{ h: "Cited most", rows: FIG.topSites.filter((x) => x.kind === "practices").slice(0, 3).map((x) => ({ l: x.domain, v: `${x.citations} citations` })) }],
        f: `${pct(ptype("home").share)} of these citations link to a homepage. With directories and review sites, the 2 groups a practice can update hold ${share(kind("practices").citations + kind("dirs").citations, T.citations)} of all citations.`,
      },
      d2: {
        t: "Does the question ask for practices?",
        s: `Weeks the answer named at least 1 practice, of ${FIG.weeks}`,
        groups: [
          { h: "Yes: a list of practices", rows: [...LIST].sort((a, b) => b.withPractices - a.withPractices).map((x) => ({ l: QUESTION_LABEL[x.id], v: `${x.withPractices} of ${FIG.weeks}` })) },
          { h: "No: a checklist", rows: [q("tech"), q("cosmetic")].map((x) => ({ l: QUESTION_LABEL[x.id], v: `${x.withPractices} of ${FIG.weeks}` })) },
        ],
      },
      names: {
        t: "Who it names",
        s: `About 5 practices per list answer, each with a line or two about it`,
        groups: [
          { h: "Named most often", rows: FIG.leaders.slice(0, 4).map((l) => ({ l: l.name, v: `${l.answers} answers` })) },
          { h: "What it says about them, share of mentions", rows: FIG.reasons.reasons.slice(0, 4).map((r) => ({ l: r.label, v: pct(r.share) })) },
        ],
      },
      check: {
        t: "The checklist",
        s: `From the ${shortDate(FIG.excerpt.week)} answer to the cosmetic question`,
        groups: [{ rows: [0, 2, 3, 4].map((i) => ({ l: FIG.excerpt.cosmetic[i] })) }],
      },
      answer: {
        t: "How often each practice was named",
        s: `${T.practicesNamed} practices in ${FIG.weeks} weeks`,
        groups: [{ rows: FIG.tail.map((x) => ({ l: x.label === "1" ? "Once" : x.label.includes("more") ? x.label.replace(" or more", " times or more") : `${x.label.replace("–", " to ")} times`, v: `${x.practices} practices` })) }],
        f: `The 10 most named hold ${pct(T.top10share)} of all mentions.`,
      },
    } as Record<string, { t: string; s?: string; groups: { h?: string; rows: { l: string; v?: string }[] }[]; f?: string }>,
    listLabel: "Show as a list",
    steps: [
      { role: "ask", tag: "The question", t: "A question a patient might ask", b: `The same 5 questions every week: ${T.answers} answers.` },
      { role: "dec", tag: "ChatGPT decides", t: "Search the web first?", b: `Yes in ${share(T.searched, T.searchBase)} of answers (${T.searched} of ${T.searchBase} since ${shortDate(T.searchStart)}): it runs about ${T.searchesPerSearchingAnswer} searches each time, for review sites, “best dentist” lists, faculty practices and directories. No in ${share(T.searchBase - T.searched, T.searchBase)}: it answers from what it already knows.` },
      { role: "web", tag: "The websites it reads", t: `${fmt(T.citations)} sources from ${T.sites} websites`, b: `Practice websites ${pct(kind("practices").share)}, associations, licensing and government ${pct(kind("assoc").share)}, directories and review sites ${pct(kind("dirs").share)}, dental schools and hospitals ${pct(kind("schools").share)}, news, products and other ${pct(kind("news").share + kind("brands").share)}. NYC Dental Smiles can act on 2 of these: its own website and its listings.` },
      { role: "dec", tag: "ChatGPT decides", t: "Does the question ask for practices?", b: `Yes for best practices, modern treatments and top-rated services: it names about 5 practices, with reasons, in ${listNamed} of ${listAnswers} answers. It describes each one from the practice’s own website. The reasons: location (${pct(reason("location").share)} of mentions), treatments (${pct(reason("services").share)}) and technology (${pct(reason("tech").share)}). No for the cosmetic and high-tech questions: it gives a checklist (cosmetic: no practice named in ${FIG.weeks} weeks; high-tech: practices named in ${q("tech").withPractices} of ${FIG.weeks}).` },
      { role: "out", tag: "The answer", t: "The answer a patient reads", b: `${T.practicesNamed} practices named in ${FIG.weeks} weeks, ${once} of them only once.` },
    ],
  },

  pathTitle: "How ChatGPT builds an answer",
  path: [
    { step: "Asked", v: fmt(T.answers), label: "answers read", sub: `5 questions a week for ${FIG.weeks} weeks`, href: "#questions" },
    { step: "Looked up", v: share(T.searched, T.searchBase), label: "of its answers started with a web search", sub: `${T.searched} of ${T.searchBase} answers since ${shortDate(T.searchStart)}`, href: "#searches" },
    { step: "Read", v: pct(kind("practices").share), label: "of its sources were practice websites", sub: `The largest group: ${fmt(kind("practices").citations)} of ${fmt(T.citations)} citations`, href: "#sources" },
    { step: "Named", v: fmt(T.practicesNamed), label: "practices named", sub: `${once} of them only once`, href: "#names" },
    { step: "Explained", v: pct(reason("location").share), label: "of mentions say where the practice is", sub: `Then its treatments (${pct(reason("services").share)}) and technology (${pct(reason("tech").share)})`, href: "#reasons" },
  ],

  questions: {
    n: "01",
    title: "The questions",
    b: "The list answers are where ChatGPT recommends practices. The checklists tell patients what to look for.",
    pts: [
      `Best practices, modern treatments and top-rated services: practices named in ${listNamed} of ${listAnswers} answers, about 5 each`,
      `Cosmetic: a checklist, with no practice named in ${FIG.weeks} weeks`,
      `High-tech: practices named in ${q("tech").withPractices} of ${FIG.weeks} weeks`,
    ],
    cards: [
      { k: "Answers read", v: fmt(T.answers), c: `5 questions a week for ${FIG.weeks} weeks` },
      { k: "Answers that named practices", v: share(listNamed, listAnswers), c: `${listNamed} of ${listAnswers} answers to the 3 list questions` },
      { k: "Practices in a list answer", v: String(Math.round(Number(listPer))), c: "on average" },
      { k: "Cosmetic answers that named a practice", v: "0", c: "It gives a checklist instead" },
    ],
    profile: {
      title: "What each question brings back",
      sub: `${FIG.weeks} weekly answers to each question`,
      cols: ["Weeks it named practices", "Practices per answer", "Sources per answer"],
      note: "Both averages count every week, including weeks with none, rounded to whole numbers. The table view has 1 decimal. Hover or tap a sources figure to see the sites ChatGPT cited most for that question.",
      pop: {
        title: "The sites it cited most for this question",
        sub: (citations: number, sites: number) => `${fmt(citations)} citations from ${sites} websites in ${FIG.weeks} weeks. Weeks each site was cited:`,
        foot: (practiceShare: number) => `${pct(practiceShare)} of this question’s citations went to practice websites.`,
        tableCol: "Sites cited most",
      },
    },
    excerpt: {
      title: `2 answers from ${longDate(FIG.excerpt.week)}`,
      list: { tag: "A list", q: q("best").q, intro: "Its first 4 picks, as it wrote them", cols: ["Practice", "Where", "Best for"] },
      check: { tag: "A checklist", q: q("cosmetic").q, intro: "The first 5 of its 9 steps" },
    },
  },

  searches: {
    n: "02",
    title: "What it looks up",
    b: "ChatGPT looks where a patient would, and it runs many of the same searches week after week.",
    pts: [
      `Searched first in ${T.searched} of ${T.searchBase} answers (${share(T.searched, T.searchBase)}) since ${SEARCH_FROM}`,
      `${T.searchesPerSearchingAnswer} searches per answer on average`,
      `Review sites, technology, “best dentist” lists and the NYU and Columbia faculty practices: each in ${pct(search("schools").share)} to ${pct(search("reviews").share)} of the answers that searched`,
      `Then dentist directories (${pct(search("directories").share)}) and license checks (${pct(search("license").share)})`,
      `Repeated most: Yelp’s best dentists in Manhattan and the ADA’s Find-a-Dentist directory, ${YELP} times each`,
    ],
    cards: [
      { k: "Answers that searched first", v: share(T.searched, T.searchBase), c: `${T.searched} of ${T.searchBase}, since ${shortDate(T.searchStart)}` },
      { k: "Searches in each of those answers", v: String(T.searchesPerSearchingAnswer), c: "on average" },
      { k: "Most repeated searches", v: String(Math.max(YELP, ADA)), c: "each: Yelp’s best dentists and the ADA’s Find-a-Dentist" },
      { k: "Searches for New York magazine’s list", v: String(NYMAG), c: "of the best dentists in Manhattan" },
    ],
    kinds: { title: "What it searched for", sub: `Share of the ${T.searched} answers that searched. An answer can search for several things.` },
    terms: { title: "The searches ChatGPT ran most often", sub: "Its own web searches while writing its answers, as it typed them, and how many times it ran each" },
  },

  sources: {
    n: "03",
    title: "What it reads",
    b: "When ChatGPT describes a practice, it is usually reading that practice’s own website.",
    pts: [
      `${fmt(T.citations)} sources from ${T.sites} websites`,
      `Practice websites: ${fmt(kind("practices").citations)} citations (${pct(kind("practices").share)}) from ${T.practiceSites} sites`,
      `Next: associations, licensing and government (${pct(kind("assoc").share)}), directories and review sites (${pct(kind("dirs").share)}), dental schools and hospitals (${pct(kind("schools").share)})`,
      `Counted by answer, directories come close: practice websites appear in ${kind("practices").answers} of the ${T.answersWithSources} answers that cite a source, directories and review sites in ${kind("dirs").answers}`,
      `Cited almost every week: Zocdoc (${zocdoc.weeks} of ${FIG.weeks} weeks), the ADA’s Find-a-Dentist (${adaDir.weeks}), New York State’s license lookup (${license.weeks})`,
    ],
    cards: [
      { k: "Sources cited", v: fmt(T.citations), c: `from ${T.sites} websites` },
      { k: "Practice websites cited", v: String(T.practiceSites), c: `${fmt(kind("practices").citations)} citations` },
      { k: "Weeks Zocdoc was cited", v: String(zocdoc.weeks), c: `of ${FIG.weeks}` },
      { k: "Weeks it cited New York’s license lookup", v: String(license.weeks), c: `of ${FIG.weeks}` },
    ],
    kinds: { title: "Where its sources come from", sub: `${fmt(T.citations)} citations, by kind of site` },
    sites: { title: "The sites it cites most often", sub: `Weeks cited, of ${FIG.weeks}`, key: ["Practice websites", "Other sites"] },
  },

  names: {
    n: "04",
    title: "Who it names",
    b: `Each question has its own leaders, and 2 newer practices lead the last ${FIG.recent.weeks} weeks.`,
    pts: [
      `The 10 most-named hold ${pct(T.top10share)} of all mentions`,
      "Best practices and top-rated services: 209 NYC Dental leads",
      "Modern treatments: Centre Dental NYC and CitySpire Dental lead",
      `Centre Dental NYC and CitySpire Dental: first named in ${monthName(centre.first)} and ${monthName(cityspire.first)} ${cityspire.first.slice(0, 4)}, now the 2 most named of the last ${FIG.recent.weeks} weeks`,
    ],
    cards: [
      { k: "Practices named", v: String(T.practicesNamed), c: `${fmt(T.practiceMentions)} mentions in all` },
      { k: "Named just once", v: String(once), c: `of ${T.practicesNamed}` },
      { k: "Share held by the 10 most named", v: pct(T.top10share), c: "of all mentions" },
      { k: "Organizations named that are practices", v: pct(practicesShare), c: "the rest are mostly schools, associations and directories" },
    ],
    heat: {
      title: "Who leads each question",
      sub: `Weeks each practice was named, of ${FIG.weeks}. The 12 most-named practices.`,
      total: "Answers in all",
      note: "The cosmetic question did not name a practice in any week, so it has no column.",
      key: ["1–4", "5–9", "10–19", "20 or more"],
    },
    strips: {
      title: "Week by week",
      sub: `The 8 most-named practices. A filled square is a week ChatGPT named the practice in at least 1 answer.`,
      key: ["Named that week", "Not named"],
    },
    tail: {
      title: "How often practices are named",
      sub: `${T.practicesNamed} practices, by the number of answers that named them`,
      x: "Answers naming the practice",
      ann: `${once} named once`,
    },
  },

  reasons: {
    n: "05",
    title: "Why",
    b: "ChatGPT adds a line or two about each practice it names. Most of the detail comes from the practice’s own pages: counts, named tools and opening hours.",
    pts: [
      `${fmt(FIG.reasons.mentions)} mentions read`,
      `${pct(reason("location").share)} give the neighborhood`,
      `${pct(reason("services").share)} name treatments the practice offers`,
      `${pct(reason("tech").share)} name its technology`,
      "About 1 in 4 each: hours and same-day care, reviews, specialists",
    ],
    cards: [
      { k: "Mentions read", v: fmt(FIG.reasons.mentions), c: "each line written next to a practice’s name" },
      { k: "Mentions that name technology", v: pct(reason("tech").share), c: `${reason("tech").mentions} of ${fmt(FIG.reasons.mentions)}` },
    ],
    chart: { title: "What it says about the practices it names", sub: `Share of ${fmt(FIG.reasons.mentions)} mentions giving each kind of reason. A mention can give several.` },
    quotes: {
      title: `In its words, ${longDate(FIG.excerpt.week)}`,
      note: "Short phrases from ChatGPT’s answers, as written.",
      groups: [
        { who: "209 NYC Dental", ctx: "first on its list of the best practices", lines: ["Best all-around convenience and specialist access", "4.9 stars across more than 2,000 verified reviews"] },
        { who: "CitySpire Dental", ctx: "its best overall pick for modern treatments", lines: ["In-office digital laboratory", "Four milling units and a 3D printer"] },
      ],
    },
  },

  nycds: {
    n: "06",
    title: "NYC Dental Smiles",
    h: "nycdentalsmiles.com covers much of what ChatGPT looks for.",
    b: "ChatGPT finds the details it repeats on practice websites that state them plainly, and in the listings it checks.",
    pts: [
      "nycdentalsmiles.com describes the neighborhood, treatments, technology, specialists and the in-house lab",
      `ChatGPT sent ${GPT_VISITS} visits to nycdentalsmiles.com in 2026, from conversations beyond the 5 questions tracked here`,
    ],
    cards: [] as { k: string; v: string; c: string }[],
    visits: {
      title: "Visits from ChatGPT",
      sub: `${GPT_VISITS} visits to nycdentalsmiles.com in 2026, by month`,
      note: "Each visit is a person who clicked through to the site from ChatGPT. December runs through the 13th.",
      landedTitle: "Where the visits landed",
      landed: GPT_LANDED,
      months: GPT_MONTHS.map((v, i) => ({ m: `2026-${String(i + 1).padStart(2, "0")}`, v })),
    },
    table: {
      title: "What ChatGPT describes, and what nycdentalsmiles.com says",
      cols: ["In the answers", "On nycdentalsmiles.com"],
      rows: [
        {
          t: "The neighborhood",
          seen: `${pct(reason("location").share)} of mentions say where the practice is.`,
          has: `The site lists 4 offices: ${SITE.llms.offices.slice(0, 3).join(", ")} and the ${SITE.llms.offices[3]}.`,
        },
        {
          t: "The treatments it offers",
          seen: `${pct(reason("services").share)} of mentions name treatments, such as implants, veneers, Invisalign or crowns.`,
          has: "The site lists comprehensive care, cosmetic and restorative dentistry, prosthodontics, Invisalign and implant dentistry.",
        },
        {
          t: "Technology, by name",
          seen: `${pct(reason("tech").share)} of mentions name a practice’s technology: 3D imaging, digital scans, same-day crowns, lasers.`,
          has: "The site describes digital smile previews with a trial smile, full-mouth digital scans and 3D planning for Invisalign.",
        },
        {
          t: "Specialists on staff",
          seen: `${pct(reason("specialists").share)} of mentions name specialists or a full team. 209 NYC Dental, first on the ${longDate(FIG.excerpt.week)} list: “Best all-around convenience and specialist access”.`,
          has: "The site describes general, cosmetic and specialist care, in a practice founded in 1999 by Dr. Edgard El Chaar, Clinical Professor of Periodontics at Penn Dental Medicine.",
        },
        {
          t: "An in-house lab",
          seen: `CitySpire Dental, its best overall pick for modern treatments on ${longDate(FIG.excerpt.week)}: “In-office digital laboratory” and “Four milling units and a 3D printer”.`,
          has: "The site describes a ceramic lab on 35th Street with CAD/CAM design, milling and 3D printing, where crowns, inlays, onlays and veneers are often finished in one visit.",
        },
        {
          t: "Reviews and ratings",
          seen: `${pct(reason("reviews").share)} of mentions cite a practice’s reviews or rating.`,
          has: `Home and About show the Google rating and review count, updated daily: 5.0 from ${GREV} reviews on ${GREV_ON}.`,
        },
      ],
      source: "NYC Dental Smiles details from nycdentalsmiles.com, read November 17, 2026; reviews read December 11, 2026.",
    },
    internal: [
      `Yoast’s dashboard has marked NYC Dental Smiles “Found” in ${N.yoastFound} of these answers; none of them names the practice (Data notes). The client text doesn’t mention it.`,
      `The reviews row uses Google’s own count, the one the site shows: ${GREV} on ${GREV_ON} (Plaza District 308, Lenox Hill 61, Murray Hill 7). The reviews widget showed 374 the same day. Since December 11 a WPCode snippet refreshes the line on Home and About once a day from Google’s Places API. The Google Cloud billing account is a free trial that ends January 22, 2027; after that the count stops updating unless billing is upgraded. The homepage markup carries no review count (aggregateRating removed December 11). llms.txt still says 370 (Johana). The default description gives no count.`,
      `Visits from ChatGPT: ${GPT_VISITS} in 2026 (GA4, all countries, January 1 to December 13), the same as the Looker Studio table. chatgpt.com is tagged 3 ways: ai-assistant 10, referral 5, (not set) 1. By month: January 1, February 1, March 1, April 1, May 2, June 1, July 3, August 4, September 2, and none from October through December 13. The review page counts US visits only, January to September: 14, because a March and a May visit came from outside the US. Outside the US: India (March) and Pakistan (May). Landing pages: homepage 6, /about/ 2, /ourdoctors/ 1, /locations/ 1, /cosmetic-dentistry/ 1 (January), /comprehensive-care/ 1 (September), not recorded 4 (scripts/chatgpt-visits.mjs, December 14). Perplexity (February) and Copilot (March) sent 1 visit each, both from outside the US. These visits come from conversations outside the 5 tracked questions, most likely people asking about the practice or a doctor by name.`,
      `Recognition is left out of the table: training, credentials and awards come up in ${pct(reason("credentials").share)} of mentions. Dr. El Chaar’s Manhattan Magazine Top Doctor 2025 is a different list from the New York magazine list ChatGPT searched (${NYMAG} times).`,
      "Order (Walter, December 14): What gets a practice named and the cited-sites breakout come before this chapter, so the NYC Dental Smiles sections sit together: this chapter, then the site work so far (its internal box lists what is still open), then What to build, which holds the comparison with the cited sites and the recommended steps.",
    ],
  },

  learned: {
    title: "What gets a practice named",
    lede: `5 patterns from ${FIG.weeks} weeks of answers.`,
    items: [
      { t: "Show up in the list answers", v: share(listNamed, listAnswers), vl: "of list answers name practices", pts: [`The 3 list questions (best practices, modern treatments, top-rated services) named a practice in ${listNamed} of ${listAnswers} answers`, "The cosmetic and high-tech questions mostly get a checklist, not names"] },
      { t: "The website is the main source", v: pct(kind("practices").share), vl: "of citations are practice websites, the largest group", pts: ["ChatGPT repeats what a practice’s own website says about it", "It picks up what the page states plainly: the treatments, the tools, the neighborhood, the hours"] },
      { t: "Listings confirm it", v: `${zocdoc.weeks} of ${FIG.weeks}`, vl: "weeks Zocdoc was cited", pts: ["Before answering, ChatGPT checks the ADA’s Find-a-Dentist, Zocdoc, Yelp and “best dentist” lists", "Zocdoc is cited in more weeks than any other site"] },
      { t: "Details get repeated", v: pct(reason("tech").share), vl: "of mentions name technology", pts: ["ChatGPT repeats specific details: counts, named tools, opening hours", "It usually links to the practice’s own page for them"] },
      { t: "The list keeps changing", v: String(T.practicesNamed), vl: "practices named", pts: [`${once} of the ${T.practicesNamed} were named only once`, `Centre Dental NYC and CitySpire Dental were first named in ${monthName(centre.first)} and ${monthName(cityspire.first)} 2026`, "Both now lead the answers on modern treatments"] },
    ],
  },

  cited: {
    kicker: "Breakout",
    title: "Inside the practice websites ChatGPT cites",
    lede: `ChatGPT cited ${CT.sites} practice websites ${fmt(CT.citations)} times in ${FIG.weeks} weeks. We read the ${CT.sites5} it cited in 5 or more weeks (${pct(CT.share5)} of those citations): the pages it picks, what they say, how the sites are built, their AI files and their listings. Read ${CITED.checkedOn}.`,
    figures: [
      { v: String(CT.sites), l: "practice websites cited", c: `${fmt(CT.citations)} citations in ${FIG.weeks} weeks` },
      { v: String(CT.sites10), l: "cited in 10 or more weeks", c: `${pct(CT.share10)} of those citations` },
      { v: pct(ptype("technology").share), l: "of those citations go to a technology page", c: `${ptype("technology").citations} citations, on ${ptype("technology").sites} sites` },
      { v: `${CITED.llms.has} of ${CITED.llms.checked}`, l: "most-cited sites have an llms.txt", c: `${CITED.llms.top5} of the 5 cited most` },
    ],
    pages: {
      title: "Which pages it cites",
      sub: `${fmt(CT.citations)} citations of practice websites, by kind of page`,
      byq: [
        { q: "Most modern treatments", v: pct(qshare("modern", "technology")), l: "technology pages" },
        { q: "High-tech dentist", v: pct(qshare("tech", "technology")), l: "technology pages" },
        { q: "Best practices", v: pct(qshare("best", "home") + qshare("best", "location")), l: "homepages and office pages" },
        { q: "Top-rated services", v: pct(qshare("rated", "home") + qshare("rated", "service")), l: "homepages and treatment pages" },
      ],
      byqTitle: "What it cites for each question",
      note: "Pages are sorted by their address and title: a page about the practice’s equipment, CEREC, lasers, 3D imaging or the lab counts as a technology page; a page about one office or neighborhood as an office page. The cosmetic question cites no practice websites.",
    },
    leaders: {
      title: `The ${CT.sites10} practice websites it cites most`,
      sub: `Cited in 10 or more of ${FIG.weeks} weeks`,
      cols: ["Website", "Weeks cited", "The page it cites most", "What that page states", "llms.txt", "Zocdoc"],
      note: `Centre Dental NYC runs 2 websites, and both are on the list. Zocdoc means a practice or doctor profile turned up on zocdoc.com on ${CITED.checkedOn}; “not found” means the search didn’t return one.`,
    },
    common: {
      title: "What the most-cited sites have in common",
      items: [
        { v: pct(ptype("technology").share), vl: "of practice-site citations go to technology pages", t: "A page about the technology", b: `For the modern-treatment question, ${pct(qshare("modern", "technology"))} of the practice pages ChatGPT cites are technology pages, and for the high-tech question ${pct(qshare("tech", "technology"))}. West Village Dental Studio’s technology page earned all ${LWV.topPageCitations} of its citations, and Koppelman Dental’s earned ${LKOP.topPageCitations} of ${LKOP.citations}. These pages give each system its own heading, with the brand and model.` },
        { v: `${LCDN.topPageCitations} of ${LCDN.citations}`, vl: "of Centre Dental NYC’s citations went to its homepage", t: "A homepage that states the facts", b: `For the best-practices and top-rated questions, the homepage is the page ChatGPT cites most. Centre Dental NYC’s homepage gives the dentist’s training and years in practice, the equipment by model, its Google rating and review count, its hours, its languages and 6 answered questions.` },
        { v: String(L209.topPageCitations), vl: "citations of 209 NYC Dental’s Midtown East office page, its most-cited page", t: "The neighborhood, spelled out", b: `That page names the landmarks nearby, the subway lines, the hours and the dentists at that office. Tend has a page for each studio. Office pages draw ${pct(qshare("best", "location"))} of the citations for the best-practices question, and ${SW.titlePlace} of the ${SW.read} sites we read put NYC, Manhattan or a neighborhood in the homepage title.` },
        { v: "2,266", vl: "reviews that make up 209 NYC Dental’s 4.9 rating, stated on its pages", t: "Numbers it can repeat", b: "The cited pages carry counts: reviews, dentists on staff, implants placed, years since founding, opening days. ChatGPT carries the same kind of detail into its answers." },
        { v: `${CITED.zocdoc.weeks} of ${FIG.weeks}`, vl: "weeks Zocdoc was cited", t: "Listings that back it up", b: `ChatGPT cited Zocdoc’s list of Manhattan dentists ${CITED.zocdoc.manhattanList} times, more than any other single page. ${CITED.zocdoc.leadersWith} of the ${CITED.zocdoc.leadersChecked} leading practices we checked have a Zocdoc profile; Integrated Aesthetic Dentistry’s has 931 reviews.` },
      ],
    },
    not: {
      title: "What doesn’t set them apart",
      items: [
        { t: "An llms.txt file", b: `${CITED.llms.has} of the ${CITED.llms.checked} most-cited sites have one, and ${CITED.llms.top5} of the 5 cited most (209 NYC Dental). CitySpire Dental, West Village Dental Studio, Centre Dental NYC’s main site and Koppelman Dental have none. It helps AI tools read a site. It isn’t what puts a practice in the answers.` },
        { t: "The platform", b: `${SW.wordpress} of the ${SW.read} sites we read run on WordPress, the rest on Webflow, Next.js, Squarespace and dental website services. All of them get cited. A rebuild isn’t needed.` },
        { t: "Markup on its own", b: `${SW.anySchema} of ${SW.read} carry structured data, so having it doesn’t separate one practice from another. It’s the base. What the page says makes the difference.` },
        { t: "AI-crawler settings", b: `None of the ${SW.read} blocks OAI-SearchBot, the crawler ChatGPT search uses, and most don’t mention AI crawlers at all. ${SW.gptbotBlocked} block OpenAI’s training crawler and are still cited.` },
      ],
    },
    compare: {
      title: "How nycdentalsmiles.com compares",
      sub: `What the cited sites have, and where nycdentalsmiles.com stands on ${CITED.checkedOn}`,
      cols: ["What the cited sites have", "nycdentalsmiles.com", "Status"],
      rows: [
        { t: "Structured data for the practice and its offices", has: `Dentist markup for all ${SITE.llms.offices.length} offices (December 8)`, s: "In place" },
        { t: "An llms.txt file", has: `${SITE.llms.kb} KB, covering the services, the doctors, the offices and common questions (updated ${SITE.llms.updated})`, s: "In place" },
        { t: "AI crawlers allowed", has: "robots.txt lets every crawler in, AI tools included", s: "In place" },
        { t: "Titles that name the treatment and the place", has: `15 core pages, such as Dental Implants in Manhattan (December 8)`, s: "In place" },
        { t: "Treatment pages with answered questions", has: `${SITE.services.length} service pages of ${fmt(Math.min(...SITE.services.map((x) => x.words)))} to ${fmt(Math.max(...SITE.services.map((x) => x.words)))} words, ${SITE.faqQuestions} answered questions`, s: "In place" },
        { t: "Google reviews in volume, shown on the site", has: `5.0 from ${GREV} reviews (${GREV_ON}), shown on Home and About and updated daily`, s: "In place" },
        { t: "A technology page naming each system by brand and model", has: pick(`/technology/ lists ${CITED.nycds.techPage.systems} systems in about ${CITED.nycds.techPage.words} words, without models or answered questions`, `/technology/ lists ${CITED.nycds.techPage.systems} systems; brands, models and answered questions come next`), s: "Recommended" },
        { t: "A page for each office", has: pick(`The ${SITE.llms.offices.length} offices share one Locations page`, `The ${SITE.llms.offices.length} offices are on one Locations page today`), s: "Recommended" },
        { t: "Profiles on Zocdoc, Yelp and Healthgrades", has: pick("None found under the NYC Dental Smiles name (Dec 8 and 9 searches)", "Not set up under the NYC Dental Smiles name yet"), s: "Recommended" },
      ],
      key: { "In place": "Done or live today", Recommended: "Next on the list below" },
    },
    build: {
      title: "What to build into nycdentalsmiles.com",
      sub: "How the site compares with the sites ChatGPT cites most, and the steps that would close the gap.",
      listTitle: "Recommended steps",
      lede: "In order of evidence, strongest first. Each step copies something the most-cited sites do.",
      items: [
        {
          t: "Rebuild the technology page",
          b: "One section per system, each with the brand and model, what it does for the patient and which office has it. Include the 35th Street lab’s milling units and 3D printers by name, 5 to 8 answered questions and about 1,000 words. Link it from the homepage and every treatment page.",
          why: `Technology pages draw ${pct(ptype("technology").share)} of practice-site citations and ${pct(qshare("modern", "technology"))} for the modern-treatment question.`,
          needs: "From the practice: the equipment list, with brand, model, how many and which office.",
        },
        {
          t: "Give each office its own page",
          b: `${SITE.llms.offices.join(", ")}: the neighborhood in the title and main heading, the address and cross streets, the subway lines and landmarks, the hours, the doctors and treatments at that office, photos, a booking button and 3 to 5 answered questions.`,
          why: `209 NYC Dental’s office page is its most-cited page, and ${pct(reason("location").share)} of ChatGPT’s mentions name the neighborhood.`,
          needs: "From the practice: hours and the doctors at each office; office photos.",
        },
        {
          t: "Put the key facts in plain sentences on the homepage",
          b: `Founded in 1999; the number of doctors and specialties; the Google rating and review count (5.0 from ${GREV} on ${GREV_ON}); the ${SITE.llms.offices.length} neighborhoods; the hours; the in-house lab; Dr. El Chaar’s faculty title at Penn Dental Medicine. Text near the top of the page, not inside images.`,
          why: `Homepages draw ${pct(ptype("home").share)} of practice-site citations, most of them for the best-practices and top-rated questions.`,
          needs: "",
        },
        {
          t: "List the practice on Zocdoc, Yelp and Healthgrades",
          b: `Under NYC Dental Smiles, with all ${SITE.llms.offices.length} offices and a profile for each doctor. Update the ADA’s Find-a-Dentist entries, and correct the older listings that still read Edgard El Chaar DDS PC at 67 Park Ave.`,
          why: `Zocdoc was cited in ${CITED.zocdoc.weeks} of ${FIG.weeks} weeks, and its Manhattan dentist list ${CITED.zocdoc.manhattanList} times.`,
          needs: "A decision with the practice on Zocdoc, which is a paid service; logins for the existing listings.",
        },
        {
          t: "Keep reviews coming in",
          b: "Ask every patient after a visit: Google first, and Zocdoc once listed. The count on Home and About updates itself each day.",
          why: "The cited practices show review counts in the hundreds and thousands.",
          needs: "",
        },
        {
          t: "Earn mentions on the sites ChatGPT reads",
          b: "Dr. El Chaar’s Penn Dental Medicine faculty page and the professional directories each doctor belongs to, linking to nycdentalsmiles.com, and the “best dentist” lists ChatGPT searches.",
          why: `Dental schools and hospitals draw ${pct(kind("schools").share)} of all citations, and ChatGPT searched New York magazine’s list ${NYMAG} times.`,
          needs: "",
        },
      ],
    },
    internal: [
      `Method and scope. All ${CT.sites} practice domains and their cited pages come from the 58 readings. The ${CT.sites5} sites cited in 5+ weeks were read on Dec 9: llms.txt for all ${CT.sites5} (WebFetch; a 4xx or a web page in place of a text file counts as none); HTML, schema and robots.txt through Google’s Schema Markup Validator for ${SW.read} of them (the validator stopped answering after about 140 requests, so 4 of the 40 and the ${CT.sites - CT.sites5} less-cited sites were not read). Page text for the 15 leaders via WebFetch. Scripts: analysis/cited.`,
      "Backlinks. A real backlink count needs a link index (Ahrefs, Semrush or Moz), and none is available (Walter, Dec 9). For nycdentalsmiles.com itself, Search Console’s Links report lists the sites that link to it, at no cost. What the data does show is the third-party pages ChatGPT itself cited for a practice: 209 NYC Dental on Yelp (4), bestofnewyorkcity.com, toprateddentist.com and Birdeye; Sachar Dental and Manhattan Dental Spa on toprateddentist.com (5 each); Lowenberg, Lituchy & Kantor on smyleee.com; Tribeca Dental Studio and Smile Arts on Columbia and NYU pages. A backlink comparison for the top 5 against nycdentalsmiles.com needs one month of a paid link tool.",
      "Robots. 209 NYC Dental and Centre Dental’s second site name the AI crawlers in robots.txt and allow them. Expert Dental blocks GPTBot, ClaudeBot, Google-Extended and CCBot and was still cited in 7 weeks; Tribeca Smiles blocks GPTBot and ChatGPT-User but allows OAI-SearchBot and was cited in 5. nycdentalsmiles.com allows all of them.",
      "Who builds them: Balboa & Bedford (209 NYC Dental), ViziSites (CitySpire), Elevate DDS (West Village), NYMM, DentistOffices.com, Golden Proportions, TNT Dental, BK Digital Boost, Tymbrel (Tend), Einstein Industries, Tebra. Most are dental-marketing agencies; none of the builds is unusual.",
      "Centre Dental NYC’s 2 sites (centredentalnyc.com, cited in 18 weeks, and centredent.com, 12) have the same address and dentist; the second one has 35 answered questions on its homepage, an llms.txt and the AI crawlers named in robots.txt. The practice was first named in March 2026; ChatGPT first cited centredentalnyc.com in May and centredent.com in July.",
      "Zocdoc detail: 209 NYC Dental’s dentists have profiles (4.95 from 64 for one), CitySpire 5.00, West Village 4.92 (its lead dentist 4.99 from 250), Koppelman 4.96, Madison Dental Loft 4.77, Integrated Aesthetic 4.92 from 931, Lowenberg 5.00 from 5, Tend by studio. Not found: Centre Dental, NYC Dental Implants Center, Park View Pediatric, Prosthodontics of New York, NYC Smile Design. NYCOMS not checked.",
    ],
  },

  site: {
    kicker: "Breakout",
    title: "The work on nycdentalsmiles.com",
    lede: `What has been done since September 2026 to make the site easy for Google and AI tools to read, and where it stands today. The site was read page by page on ${SITE.checkedOn}.`,
    figures: [
      { v: String(SITE.richPages), l: "pages with detailed structured data", c: "6 services, 7 doctors and the 2 index pages" },
      { v: String(SITE.faqQuestions), l: "patient questions answered and marked up", c: "on the 6 service pages" },
      { v: String(SITE.sitemapPages - SITE.noindex), l: "pages open to Google and AI tools", c: "every page in the sitemap" },
      { v: `${SITE.llms.kb} KB`, l: "guide written for AI tools", c: `llms.txt, updated ${SITE.llms.updated}` },
    ],
    reach: {
      title: "What the site can do, and what it can’t",
      sub: `The ${fmt(T.citations)} citations in ${FIG.weeks} weeks of answers, by kind of site`,
      lede: "The site work makes sure ChatGPT and Google find correct facts when they read nycdentalsmiles.com. It doesn’t decide which practices ChatGPT names. The answers show why.",
      own: { label: "Practice websites", note: "What a practice’s own site supplies" },
      rest: { label: "Every other kind of site", note: "Listings, associations, review sites, dental schools and news" },
      points: [
        { v: pct(kind("practices").share), vl: "of citations go to practice websites", b: "This is the part the site work covers. ChatGPT mostly repeats what a practice’s own pages say, so those pages are the base." },
        { v: pct(1 - kind("practices").share), vl: "come from other sites", b: `Zocdoc was cited in ${zocdoc.weeks} of ${FIG.weeks} weeks, the ADA’s Find-a-Dentist in ${adaDir.weeks} and New York State’s license lookup in ${license.weeks}. What those sites say about a practice shapes the answer as well.` },
        { v: `${once} of ${T.practicesNamed}`, vl: "practices were named only once", b: "The answers change week to week, and no setting or service can promise a place in them. A complete site improves the odds. It can’t guarantee a mention." },
      ],
      close: "The site work is needed, but it isn’t enough on its own. Being named depends on the site and on the other places ChatGPT reads: listings, reviews, and mentions on lists and in the press. That builds over months, not weeks.",
    },
    timeline: {
      title: "The record",
      sub: "Dated from the project’s working notes",
      months: [
        { m: "October 2025", items: [
          { d: "Oct 7", t: "Google starts recording the current site", b: "Search Console’s record for nycdentalsmiles.com begins.", tag: "Measurement" },
          { d: "Oct 21", t: "Weekly ChatGPT readings begin", b: "The tracking tool starts asking ChatGPT the 5 questions in this report every week.", tag: "Measurement" },
        ] },
        { m: "Before September 2026", items: [
          { d: "", t: "A first layer of structured data and llms.txt", b: "Markup for the practice, Dr. El Chaar and the 4 offices, and a first llms.txt guide for AI tools.", tag: "Structure" },
        ] },
        { m: "September 2026", items: [
          { d: "Sep 8", t: "A tracked booking link for each office", b: "Bookings can be counted by location from here on.", tag: "Measurement" },
          { d: "Sep 15", t: "Full search audit", b: "41 issues across technical setup, content, local search and readiness for AI tools, with a phased plan.", tag: "Audit" },
          { d: "Sep", t: "New service and doctor pages designed", b: "6 service pages and a doctor profile system, built as a working preview and reviewed with the doctors.", tag: "Pages" },
        ] },
        { m: "October 2026", items: [
          { d: "Oct", t: "New service and doctor pages go live", b: `A services hub, 6 service pages and ${SITE.doctors} doctor profiles. Each service page now runs more than 1,000 words, with 6 or 7 answered questions.`, tag: "Pages" },
          { d: "Oct 14", t: "Search descriptions for the 15 new pages", b: "Written page by page, with every page confirmed open to search engines.", tag: "Access" },
          { d: "Oct 14", t: "New robots.txt and llms.txt", b: `robots.txt points Google to the sitemap and lets AI tools in. llms.txt, rewritten at ${SITE.llms.kb} KB, describes the services, doctors, 4 offices and common questions. The sitemap was submitted to Google.`, tag: "Access" },
          { d: "Oct", t: "Old doctor addresses forwarded", b: "8 former doctor page addresses, and a second doctor index, now land on the new pages.", tag: "Access" },
          { d: "Oct", t: "Structured data on all 15 new pages", b: "Each service page carries its questions and answers, each doctor page a profile, and both point to the practice and its offices.", tag: "Structure" },
          { d: "Oct 14", t: "Site-wide noindex found and removed", b: "A staging setting had told search engines to skip every page after the launch. Fixed the same day.", tag: "Access", internal: true },
        ] },
        { m: "November 2026", items: [
          { d: "Nov 9", t: "Visit tracking traced to the cookie banner", b: "CookieAdmin holds back GA4’s cookies, so GA4 has undercounted since Sep 30. Switching to WPConsent Lite recommended to Johana on Nov 11.", tag: "Measurement", internal: true },
          { d: "Nov 13", t: "Link and redirect sweep", b: "Every page, link and image checked against WordPress, Search Console and analytics.", tag: "Audit" },
          { d: "Nov 17", t: "Answer page for the 5 tracked questions", b: "“Choosing a dentist in Manhattan” built for WordPress, with FAQ markup. Not published yet.", tag: "Pages", internal: true },
          { d: "Nov 30", t: "Book with your doctor", b: "Each doctor’s page has a Book with Dr. button that opens that doctor’s office calendar.", tag: "Pages" },
        ] },
        { m: "December 2026", items: [
          { d: "Dec 4", t: "Google reviews on the site", b: "Home and About show the practice’s Google reviews and its 5.0 rating.", tag: "Reviews" },
          { d: "Dec", t: "A single name on every Google listing", b: "The 4 office listings read NYC Dental Smiles with the neighborhood: Plaza District, Murray Hill, Lenox Hill and 5th Avenue.", tag: "Listings" },
          { d: "Dec 7", t: "58 weeks of ChatGPT answers read", b: "This report.", tag: "Audit" },
          { d: "Dec 8", t: "Homepage markup, old addresses and page titles", b: `The homepage’s structured data now lists each office’s phone number and the Google rating. ${SITE.sweep.plainOf - 1 + SITE.sweep.regexOf} more old addresses, such as /contact and /our-team, land on the right pages, and the menu’s Locations link goes straight to the page. 15 core pages have new titles that name the service and Manhattan, such as Dental Implants in Manhattan.`, tag: "Access" },
          { d: "Dec 8", t: "One main heading per page, and clearer links", b: "Home, About, Why NYC Dental Smiles, Our Doctors and every blog post now have a single main heading, with the design unchanged. On Our Doctors it now reads Our Dentists in Manhattan. The homepage markup now uses the same references as the doctor and service pages and lists the 7 current doctors. The footer links to Doctors, Technology and the Blog, and the author archive and booking page are kept out of search.", tag: "Structure" },
          { d: "Dec 8", t: "An updated guide for AI tools", b: "The new llms.txt went live, with the 5.0 Google rating and the date it was updated.", tag: "Access" },
          { d: "Dec 8", t: "Cookie banner switched", b: "Johana replaced CookieAdmin with WPConsent, so GA4 can count visits fully again (undercounting since Sep 30). Checked live on Dec 9.", tag: "Measurement", internal: true },
          { d: "Dec 8", t: "Image descriptions", b: "42 photos and illustrations now carry written descriptions that search engines, AI tools and screen readers can read: the 4 office illustrations with their addresses, the technology photos, the doctor videos and Dr. Farahani’s before-and-after cases. The footer’s Locations link now goes to the Locations page.", tag: "Access" },
          { d: "Dec 11", t: "A rating line that stays current", b: "The rating line on Home and About now shows the Google rating and review count, updated from Google once a day, so it no longer goes out of date. The homepage markup no longer carries a review count. The reviews widget below the line shows the latest reviews.", tag: "Reviews" },
        ] },
      ],
    },
    words: {
      title: "The service pages, then and now",
      sub: `Words on each page on ${SITE.checkedOn}, with its answered questions`,
      ref: `September 2026: a single paragraph of about ${SITE.serviceWordsSeptember[0]} to ${SITE.serviceWordsSeptember[1]} words each`,
    },
    stands: {
      title: "Where the site stands",
      sub: `Checked live on ${SITE.checkedOn}`,
      items: [
        { t: "Open to search and AI tools", v: `${SITE.sitemapPages - SITE.noindex} of ${SITE.sitemapPages}`, b: "Every page in the sitemap can be indexed, and robots.txt lets every crawler in, AI tools included." },
        { t: "A guide for AI tools", v: `${SITE.llms.kb} KB`, b: `llms.txt, updated ${SITE.llms.updated}: the services, the doctors, the 4 offices and common questions.` },
        { t: "Structured data", v: String(SITE.structuredPages), b: `On every page, with detailed markup on ${SITE.richPages} and no errors.` },
        { t: "Answered questions", v: String(SITE.faqQuestions), b: "Marked up on the 6 service pages, 6 or 7 each." },
        { t: "Doctor profiles", v: String(SITE.doctors), b: `${SITE.doctorWords[0]} to ${SITE.doctorWords[1]} words each, with credentials and a booking button.` },
        { t: "Old addresses forwarded", v: String(SITE.oldDoctorRedirects.ok + SITE.sweep.plainOk + SITE.sweep.regexOk), b: "Former doctor pages and old addresses such as /contact and /our-team land on the right pages." },
        { t: "Google reviews", v: String(GREV), b: `Rated 5.0 on ${GREV_ON}. The count on Home and About updates daily.` },
        { t: "A single name on Google", v: "4", b: "Office listings named NYC Dental Smiles with the neighborhood." },
      ],
    },
    open: {
      title: "Still open on the site",
      items: [
        { t: "The Manhattan guide", b: `/choosing-a-dentist-in-manhattan/ returns 404: the page built on November 17 for the 5 tracked questions isn’t published. Held on December 8; its review line needs the current count (${GREV} on ${GREV_ON}) before it goes live.` },
        { t: "No office pages", b: "The 4 offices share /locations/. The homepage markup now points each office to /locations/#murray-hill and so on, the same IDs the doctor and service pages use. 66% of ChatGPT’s mentions name the neighborhood." },
        { t: "Titles and descriptions", b: `Done December 8 for 15 core pages (Home is now “${SITE.homepageTitle}”), and the default description no longer gives a review count. The “NYC Dental Smile” typo in 5 post titles was fixed too (${SITE.singularBrandTitles} left). The ${SITE.defaultDescriptions} pages on the default description are the legal pages, which is fine.` },
        { t: "Headings", b: `Fixed December 8: Home, About, Why NYCDS, Our Doctors and every post now have 1 H1, with the design unchanged (2 classes in the global styles CSS, nycds-h1-look and nycds-h2-look, keep the old sizes). Our Doctors’ H1 is “Our Dentists in Manhattan” (it was the H2 “Trusted Team”). Only the ${SITE.noH1} legal pages have none: ${SITE.noH1Pages.join(", ")}.` },
        { t: "Archives and leftover pages", b: `/author/walter/ and /murray-hill-booking/ are set to noindex and out of the sitemap (Dec 8), which now lists ${SITE.sitemapPages} pages. /category/services/ forwards to /blog/. /patient-stories/ is still published but redirected to Home.` },
        { t: "Older content and images", b: `${SITE.posts2023} of ${SITE.posts} posts were last updated in 2023. Alt text was added to 42 image files on December 8; of the ${SITE.images} images on the ${SITE.sitemapPages} pages (header and footer counted on every page), ${SITE.imagesNoAlt} have empty alt text: ${SITE.imagesDecorative} decorative (2 monograms and the quote marks, correctly empty) and ${SITE.imagesVideoPosters} doctor video posters, where the player template writes alt="" and the player’s own label names the doctor. The footer links to Doctors, Technology, Blog and Locations (${SITE.footerLocations}).` },
        { t: "Review count in llms.txt", b: "Since December 11 the rating line on Home and About updates daily from Google, and the homepage markup carries no count. llms.txt still says 5.0 from 370 Google reviews; a new file with the count taken out goes to Johana." },
        { t: "Dr. Farahani’s case 2 looks swapped", b: "On his page, case 2 (Veneers) shows the file named After-9.1.26 under Before and Before-9.1.26 under After, and the photos agree: the Before side shows the finished smile. Swap the 2 images in the doctor post’s Cases field once the practice confirms." },
        { t: "Measurement and listings", b: `${(SITE.consentPlugin as string) === "cookieadmin" ? "CookieAdmin is still on every page, so GA4 still undercounts (since Sep 30)." : `Done ${SITE.consentSwitched}: Johana switched the cookie banner to WPConsent and uploaded the new llms.txt (checked live Dec 9: WPConsent on the homepage, CookieAdmin gone, GA4 tag loading; llms.txt identical to the delivered file, ${SITE.llms.kb} KB, 370 reviews). GA4 should count fully again from Dec 8; GA4 Realtime, Site Kit and Meta Pixel consent are still ours to check.`} The 5th Avenue Business Profile still needs verification. Off the site: a December 8 web search found no Zocdoc, Yelp or Healthgrades page under NYC Dental Smiles, while WebMD, Vitals and NewPatients still list “Edgard El Chaar DDS PC” at 67 Park Ave.` },
      ],
      audit: {
        title: "The September 15 audit’s first 5 priorities",
        rows: [
          ["Spam on parameter addresses", "Resolved", "Junk links from other sites, no security issue (Nov 13)."],
          ["A booking link per office, tracked", "Mostly", "Tracked per-office links (Sep 8); doctor pages book by office (Nov 30); service pages use the all-locations link."],
          ["Template fixes: H1s, homepage title, menu typo", "Done", "The menu typo is gone, the homepage title was rewritten, and every main page and post has 1 H1 (Dec 8)."],
          ["4 office pages; fuller service pages", "Half", "Service pages now run 1,022 to 1,382 words; office pages not built."],
          ["Schema placeholders; one business name", "Done", "17 placeholders removed and the rating set to 370 (Dec 8); Google listings renamed (Dec)."],
        ] as [string, string, string][],
      },
    },
  },

  moves: {
    title: "Next moves",
    lede: "Suggested from this read. Nothing here has started; each needs a go-ahead, and some need the practice’s input.",
    items: [
      { t: "Publish the Manhattan guide", b: `“Choosing a dentist in Manhattan” (built Nov 17, claude/nycds/manhattan-guide) answers these exact 5 questions in the form ChatGPT quotes. Change its review line to the current count first (${GREV} on ${GREV_ON}; held on Dec 8). Its brief cited Yoast’s “1 of 5 found” baseline; that was a false match (Data notes), but the page targets the right questions either way.` },
      { t: "Put the repeated facts on the NYCDS pages in plain text", b: `Each office’s neighborhood in its page title and first line (66% of mentions carry one), the 35th Street lab and its equipment by name and count, the specialists by name, opening hours, Dr. El Chaar’s Top Doctor recognition, and the Google rating (5.0, ${GREV} reviews on ${GREV_ON}).` },
      { t: "Check the listings ChatGPT reads", b: `Zocdoc (cited ${zocdoc.weeks} of ${FIG.weeks} weeks), ADA Find-a-Dentist (searched ${ADA} times, cited ${FIG.topSites.find((x) => x.domain === "findadentist.ada.org")!.weeks} weeks), Yelp (searched ${YELP} times) and Healthgrades: one consistent practice name, all 4 offices, the services and the doctors. A December 8 web search found no profile under NYC Dental Smiles on Zocdoc, Yelp or Healthgrades, and older listings still read “Edgard El Chaar DDS PC” at 67 Park Ave (WebMD, Vitals, NewPatients).` },
      { t: "Get on the “best dentist” lists ChatGPT searches", b: `New York magazine’s list was searched ${NYMAG} times (it is not the Manhattan Magazine list Dr. El Chaar is on). Look at its timing and nomination route for the NYCDS doctors. Awards come up in only ${pct(reason("credentials").share)} of mentions, so this is a smaller lever than the website and listings.` },
      { t: "Ask Yoast to fix the brand match", b: `Its “Found” flag matches generic words (see Data notes). Ask for exact matching on “NYC Dental Smiles”, “New York City Dental Smiles” and the doctors’ full names. Until then, check each “Found” against the answer before reporting it.` },
      { t: "Build the technology page and the office pages", b: "The 2 biggest gaps against the most-cited sites (What to build). Both need input from the practice: the equipment list by brand, model and office, and the hours, doctors and photos for each office." },
      { t: "Clear the open site items", b: "What’s left on the site: the Manhattan guide and Dr. Farahani’s case 2 images. After Johana’s December 8 changes (cookie banner and llms.txt, both done): check GA4 Realtime, Site Kit and Meta Pixel consent. The full list is in the Site work breakout." },
      { t: "Re-run this read monthly", b: "The analysis folder delivered with this route holds the scripts (report_data.py, reasons.py, make_figures.py); the weekly answers are captured from the Yoast page in Chrome. Watch for the first verified mention and for nycdentalsmiles.com in the citations." },
    ],
  },

  notes: {
    title: "Data notes",
    lede: "What sits behind the figures, and where the tracking tool and the answers disagree.",
    items: [
      { t: "Yoast’s “Found” count is not a mention", b: `Yoast marks NYC Dental Smiles as mentioned in ${N.yoastFound} of the ${T.answers} answers (cosmetic ${N.yoastFoundByQ.cosmetic}, technology ${N.yoastFoundByQ.tech}, top-rated ${N.yoastFoundByQ.rated}, modern ${N.yoastFoundByQ.modern}, best ${N.yoastFoundByQ.best}). None names the practice. The sentence Yoast shows is usually ChatGPT’s opening line restating the question, for example “Here’s a practical checklist for choosing a cosmetic dentist in Manhattan”; Yoast appears to match the generic words in the brand name (NYC, dental). 1 matched “New York County Dental Society”. The Nov 17 “1 of 5 found” baseline was one of these.` },
      { t: "Search records start February 10, 2026", b: `Every answer before ${SEARCH_FROM} (75 of them) has an empty search record, though most of them cite links tagged by ChatGPT’s web search, so it did search. Search figures use the ${T.searchBase} answers from ${SEARCH_FROM} on. A search Yoast stores twice (in “query” and “queries”) counts once.` },
      { t: "Yoast’s “own site” citations", b: `Yoast tags ${N.yoastSelfCitations} citations as NYC Dental Smiles’ own, ${N.yoastSelfOnLicense} of them on New York State’s license lookup. None is nycdentalsmiles.com, so its “cited” figure for NYCDS is likely a false match too.` },
      { t: "Competitor names are reliable", b: `${pct(N.competitorMatch, 1)} of the practices Yoast lists appear in the answer text. This report still counts only names found in the text.` },
      { t: "Counting rules", b: "Name variants are merged (“Centre Dental” and “Centre Dental NYC”; NYU’s college and faculty practice), and a practice counts once per answer. Sources are grouped by domain into 6 kinds; domains not on a list go by the organization Yoast links them to, and listing, review and press hosts that Yoast links to a practice (Trustpilot, BBB, Demandforce, newswires) count as listings or press. Ranking and “top 5” list sites count as directories. A check by hand on December 9 moved 42 domains the patterns had filed under the wrong kind, among them 3 ranking sites that had counted as practice websites; the list is in report_data.py. Reasons are matched with keyword patterns on the passage next to each name, so treat them as close estimates. Rules: report_data.py and reasons.py in the analysis folder delivered with this route." },
      { t: "Citations: 2,212 in the answers, 1,603 in Yoast’s list", b: `Yoast’s citation list for each scan holds ${fmt(N.yoastCitationList)} entries in all (the figure in the Data dashboard and the workbook). The answers themselves carry ${fmt(T.citations)} citation links, counting a page each time an answer cites it. This report counts the links in the answers, so its source figures differ from the dashboard’s.` },
      { t: "Model versions", b: "Yoast reports the model from December 16, 2025: gpt-5 to December 30, gpt-5.2 from January 6, 2026, gpt-5.6-luna from November 24, 2026. No reading on October 28, 2025." },
      { t: "A single answer per question per week", b: "ChatGPT’s answers vary by run, user and location. Each reading is a single sample, which is why the report looks at patterns across 58 weeks." },
      { t: "How the site was read", b: `Every page in the sitemap (${SITE.sitemapPages}), robots.txt, llms.txt, the homepage markup and the November 13 redirect list, fetched in Chrome on ${SITE.checkedOn} at about 1 request a second (the site firewall blocks fast crawls). Redirects were checked without query strings, since Yoast redirects don’t fire with them. Re-checked the same way after each round of December 8 fixes (redirects, links, homepage markup, titles and descriptions, headings, search settings, footer, alt text; claude/nycds/site-fixes-2026-12.md). Script: make_site_figures.py in the analysis folder.` },
      { t: "Files", b: "NYCDS ChatGPT Visibility - Yoast Raw Data.xlsx (every answer, mention and citation), the Data dashboard, and claude/nycds/yoast-chatgpt-lifetime-audit.md." },
    ],
  },

  detail: {
    title: "About this report",
    lede: "How the report is built, and how to read it.",
    panels: [
      {
        id: "source",
        title: "Where the answers come from",
        rows: [
          ["Source", "Yoast AI Brand Insights, which asks ChatGPT the same 5 questions every week and keeps each full answer, the searches ChatGPT ran and the sources it cited."],
          ["Period", `${longDate(FIG.first)} to ${longDate(FIG.last)}: ${FIG.weeks} weekly readings. No reading on October 28, 2025.`],
          ["The questions", FIG.questions.map((x) => x.q).join(" ")],
          ["Read", `${FIG.readOn}, by Figment Creative. All ${T.answers} answers were read in full.`],
          ["Site read", `nycdentalsmiles.com read page by page on ${SITE.checkedOn}: all ${SITE.sitemapPages} pages in its sitemap, robots.txt and llms.txt.`],
        ] as [string, string][],
        faq: [] as { q: string; a: string }[],
      },
      {
        id: "count",
        title: "How we count",
        rows: [
          ["Named", "A practice counts as named when its name appears in the answer. Different spellings of one practice count together, and a practice counts once per answer."],
          ["Searched first", `ChatGPT ran at least 1 web search before answering. Searches are on record from ${SEARCH_FROM}, so these figures cover the ${T.searchBase} answers since then.`],
          ["Sources", "Every link ChatGPT cited, grouped by website into 6 kinds: practice websites; dental schools and hospitals; directories and review sites; associations, licensing and government; product and insurer sites; news, research and other."],
          ["Reasons", "The line or two written next to each practice’s name, checked for 9 kinds of reason. A mention can give several."],
          ["Practice names", "As ChatGPT gives them."],
        ] as [string, string][],
        faq: [
          { q: "Why these 5 questions?", a: "They’re the questions set up for NYC Dental Smiles in the tracking tool: what a patient might ask when choosing a dentist in Manhattan. They stay the same every week, so the weeks can be compared." },
          { q: "Does ChatGPT give everyone the same answer?", a: `No. Answers vary from one run to the next, and with the person asking and where they are. Each reading here is 1 answer per question per week, so the report looks at patterns across ${FIG.weeks} weeks rather than at any single week.` },
          { q: "Will the site work get NYC Dental Smiles named?", a: "It makes the site easy for ChatGPT to read and quote, which raises the odds. Who ChatGPT names also depends on listings, reviews and other sites, and every answer is a new run, so no one can promise a mention." },
          { q: "Why might a tracking tool show NYC Dental Smiles as mentioned?", a: "Some tools match parts of a name, such as “NYC” or “dental”, and count that as a mention. This report counts a practice only when its name appears in the answer." },
        ],
      },
      {
        id: "weeks",
        title: "Every week",
        rows: [] as [string, string][],
        faq: [] as { q: string; a: string }[],
        table: true,
      },
    ],
    weekNote: `– Searches not on record before ${SEARCH_FROM}.`,
    weekCols: pick(
      ["Week", "Model", "Practices named", "Sources cited", "Answers that searched", "Yoast “Found”", "NYCDS named"],
      ["Week", "Model", "Practices named", "Sources cited", "Answers that searched"],
    ),
  },

  footer: `NYC Dental Smiles in ChatGPT, ${longDate(FIG.first)} to ${longDate(FIG.last)}`,
};
