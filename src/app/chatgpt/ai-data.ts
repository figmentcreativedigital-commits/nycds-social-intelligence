import { FIG } from "./ai-figures";
import { SITE } from "./site-figures";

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
   then where NYC Dental Smiles stands, the patterns that get a practice
   named, and how the report is built.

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
  { id: "questions", label: "Questions" },
  { id: "searches", label: "Searches" },
  { id: "sources", label: "Sources" },
  { id: "names", label: "Who it names" },
  { id: "reasons", label: "Why" },
  { id: "nycds", label: "NYC Dental Smiles" },
  { id: "learned", label: "What gets a practice named" },
  { id: "site", label: "Site work" },
  { id: "moves", label: "Next moves", internalOnly: true },
  { id: "notes", label: "Data notes", internalOnly: true },
  { id: "detail", label: "About" },
];
export const NAV = ALL_SECTIONS.filter((x) => IS_INTERNAL || !x.internalOnly);
export const has = (id: string) => NAV.some((n) => n.id === id);

export { FIG, SITE };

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
  period: `${longDate(FIG.first)} – ${longDate(FIG.last)}`,

  hero: {
    kicker: `ChatGPT, ${FIG.weeks} weekly readings: ${longDate(FIG.first)} – ${longDate(FIG.last)}`,
    headline: "How ChatGPT chooses the Manhattan dentists it recommends",
    deck: `Every week, ChatGPT is asked the same 5 questions a patient might ask about finding a dentist in Manhattan. We read all ${T.answers} answers: what it looked up, which sites it read, which practices it named and what it said about them. NYC Dental Smiles has not been named yet, and the answers show what earns a place.`,
    meta: `Prepared for Dr. Edgard El Chaar. Read ${FIG.readOn}. Each week holds 1 answer per question; ChatGPT’s web searches are on record from ${SEARCH_FROM}.`,
    go: "Where NYC Dental Smiles stands",
    go2: "The work on the site",
    internalNote: `Internal build. Yoast’s dashboard marks NYC Dental Smiles as found in ${N.yoastFound} of these ${T.answers} answers; none of them names the practice (Data notes). The client build says “not named yet” and leaves the tracking-tool detail out, apart from one neutral FAQ.`,
  },

  howTo: "Each chapter opens with what the answers show. Hover a bar, cell or square for its exact figure; every chart has a table view.",

  path: [
    { step: "Asked", v: fmt(T.answers), label: "answers read", sub: `5 questions a week for ${FIG.weeks} weeks`, href: "#questions" },
    { step: "Looked up", v: share(T.searched, T.searchBase), label: "searched the web first", sub: `${T.searched} of ${T.searchBase} answers since ${shortDate(T.searchStart)}`, href: "#searches" },
    { step: "Read", v: pct(kind("practices").share), label: "of its sources were practice websites", sub: `The largest group: ${fmt(kind("practices").citations)} of ${fmt(T.citations)} citations`, href: "#sources" },
    { step: "Named", v: fmt(T.practicesNamed), label: "practices named", sub: `${once} of them only once`, href: "#names" },
    { step: "Explained", v: pct(reason("location").share), label: "of mentions say where the practice is", sub: `Then its treatments (${pct(reason("services").share)}) and technology (${pct(reason("tech").share)})`, href: "#reasons" },
  ],

  questions: {
    n: "01",
    title: "The questions",
    h: "3 of the 5 questions bring back a list of practices. The other 2 mostly bring back advice.",
    b: `The questions about the best practices, the most modern treatments and top-rated services named practices in ${listNamed} of their ${listAnswers} answers, about 5 at a time. The cosmetic question has not named a practice in ${FIG.weeks} weeks: ChatGPT answers it with a checklist. The technology question names one now and then, in ${q("tech").withPractices} of ${FIG.weeks} weeks. Recommendations happen in the list answers; the checklists describe what patients are told to look for.`,
    cards: [
      { k: "Answers read", v: fmt(T.answers), c: `5 questions a week for ${FIG.weeks} weeks` },
      { k: "List answers that named practices", v: share(listNamed, listAnswers), c: `${listNamed} of ${listAnswers}` },
      { k: "Practices in a list answer", v: String(Math.round(Number(listPer))), c: "on average" },
      { k: "Cosmetic answers that named a practice", v: "0", c: "It gives a checklist instead" },
    ],
    profile: {
      title: "What each question brings back",
      sub: `${FIG.weeks} weekly answers to each question`,
      cols: ["Weeks it named practices", "Practices per answer", "Sources per answer"],
      note: "Practices per answer and sources per answer are averages over every week, including weeks with none, rounded to whole numbers (the table view has 1 decimal). Hover or tap a sources figure to see the sites ChatGPT cited most for that question.",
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
    h: "Before it answers, ChatGPT checks the places a careful patient would.",
    b: `ChatGPT’s web searches are on record from ${SEARCH_FROM}. Since then it searched first in ${T.searched} of ${T.searchBase} answers (${share(T.searched, T.searchBase)}), running ${T.searchesPerSearchingAnswer} searches each time on average. It looked for review sites, technology, “best dentist” lists and the NYU and Columbia faculty practices about equally often, then for dentist directories and license checks. The searches it repeated most were Yelp’s best dentists in Manhattan and the American Dental Association’s Find-a-Dentist directory, ${YELP} times each.`,
    cards: [
      { k: "Answers that searched first", v: share(T.searched, T.searchBase), c: `${T.searched} of ${T.searchBase}, since ${shortDate(T.searchStart)}` },
      { k: "Searches in each of those answers", v: String(T.searchesPerSearchingAnswer), c: "on average" },
      { k: "Most repeated searches", v: String(Math.max(YELP, ADA)), c: "each: Yelp’s best dentists and the ADA’s Find-a-Dentist" },
      { k: "Searches for New York magazine’s list", v: String(NYMAG), c: "of the best dentists in Manhattan" },
    ],
    kinds: { title: "What it searched for", sub: `Share of the ${T.searched} answers that searched; one answer can search for several things` },
    terms: { title: "The searches it repeated most", sub: `As ChatGPT typed them, with the number of times run` },
  },

  sources: {
    n: "03",
    title: "What it reads",
    h: "Practices’ own websites are what it cites most.",
    b: `The answers cite ${fmt(T.citations)} sources from ${T.sites} websites. ${fmt(kind("practices").citations)} of those citations (${pct(kind("practices").share)}) link to practice websites, ${T.practiceSites} different sites, more than any other kind. Associations, licensing and government sites come next (${pct(kind("assoc").share)}), then directories and review sites (${pct(kind("dirs").share)}) and dental schools and hospitals (${pct(kind("schools").share)}). A few sites appear almost every week: Zocdoc in ${zocdoc.weeks} of ${FIG.weeks} weeks, the ADA’s Find-a-Dentist in ${adaDir.weeks} and New York State’s license lookup in ${license.weeks}. When ChatGPT describes a practice, it is usually reading that practice’s own website.`,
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
    h: `${T.practicesNamed} practices have been named, and the list is spread wide.`,
    b: `The 10 most-named practices hold ${pct(T.top10share)} of all mentions, and ${once} practices were named just once. Each question has its own leaders: 209 NYC Dental for the best practices and top-rated services, Centre Dental NYC and CitySpire Dental for modern treatments. Those 2 were first named in ${monthName(centre.first)} and ${monthName(cityspire.first)} ${cityspire.first.slice(0, 4)}, and they are the 2 most-named practices of the last ${FIG.recent.weeks} weeks.`,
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
    h: "It says where a practice is, what it does and what it uses.",
    b: `Each time ChatGPT names a practice, it adds a line or two about it. Across those ${fmt(FIG.reasons.mentions)} mentions, ${pct(reason("location").share)} give the neighborhood, ${pct(reason("services").share)} name treatments the practice offers and ${pct(reason("tech").share)} name its technology. Hours and same-day care, reviews, and specialists come next, each in about 1 in 4. The details are specific and usually come from the practice’s own pages: counts, named tools and opening hours.`,
    cards: [
      { k: "Mentions read", v: fmt(FIG.reasons.mentions), c: "each line written next to a practice’s name" },
      { k: "Mentions that name technology", v: pct(reason("tech").share), c: `${reason("tech").mentions} of ${fmt(FIG.reasons.mentions)}` },
    ],
    chart: { title: "What it says about the practices it names", sub: `Share of ${fmt(FIG.reasons.mentions)} mentions giving each kind of reason; a mention can give several` },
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
    h: "NYC Dental Smiles hasn’t been named yet. Its website already describes much of what ChatGPT looks for.",
    b: `In ${FIG.weeks} weeks, ChatGPT has not named NYC Dental Smiles in an answer or cited nycdentalsmiles.com. The details it gives for the practices it does name (the neighborhood, the treatments, the technology, specialists, an in-house lab) are all described on nycdentalsmiles.com. The answers show where ChatGPT finds those details: practice websites that state them plainly, and the listings it checks.`,
    cards: [
      { k: "Answers naming NYC Dental Smiles", v: String(N.named), c: `of ${T.answers}` },
      { k: "Citations of nycdentalsmiles.com", v: String(N.siteCited), c: `of ${fmt(T.citations)}` },
    ],
    table: {
      title: "What ChatGPT describes, and what nycdentalsmiles.com says",
      cols: ["In the answers", "On nycdentalsmiles.com"],
      rows: [
        {
          t: "A neighborhood patients know",
          seen: `${pct(reason("location").share)} of mentions say where the practice is.`,
          has: `The site lists 4 offices: ${SITE.llms.offices.slice(0, 3).join(", ")} and the ${SITE.llms.offices[3]}.`,
        },
        {
          t: "The treatments it offers",
          seen: `${pct(reason("services").share)} of mentions name treatments, such as implants, veneers, Invisalign or crowns.`,
          has: "The site lists comprehensive care, cosmetic and restorative dentistry, prosthodontics, Invisalign and implant dentistry.",
        },
        {
          t: "Technology, named specifically",
          seen: `${pct(reason("tech").share)} of mentions name a practice’s technology: 3D imaging, digital scans, same-day crowns, lasers.`,
          has: "The site describes digital smile previews with a trial smile, full-mouth digital scans and 3D planning for Invisalign.",
        },
        {
          t: "Specialists under one roof",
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
          has: "Home and About show the practice’s Google reviews: Rated 5.0 Stars on Google (370).",
        },
      ],
      source: "NYC Dental Smiles details from nycdentalsmiles.com, read November 17, 2026; reviews read December 8, 2026.",
    },
    internal: [
      `Yoast’s dashboard has marked NYC Dental Smiles “Found” in ${N.yoastFound} of these answers; none of them names the practice (Data notes). The client text doesn’t mention it.`,
      "The reviews row uses the 370 Google reviews on Home and About (widget added Dec 4). The homepage markup said 344 until December 8, when it was set to 370; the default description no longer gives a count.",
      `Recognition is left out of the table: training, credentials and awards come up in ${pct(reason("credentials").share)} of mentions. Dr. El Chaar’s Manhattan Magazine Top Doctor 2025 is a different list from the New York magazine list ChatGPT searched (${NYMAG} times).`,
      "The site work is in the breakout after What gets a practice named; its internal box lists what is still open on the site.",
    ],
  },

  learned: {
    title: "What gets a practice named",
    lede: `5 patterns from ${FIG.weeks} weeks of answers.`,
    items: [
      { t: "Be an answer to the list questions", v: share(listNamed, listAnswers), vl: "of list answers name practices", b: `Practices are named in answers about the best practices, modern treatments and top-rated services: ${listNamed} of those ${listAnswers} answers named at least 1. The cosmetic and technology questions mostly get checklists.` },
      { t: "A clear website is the main evidence", v: pct(kind("practices").share), vl: "of citations are practice websites, the largest group", b: "ChatGPT repeats what a practice says about itself when the page says it plainly: the treatments, the tools, the neighborhood, the hours." },
      { t: "Listings confirm it", v: `${zocdoc.weeks} of ${FIG.weeks}`, vl: "weeks Zocdoc was cited", b: `Before answering, ChatGPT checks the ADA’s Find-a-Dentist, Zocdoc, Yelp and “best dentist” lists, and it cites Zocdoc almost every week.` },
      { t: "Specific details travel", v: pct(reason("tech").share), vl: "of mentions name technology", b: "Counts, named tools and opening hours are what it carries into its answers, usually with a link to the practice’s own page." },
      { t: "The list keeps changing", v: String(T.practicesNamed), vl: "practices named", b: `${once} practices were named just once. Centre Dental NYC and CitySpire Dental were first named in ${monthName(centre.first)} and ${monthName(cityspire.first)} 2026 and now lead the modern-treatment answers.` },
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
      lede: "The site work makes sure that when ChatGPT or Google reads nycdentalsmiles.com, it finds clear, correct facts. It doesn’t decide which practices ChatGPT names. The answers show why.",
      own: { label: "Practice websites", note: "What a practice’s own site supplies" },
      rest: { label: "Every other kind of site", note: "Listings, associations, review sites, dental schools and news" },
      points: [
        { v: pct(kind("practices").share), vl: "of citations go to practice websites", b: "This is the part the site work covers. When ChatGPT describes a practice, it mostly repeats what that practice’s own pages say, so clear, complete pages are the base." },
        { v: pct(1 - kind("practices").share), vl: "come from other sites", b: `Zocdoc was cited in ${zocdoc.weeks} of ${FIG.weeks} weeks, the ADA’s Find-a-Dentist in ${adaDir.weeks} and New York State’s license lookup in ${license.weeks}. What those sites say about a practice shapes the answer as well.` },
        { v: `${once} of ${T.practicesNamed}`, vl: "practices were named only once", b: "The answers change from week to week, and no setting or service can promise a place in them. A complete site improves the odds; it can’t guarantee a mention." },
      ],
      close: "The site work is necessary, and it isn’t enough on its own. Being named depends on the site and on the other places ChatGPT reads: complete listings, a steady flow of reviews, and mentions on lists and in the press. That builds over months, not weeks.",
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
          { d: "Oct 14", t: "New robots.txt and llms.txt", b: `robots.txt points Google to the sitemap and welcomes AI tools. llms.txt, rewritten at ${SITE.llms.kb} KB, describes the services, doctors, 4 offices and common questions. The sitemap was submitted to Google.`, tag: "Access" },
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
          { d: "Dec 4", t: "Google reviews on the site", b: "Home and About show the practice’s Google reviews, with the line Rated 5.0 Stars on Google (370).", tag: "Reviews" },
          { d: "Dec", t: "A single name on every Google listing", b: "The 4 office listings read NYC Dental Smiles with the neighborhood: Plaza District, Murray Hill, Lenox Hill and 5th Avenue.", tag: "Listings" },
          { d: "Dec 7", t: "58 weeks of ChatGPT answers read", b: "This report.", tag: "Audit" },
          { d: "Dec 8", t: "Homepage markup, old addresses and page titles", b: `The homepage’s structured data now lists each office’s phone number and the 370-review rating. ${SITE.sweep.plainOf - 1 + SITE.sweep.regexOf} more old addresses, such as /contact and /our-team, land on the right pages, and the menu’s Locations link goes straight to the page. 15 core pages have new titles that name the service and Manhattan, such as Dental Implants in Manhattan.`, tag: "Access" },
          { d: "Dec 8", t: "One main heading per page, and clearer links", b: "Home, About, Why NYC Dental Smiles, Our Doctors and every blog post now have a single main heading, with the design unchanged. On Our Doctors it now reads Our Dentists in Manhattan. The homepage markup now uses the same references as the doctor and service pages and lists the 7 current doctors. The footer links to Doctors, Technology and the Blog, and the author archive and booking page are kept out of search.", tag: "Structure" },
          { d: "Dec 8", t: "Image descriptions", b: "42 photos and illustrations now carry written descriptions that search engines, AI tools and screen readers can read: the 4 office illustrations with their addresses, the technology photos, the doctor videos and Dr. Farahani’s before-and-after cases. The footer’s Locations link now goes to the Locations page.", tag: "Access" },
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
        { t: "Google reviews on the site", v: "370", b: "Rated 5.0, on Home and About." },
        { t: "A single name on Google", v: "4", b: "Office listings named NYC Dental Smiles with the neighborhood." },
      ],
    },
    open: {
      title: "Still open on the site",
      items: [
        { t: "The Manhattan guide", b: "/choosing-a-dentist-in-manhattan/ returns 404: the page built on November 17 for the 5 tracked questions isn’t published. Held on December 8; its review line needs 370 before it goes live." },
        { t: "No office pages", b: "The 4 offices share /locations/. The homepage markup now points each office to /locations/#murray-hill and so on, the same IDs the doctor and service pages use. 66% of ChatGPT’s mentions name the neighborhood." },
        { t: "Titles and descriptions", b: `Done December 8 for 15 core pages (Home is now “${SITE.homepageTitle}”), and the default description no longer gives a review count. The “NYC Dental Smile” typo in 5 post titles was fixed too (${SITE.singularBrandTitles} left). The ${SITE.defaultDescriptions} pages on the default description are the legal pages, which is fine.` },
        { t: "Headings", b: `Fixed December 8: Home, About, Why NYCDS, Our Doctors and every post now have 1 H1, with the design unchanged (2 classes in the global styles CSS, nycds-h1-look and nycds-h2-look, keep the old sizes). Our Doctors’ H1 is “Our Dentists in Manhattan” (it was the H2 “Trusted Team”). Only the ${SITE.noH1} legal pages have none: ${SITE.noH1Pages.join(", ")}.` },
        { t: "Archives and leftover pages", b: `/author/walter/ and /murray-hill-booking/ are set to noindex and out of the sitemap (Dec 8), which now lists ${SITE.sitemapPages} pages. /category/services/ forwards to /blog/. /patient-stories/ is still published but redirected to Home.` },
        { t: "Older content and images", b: `${SITE.posts2023} of ${SITE.posts} posts were last updated in 2023. Alt text was added to 42 image files on December 8; of the ${SITE.images} images on the ${SITE.sitemapPages} pages (header and footer counted on every page), ${SITE.imagesNoAlt} have empty alt text: ${SITE.imagesDecorative} decorative (2 monograms and the quote marks, correctly empty) and ${SITE.imagesVideoPosters} doctor video posters, where the player template writes alt="" and the player’s own label names the doctor. The footer links to Doctors, Technology, Blog and Locations (${SITE.footerLocations}).` },
        { t: "Dr. Farahani’s case 2 looks swapped", b: "On his page, case 2 (Veneers) shows the file named After-9.1.26 under Before and Before-9.1.26 under After, and the photos agree: the Before side shows the finished smile. Swap the 2 images in the doctor post’s Cases field once the practice confirms." },
        { t: "Measurement and listings", b: `${SITE.consentPlugin === "cookieadmin" ? "CookieAdmin is still on every page, so GA4 still undercounts (since Sep 30)." : "The consent plugin has changed; recheck GA4."} A note asking Johana to switch to WPConsent Lite (and upload the new llms.txt) was drafted on December 8. The 5th Avenue Business Profile still needs verification. Off the site: a December 8 web search found no Zocdoc, Yelp or Healthgrades page under NYC Dental Smiles, while WebMD, Vitals and NewPatients still list “Edgard El Chaar DDS PC” at 67 Park Ave.` },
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
      { t: "Publish the Manhattan guide", b: "“Choosing a dentist in Manhattan” (built Nov 17, claude/nycds/manhattan-guide) answers these exact 5 questions in the form ChatGPT quotes. Change its review line to 370 first (held on Dec 8). Its brief cited Yoast’s “1 of 5 found” baseline; that was a false match (Data notes), but the page targets the right questions either way." },
      { t: "Put the repeated facts on the NYCDS pages in plain text", b: "Each office’s neighborhood in its page title and first line (66% of mentions carry one), the 35th Street lab and its equipment by name and count, the specialists by name, opening hours, Dr. El Chaar’s Top Doctor recognition, and the Google rating (5.0, 370 reviews)." },
      { t: "Check the listings ChatGPT reads", b: `Zocdoc (cited ${zocdoc.weeks} of ${FIG.weeks} weeks), ADA Find-a-Dentist (searched ${ADA} times, cited ${FIG.topSites.find((x) => x.domain === "findadentist.ada.org")!.weeks} weeks), Yelp (searched ${YELP} times) and Healthgrades: one consistent practice name, all 4 offices, the services and the doctors. A December 8 web search found no profile under NYC Dental Smiles on Zocdoc, Yelp or Healthgrades, and older listings still read “Edgard El Chaar DDS PC” at 67 Park Ave (WebMD, Vitals, NewPatients).` },
      { t: "Get on the “best dentist” lists ChatGPT searches", b: `New York magazine’s list was searched ${NYMAG} times (it is not the Manhattan Magazine list Dr. El Chaar is on). Look at its timing and nomination route for the NYCDS doctors. Awards come up in only ${pct(reason("credentials").share)} of mentions, so this is a smaller lever than the website and listings.` },
      { t: "Ask Yoast to fix the brand match", b: `Its “Found” flag matches generic words (see Data notes). Ask for exact matching on “NYC Dental Smiles”, “New York City Dental Smiles” and the doctors’ full names. Until then, check each “Found” against the answer before reporting it.` },
      { t: "Clear the open site items", b: "What’s left on the site: office pages, the Manhattan guide and Dr. Farahani’s case 2 images. With Johana: the cookie banner switch and the llms.txt upload. The full list is in the Site work breakout." },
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
      { t: "Counting rules", b: "Name variants are merged (“Centre Dental” and “Centre Dental NYC”; NYU’s college and faculty practice), and a practice counts once per answer. Sources are grouped by domain into 6 kinds; domains not on a list go by the organization Yoast links them to, and listing, review and press hosts that Yoast links to a practice (Trustpilot, BBB, Demandforce, newswires) count as listings or press. Reasons are matched with keyword patterns on the passage next to each name, so treat them as close estimates. Rules: report_data.py and reasons.py in the analysis folder delivered with this route." },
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
          ["Period", `${longDate(FIG.first)} – ${longDate(FIG.last)}: ${FIG.weeks} weekly readings. There is no reading for October 28, 2025.`],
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
          { q: "Will the site work get NYC Dental Smiles named?", a: "It makes the site easy for ChatGPT to read and quote, which raises the odds. Which practices ChatGPT names also depends on listings, reviews and other sites, and every answer is a fresh run, so no one can promise a mention." },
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

  footer: `NYC Dental Smiles in ChatGPT, ${longDate(FIG.first)} – ${longDate(FIG.last)}`,
};
