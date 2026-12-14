/* ==========================================================================
   REVIEW DATA  ·  NYC Dental Smiles
   --------------------------------------------------------------------------
   The 3, 6 and 12-month review at /review. This is the only file that changes
   when the review moves forward a month; page.tsx in this folder holds the
   structure and styling, brand.ts the logo and monogram.

   Built the same way as the EEC review (ddspc-social-intelligence,
   src/app/review), with NYC Dental Smiles' own sources and brand.

   WINDOWS — rolling, each ending on the last full month (November 2026 here),
   each compared with the equal window just before it:
     3 months    Sep – Nov 2026        against Jun – Aug 2026
     6 months    Jun – Nov 2026        against Dec 2025 – May 2026
     12 months   Dec 2025 – Nov 2026   against Dec 2024 – Nov 2025 (nothing
                 is compared at 12 months this edition: every record or view
                 starts inside the year before)

   COVERAGE RULE (Walter, Nov 9) — a measure appears only in the windows its
   source fully covers, and is compared only where the earlier window is
   covered too. Nothing is shown empty: an uncompared figure carries the date
   its record starts. What each source covers, from the Dec 7 pull:
     Instagram views         from Aug 23, 2025 (Metricool's account timelines)
     Instagram interactions  post history from June 2025
     Reach, engagement rate  from Jun 12, 2026, so the 3-month view only
     Follower gains/losses   from Jan 2026
     Facebook views          every month since Dec 2024 (the pull's first month)
     Facebook page visits    from Mar 30, 2026
     Booking links           Dentrix links from Sep 12, 2025 (Murray Hill Oct
                             21); new links for each location from Sep 8, 2026
     Email                   every NYCDS email since Nov 2024 (none between
                             Dec 24, 2024 and Oct 14, 2025); confirmed opens on
                             every email from Apr 10, 2026. Walter, Nov 10: the
                             email view starts November 2025, so email is not
                             compared at 12 months and 2024 is not shown
     Search                  US only, from Oct 7, 2025
     Website (GA4)           out of the 3 windows: new visitors stop on
                             Sep 30, 2026 (see NOTES). Walter, Nov 10: a 2026
                             breakdown of where visits came from, January to
                             September, the same in every view (REFERRERS)

   US ONLY (Walter, Nov 9) — Search figures count the US only. Google lists
     only part of US search by page (163 of 539 clicks for Sep – Nov), so the
     client text gives no page figures. Walter, Nov 10: the client text does
     not say "US"; US is assumed. Internal notes still name it. Walter, Nov 10:
     no average position in the client view (not a marketing term); the
     internal build keeps it.

   SHORT LINKS — the NYCDS weekly basis: Short.io's unfiltered path view, which
     is the dashboard's Human clicks (the EEC review counts all clicks). Booking
     = the 4 Dentrix links and the 5 links created Sep 8, 2026 (4 to Weave,
     Murray Hill to the site's booking page), grouped by location. Website link
     clicks are held out of the client rows (see NOTES). Smile Pass, DDS-PC and
     unlisted paths are left out.

   SMILE PASS — out of the review (Walter, Nov 9: "The focus is NYCDS"),
     including the July 15, 2026 NYC Smile Pass announcement email and the
     November 30, 2026 Smile Pass Intro Offer (sent as NYC Smile Pass). One
     exception (Walter, Dec 11): its Facebook and Instagram ad campaigns, named
     plainly, in the ads section beside NYC Dental Smiles' own (ADS).

   FACEBOOK (Walter, Dec 11: "Leave that stretch out") — June 22 – July 31,
     2026 carries 20,051 of the year's 29,134 Facebook views, and GA4 shows
     Meta ad-tagged visits in it. So every Facebook figure leaves those 40
     days out, and the comparison is made a day (the period before then has
     fewer days). The full-stretch chart stays internal (NOTES).

   ADDED DECEMBER 11 (Walter: "I want all of it"; "the things you can't
     answer, leave out"):
     LinkedIn     Metricool (brand NYCDS), daily from March 20, 2026; posts'
                  views and interactions by publish date, read Dec 11
     Google       the practice's Business Profiles (Lenox Hill, Plaza
     listings     District, Murray Hill), read Dec 11 in Business Profile
                  Manager's Performance view, which shows the latest 6 months
                  (from July 2026). The 5th Avenue (Upper East Side) listing
                  is not verified, so it has no figures
     Instagram    follower ages from Metricool, as of November 30
     ages
     Top emails   Constant Contact, the Dec 9 read (same file as Email)
     By office    Short.io booking clicks by location (as in NOTES before)
     Reviews      what the year's written reviews mention: the homepage
     mentioned    widget feed (5-star reviews with text), read Dec 11 and
                  coded by hand; counts only, no names or quotes
     New          Weave appointment analytics, contact type New Patient,
     patients     completed appointments, read Dec 11 in the app; not
                  compared, like all appointments
     Website      the 2026 site work, from the Canva deck's slide 8 (its
     work         speaker notes hold the dates)
     AI search    a pointer to /chatgpt
     Ads          the 2026 Facebook and Instagram campaigns for NYC Dental
                  Smiles and NYC Smile Pass, from the Ads Manager exports
                  (Jan 1 – Dec 11; the December offer through Dec 13, read
                  Dec 14), the same in every view (ADS)
     Left out (could not be answered): Murray Hill booking form requests
     (they exist only as emails in the practice's appointments inbox).

   WEAVE (Walter, Dec 11: "add all of the key data from weave") — the
     practice's phone, texting and scheduling system, read Dec 11, 2026 in
     the logged-in app as monthly aggregates (no patient details). It covers
     Lenox Hill, Plaza District and Upper East Side; Murray Hill is not on it.
     Calls and texts start July 7–9, 2026, so their table rows are in the
     3-month view only; the 6 and 12-month chapter cards give July to
     November, labeled. Appointments (synced from the practice system) cover
     every month but are not compared: statuses changed at go-live and 2
     doctors retired in 2026 (see NOTES). The client text never names Weave ("the
     practice's phone and texting system"). Missed calls, no-shows and
     booking-request outcomes stay internal. Murray Hill's booking form keeps
     no record of its own (emails only); its count for the year is pending.
     Files: claude/nycds/weave-2026-12-11/ in the project.
     BY DOCTOR (Walter, Dec 14: "add what you can and where it makes sense"):
     completed and new-patient appointments by provider, Weave Appointment
     Analytics (past appointments, provider filter), read Dec 14; every
     window's total matches the Dec 11 figures (1,645 / 80, 3,310 / 149,
     6,870 / 301). Bars beside the Calls and texts chapter (APPT_DOC_BARS).
     Booking link clicks cannot be split by doctor: the Book with Dr. buttons
     use each office's link (see BOOKING_INTERNAL). Doctor-page search clicks
     stay internal, as Google lists only part of search by page.

   GOOGLE REVIEWS (Walter, Dec 11: "the widget on the NYCDS homepage is the
     authoritative place to get the total number of reviews") — the total and
     rating are the homepage Elfsight widget's Google sources, read Dec 11:
     Plaza District 307 (5.0), Lenox Hill 60 (5.0), Murray Hill 7 (3.9) = 374,
     weighted 4.98, shown as 5.0. New reviews by month cover the same 3
     listings: Weave for Lenox Hill and Plaza District (it also counts reviews
     with no text, which the widget feed leaves out), on Google's dates (1
     Plaza District review is July 30 on Google and August in Weave), plus
     Murray Hill's 3 from July 2026 (its other 4 are about 3 years old).
     Weave's Upper East Side listing is not in the widget (5 reviews, March to
     May 2025, none in the year). Compared at 3 and 6 months.

   SOURCES — read Dec 7, Dec 9 and Dec 11, 2026:
     scripts/review-pull.mjs --client nycds → pulls/review/nycds/2026-11.json
       (md5 05b67a52…, read Dec 7, 219 requests, self-check 13 of 14 against
       the ledgers, the 14th GA4 new visitors 3 against 1; Search and GA4 US
       only, all-country totals kept for the check)
     Constant Contact, read Dec 9 in the logged-in app (campaign details and
       each campaign's results) → pulls/review/nycds/2026-11-constant-contact.json.
       NYCDS = every sender other than EEC's ("Edgard El Chaar, DDS, PC",
       "DDS PC"), less the 2 Smile Pass emails: 49 sends, Nov 27, 2024 to
       Nov 5, 2026.
   ========================================================================== */

type Variant = "client" | "internal";
export const VARIANT: Variant =
  process.env.NEXT_PUBLIC_REPORT_VARIANT === "internal" ? "internal" : "client";
export const IS_INTERNAL: boolean = VARIANT === "internal";

export type WinId = "3m" | "6m" | "12m";

export const WINDOWS: { id: WinId; label: string; period: string; prior: string; months: string[]; priorMonths: string[] }[] = [
  { id: "3m", label: "3 months", period: "September – November 2026", prior: "June – August 2026",
    months: ["2026-09", "2026-10", "2026-11"], priorMonths: ["2026-06", "2026-07", "2026-08"] },
  { id: "6m", label: "6 months", period: "June – November 2026", prior: "December 2025 – May 2026",
    months: ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
    priorMonths: ["2025-12", "2026-01", "2026-02", "2026-03", "2026-04", "2026-05"] },
  { id: "12m", label: "12 months", period: "December 2025 – November 2026", prior: "December 2024 – November 2025",
    months: ["2025-12", "2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"],
    priorMonths: ["2024-12", "2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07", "2025-08", "2025-09", "2025-10", "2025-11"] },
];
/* The window the page opens on. 12 months is the annual frame Walter asked for. */
export const DEFAULT_WIN: WinId = "12m";

type SectionDef = { id: string; label: string; internalOnly?: boolean };
export const ALL_SECTIONS: SectionDef[] = [
  { id: "instagram", label: "Instagram" },
  { id: "worked", label: "What worked" },
  { id: "social", label: "Facebook, LinkedIn" },
  { id: "search", label: "Search" },
  { id: "listings", label: "Google listings" },
  { id: "website", label: "Website" },
  { id: "booking", label: "Booking" },
  { id: "email", label: "Email" },
  { id: "phone", label: "Calls" },
  { id: "reviews", label: "Reviews" },
  { id: "ads", label: "Ads" },
  { id: "work", label: "Website work" },
  { id: "numbers", label: "All numbers" },
  { id: "notes", label: "Data notes", internalOnly: true },
  { id: "detail", label: "About" },
];
export const NAV = ALL_SECTIONS.filter((x) => IS_INTERNAL || !x.internalOnly);
export const has = (id: string) => NAV.some((n) => n.id === id);

const pick = <T,>(internal: T, client: T): T => (IS_INTERNAL ? internal : client);

/* Counts of 10,000 or more are shortened in the report text: rounded up to 3
   significant figures, so a figure is never shown below its true value and
   never 1% above it (Walter, Nov 9): 141,915 → 142k, 13,375 → 13.4k, 20,000 → 20k.
   Below 10,000 the exact count is shown. Data tables and chart tooltips keep
   exact counts. The same function as the EEC review. */
export const short = (v: number): string => {
  const a = Math.abs(v), sign = v < 0 ? "−" : "";
  if (a < 10000) return sign + a.toLocaleString("en-US");
  // Round up to 3 significant figures: 12.1k, 336k, 1.24M, 12.4M.
  if (a < 100000) return `${sign}${Math.ceil(a / 100) / 10}k`;
  if (Math.ceil(a / 1000) < 1000) return `${sign}${Math.ceil(a / 1000)}k`;
  if (a < 9990000) return `${sign}${Math.ceil(a / 10000) / 100}M`;
  if (a < 99900000) return `${sign}${Math.ceil(a / 100000) / 10}M`;
  return `${sign}${Math.ceil(a / 1000000)}M`;
};

/* The last day every view covers, for the footer and the search table. */
const THROUGH = "November 30, 2026";

/* ---------------------------------------------------------------- THE LEAD */
/* One headline per window; the switch shows one at a time. Only internalNote
   is internal. The figures under the headline are the JOURNEY row below. */
type Lead = { kicker: string; headline: string; deck: string; internalNote: string; against: boolean };

const LEAD: Record<WinId, Lead> = {
  "12m": {
    kicker: "The year to November 30, 2026",
    against: false,
    headline: "2,798 clicks from Google search and 2,455 booking link clicks over the year.",
    deck: `Clicks from Google ran above 200 every month from January to October. Instagram views reached ${short(141915)}, and emails were delivered ${short(32560)} times.`,
    internalNote:
      `Nothing compares at 12 months: the Instagram, booking and search records start August to October 2025, and email is shown from November 2025 (Walter, Nov 10), so its year before would reach into 2024 (December 2024 – November 2025 read 22,939 delivered and 464 clicks, 353 of them on the October 14, 2025 new-website email). Search leads the headline now, as booking never leads. Facebook is held out of the client view until Walter confirms what ran June 22 – July 31. Booking merges the 4 Dentrix links (from September 2025) with the 5 links of September 8, 2026 (619 clicks). Website link clicks are held out of the client rows.`,
  },
  "6m": {
    kicker: "June – November 2026",
    against: true,
    headline: "Instagram views rose 56% and email clicks more than tripled against December to May.",
    deck: "Email clicks rose to 243 from 66, far faster than deliveries, which doubled, so the click rate rose to 1.11% from 0.62%. Booking link clicks reached 1,591, with each location’s new booking link live from September 8.",
    internalNote:
      `Views hold up without July: 13,833 a month against 9,233 (+49.8%). Booking stays out of the lead: 1,591 against 864 includes 619 on the September 8 links; the 4 Dentrix links read 972 against 864 (+12.5%). Search clicks −3.4%: June and July were the 2 highest months on record, and November fell to 135; without November, 248.0 a month against 237.2 (+4.6%). Responses +83.7%: 71 pieces against 55, and 26.5 a piece against 18.7, so each piece drew more as well as more pieces going out. Name searches fall with Dr. El Chaar searches (514 appearances against 178): without them 15.4% against 15.6%. December to May had no email in March. Facebook held out.`,
  },
  "3m": {
    kicker: "September – November 2026",
    against: true,
    headline: "Instagram responses nearly doubled against June to August.",
    deck: "Dr. Tamay’s September and November reels drew the most responses of the year. Booking link clicks reached 1,025, with each location’s new booking link live from September 8.",
    internalNote:
      "Booking stays out of the lead: 1,025 against 566 includes 619 on the September 8 links; the 4 Dentrix links read 406 against 566 (−28.3%). Search clicks −35.5% and appearances −70.4%: June and July were the 2 highest months on record, and November fell to 135 (most of the drop is in searches Google does not list; see Data notes). Views −8.8%, level without July (13,756 a month against 13,949, −1.4%). Name searches clicked 14.5% against 11.7% rests on searches for Dr. El Chaar dropping away (22 appearances against 492); clicks 140 against 217. Email clicks +5.9% on +57.9% deliveries. Responses: 38 pieces against 33, 32.5 a piece against 19.7. Facebook held out (June – August holds June 22 – July 31).",
  },
};

/* ------------------------------------------------------------- THE JOURNEY */
/* The row under the headline: one figure per chapter, in the order people
   meet the practice. No change percentages here (the chapters carry them,
   with their context). Booking gives the new links' share, not a comparison
   (the earlier and new link sets differ between windows). The website
   figure is January to September 2026 in every view. */
export type Step = { href: string; step: string; label: string; v: string; sub: string };

const WEB_STEP: Step = { href: "#website", step: "Visited", label: "Website visits, January to September", v: "3,996", sub: "2026, the same in every view" };
const JOURNEY: Record<WinId, Step[]> = {
  "3m": [
    { href: "#instagram", step: "Seen", label: "Instagram views", v: short(41268), sub: `Against ${short(45248)}` },
    { href: "#search", step: "Found", label: "Clicks from Google", v: "539", sub: "Against 836, which included the 2 highest months" },
    WEB_STEP,
    { href: "#booking", step: "Clicked to book", label: "Booking link clicks", v: "1,025", sub: "619 of them on the new links" },
    { href: "#email", step: "Kept in touch", label: "Email clicks", v: "125", sub: "Against 118, on 58% more deliveries" },
    { href: "#reviews", step: "Recommended", label: "New Google reviews", v: "15", sub: "Against 13" },
  ],
  "6m": [
    { href: "#instagram", step: "Seen", label: "Instagram views", v: short(86516), sub: `Against ${short(55399)}` },
    { href: "#search", step: "Found", label: "Clicks from Google", v: "1,375", sub: "Against 1,423 for December to May" },
    WEB_STEP,
    { href: "#booking", step: "Clicked to book", label: "Booking link clicks", v: "1,591", sub: "619 of them on the new links" },
    { href: "#email", step: "Kept in touch", label: "Email clicks", v: "243", sub: "Against 66, on more than twice the deliveries" },
    { href: "#reviews", step: "Recommended", label: "New Google reviews", v: "28", sub: "After none from December to May" },
  ],
  "12m": [
    { href: "#instagram", step: "Seen", label: "Instagram views", v: short(141915), sub: "With 2,911 responses" },
    { href: "#search", step: "Found", label: "Clicks from Google", v: "2,798", sub: "The top search was the practice’s name" },
    WEB_STEP,
    { href: "#booking", step: "Clicked to book", label: "Booking link clicks", v: "2,455", sub: "619 of them on the new links" },
    { href: "#email", step: "Kept in touch", label: "Email clicks", v: "309", sub: `From ${short(32560)} deliveries` },
    { href: "#reviews", step: "Recommended", label: "New Google reviews", v: "28", sub: "374 by December 11, rated 5.0" },
  ],
};

/* --------------------------------------------------------------- THE BRIEF */
const BRIEF = [
  { role: "The windows", text: "Each view ends November 30, 2026. 3 months is September to November, 6 months is June to November, and 12 months is December 2025 to November 2026. The review moves forward each month." },
  { role: "The comparison", text: "Each figure is compared with the equal period before it. Where that period has no full record, the figure stands alone with its start date. Email is shown from November 2025, so it is compared at 3 and 6 months only. The 12-month view gives each figure on its own. Calls, texts, review invitations and Google listing figures are recorded from July 2026, and appointments are not compared, as the practice’s appointment records changed that month. Facebook views are compared a day, as the period before leaves out a stretch of days." },
  { role: "What is left out", text: "Website visits are shown for January to September 2026 while visit tracking from October on is confirmed. Facebook figures leave out June 22 to July 31, 2026, while we confirm that stretch, and 181 website visits from June and July are left out for the same reason. Calls, texts and appointments cover Lenox Hill, Plaza District and Upper East Side; Murray Hill is not on the practice’s phone and texting system. Google reviews and Google listing figures cover Lenox Hill, Plaza District and Murray Hill." },
];

/* -------------------------------------------------------------- THE NUMBERS */
/* Rows per window, in display order; groups render in the order they first
   appear. `prior` and `c` together, or `na` alone: never neither. Changes are
   percent for totals, points for rates, and a plain difference for net
   followers. Every note is client-visible unless it sits in noteInternal. */
export type Row = { group: string; k: string; v: string; prior?: string; c?: string; na?: string; note: string; noteInternal?: string };

const BOOK_DEF = "Clicks on each location’s booking links.";
const NEW_LINKS = "Each location also has a new booking link from September 8, 2026, and clicks on both count.";
const CLICKS_DEF = "People who clicked, counted once per email.";
const CONF_DEF = "Confirmed opens as a share of delivered emails";
const NAME_DEF = "Searches naming the practice or one of its doctors";
const SHORTIO_INT = "Short.io unfiltered path view (Human clicks), as the weekly report; every month read December 7.";
/* Walter, Nov 10: the email view starts November 2025, with no 2024. */
const EMAIL_FROM = "Shown from November 2025";
const EMAIL_12M_INT = "Not compared: the email view starts November 2025 (Walter, Nov 10), and the year before would reach into 2024. December 2024 – November 2025 read 22,939 delivered and 464 clicks, 353 of them on the October 14, 2025 new-website email.";
const SMILE_OUT = "Both Smile Pass emails are left out: the July 15 announcement (729 delivered, 7 clicks) and the November 30 intro offer (12 delivered).";
/* Weave (Dec 11). The client text says "the practice's phone and texting system". */
const LOC3 = "Lenox Hill, Plaza District and Upper East Side";
const WEAVE_FROM = "Recorded from July 2026";
const WEAVE_INT = "Weave analytics, read December 11 in the logged-in app (monthly aggregates).";
const CALLS_DEF = `Calls to ${LOC3} answered by the practice’s team. Murray Hill is not on the practice’s phone and texting system.`;
const APPT_DEF = `Appointments completed at ${LOC3}, from the practice’s schedule.`;
const APPT_NOT = "Not compared with earlier periods, as the practice’s appointment records changed in July 2026.";
const APPT_INT = "Weave appointment analytics (past appointments, synced from the practice system), read December 11.";
const REV_LOC = "Lenox Hill, Plaza District and Murray Hill";
const REV_DEF = `Reviews posted on the practice’s Google listings for ${REV_LOC}.`;
const INV_FROM = "Sent from July 2026";
const INV_DEF = "Texts inviting patients to leave a review, sent by the practice’s texting system for Lenox Hill, Plaza District and Upper East Side.";
const INV_INT_JN = "July 144, August 286, September 262, October 270, November 338; 66 clicked.";
/* Added December 11 (see the header). */
const FB_OUT = "June 22 to July 31, 2026 is left out while we confirm that stretch.";
const FB_INT = "Metricool account/page_media_view from the December 7 pull, summed by day in New York time, with the 40 days of June 22 – July 31 left out.";
const LI_FROM = "Recorded from March 20, 2026";
const LI_INT = "Metricool LinkedIn (brand NYCDS), read December 11: each post’s impressions, reactions, comments, clicks and shares, by publish date; followers from the daily account timeline.";
const GBP_FROM = "Recorded from July 2026";
const GBP_INT = "Google Business Profile Performance, read December 11 in Business Profile Manager (Walter’s logged-in Chrome), by listing and month. Google’s view offers the latest 6 months only, July – December 2026, so nothing compares yet.";
const NEWPT_DEF = `Completed appointments for patients new to the practice, at ${LOC3}.`;
const NEWPT_INT = "Weave appointment analytics, contact type New Patient, past appointments, read December 11 in the app: September – November 80 completed of 93 scheduled, June – November 149 of 181, December 2025 – November 2026 301 of 348; so June – August 69 and December – May 152. Weave flags its no-show and confirmation rates as out of normal range on this view (status mapping), which is one more reason not to compare.";

const NUMBERS: Record<WinId, Row[]> = {
  "3m": [
    { group: "Instagram", k: "Responses", v: "1,235", prior: "650", c: "+90.0%",
      note: "Likes, comments, saves and shares on pieces published in each period. Dr. Tamay’s September 18 reel drew 179, and her November 20 reel 141.",
      noteInternal: "Metricool postsInteractions on the publish date, as read December 7; recent pieces are still gathering. 38 pieces on 37 days against 33 on 33: 32.5 a piece against 19.7." },
    { group: "Instagram", k: "Views", v: short(41268), prior: short(45248), c: "−8.8%",
      note: `Times the account’s content was seen. June to August included July, the most-viewed month since October 2025, at ${short(17351)}.`,
      noteInternal: "Without July: 13,756 a month against 13,949 for June and August (−1.4%). July reach ran at 917 a day with no July piece above 763 reach; unexplained." },
    { group: "Instagram", k: "Net new followers", v: "+56", prior: "+71", c: "−15 followers",
      note: "Followers gained less followers lost. The account ended November at 809.",
      noteInternal: "Gained 89, lost 33, against 96 and 25. The account count moved from 753 on August 31 to 809 on November 30, matching the daily figures." },
    { group: "Instagram", k: "Reach per day", v: "166", na: "Recorded from June 12, 2026",
      note: "Average accounts reached per day.",
      noteInternal: `${short(15117)} summed daily reach over 91 days: September 169 a day, October 160, November 170. July ran at 917 a day with no July piece above 763 reach; unexplained, and not compared.` },
    { group: "Instagram", k: "Engagement rate", v: "8.17%", na: "Recorded from June 12, 2026",
      note: "Responses divided by each day’s reach, summed over the period.",
      noteInternal: `1,235 interactions ÷ ${short(15117)} (reach per day × days), the weekly report’s formula. November alone 8.49%.` },
    { group: "Short links", k: "Booking link clicks", v: "1,025", prior: "566", c: "+81.1%",
      note: `${BOOK_DEF} ${NEW_LINKS} The new links drew 619 of them; the 4 earlier links drew 406, against 566.`,
      noteInternal: `Lenox Hill 259, Plaza District 253, Upper East Side 218, Murray Hill 213, all locations 82; against 185, 137, 131, 113. Earlier links by month: August 190, September 180, October 88, November 138. ${SHORTIO_INT}` },
    { group: "Search", k: "Name searches clicked", v: "14.5%", prior: "11.7%", c: "+2.8 points",
      note: `${NAME_DEF} that led to a click: 140 clicks from 966 appearances, against 217 from 1,852. The rate rose mainly because searches for Dr. El Chaar by name showed this site far less often, 22 times against 492.`,
      noteInternal: "Rule v1-nov3 (practice name, nyc smiles, El Chaar, doctor surnames from the site’s doctor pages; site: queries out) on the US monthly query lists. El Chaar searches: 2 clicks from 492 appearances (June – August, weighted position 9.6) against 1 from 22 (September – November, weighted 31.7). Without them, 14.7% against 15.8%. New Dimension Dentistry searches (6 clicks) sit outside the rule." },
    { group: "Search", k: "Search click rate", v: "2.93%", prior: "1.34%", c: "+1.58 points",
      note: "Clicks as a share of appearances in Google results. The rate rose as the general searches described above fell away." },
    { group: "Search", k: "Search clicks", v: "539", prior: "836", c: "−35.5%",
      note: "Clicks from Google searches. June to August included June and July, the 2 highest months on record, 297 and 312. November brought 135.",
      noteInternal: "About 50 a week from September to mid-October, 26 to 38 a week in November. Clicks on queries at position 10 or better 149 against 234 (listed queries). Of the 66 fewer clicks from October to November, listed name searches account for 17; the rest are in searches Google does not list (Data notes)." },
    { group: "Search", k: "Search appearances", v: short(18427), prior: short(62303), c: "−70.4%",
      note: "Times the site appeared in Google results. From March to July the homepage also appeared, well down the results, for general searches such as “dentist nyc”, which drew almost no clicks. Those appearances fell away from August.",
      noteInternal: "Average position 47.84 against 42.31 (kept out of the client rows: it follows the general-search appearances). June’s listed queries put 19,951 of 23,148 appearances beyond position 20." },
    { group: "Email", k: "Emails delivered", v: short(13375), prior: "8,471", c: "+57.9%",
      note: "Total deliveries across the period’s emails.",
      noteInternal: `8 sends on 7 dates against 11 on 5. 14,324 sent, 949 not delivered (6.6%), against 9,118 and 647 (7.1%). ${SMILE_OUT}` },
    { group: "Email", k: "Email clicks", v: "125", prior: "118", c: "+5.9%",
      note: `${CLICKS_DEF} The October 19 and October 28 emails drew 41 and 32, and the November 5 email 33.` },
    { group: "Email", k: "Email click rate", v: "0.93%", prior: "1.39%", c: "−0.46 points",
      note: "Clicks as a share of delivered emails. June to August included the July whitening and August 1 summer promotions, at 1.36% and 1.44%." },
    { group: "Email", k: "Confirmed open rate", v: "10.33%", prior: "11.04%", c: "−0.71 points",
      note: `${CONF_DEF}: 1,381 against 935. June to August included the July whitening promotion, at 11.5%. All opens, including mail apps that load images on their own: 7,271, 54.4%.`,
      noteInternal: "5,890 of the 7,271 all opens are proxy." },
    { group: "Phone and text", k: "Calls answered", v: "2,684", na: WEAVE_FROM,
      note: `${CALLS_DEF} September 874, October 903, November 907.`,
      noteInternal: `${WEAVE_INT} 3,621 incoming: 516 missed and 421 abandoned (the caller hung up first), so 74.1% answered; by month 76.5%, 74.1%, 72.0% (July 63.7%, August 74.0%). Lenox Hill 1,616 of 2,105, Plaza District 718 of 1,059, Upper East Side 350 of 457. Outgoing calls 2,982. Not compared: phones started July 7–9, 2026, so June to August is not covered.` },
    { group: "Phone and text", k: "Texts from patients", v: "4,263", na: WEAVE_FROM,
      note: "Texts received by the 3 locations: September 1,315, October 1,308, November 1,640.",
      noteInternal: "Weave messaging analytics. Texts sent 13,247: staff messages 4,605, appointment reminders 3,571, bulk texts 2,523 (119 in September, 2,404 in November), confirmations 1,011, review invitations 881, missed-call texts 442, messaging preferences 126, recall 86, schedule quick-fill 2. November’s 1,640 texts received came in the month of the 2,404-text bulk send (messaging-preference texts 93, against 13 in October), so some are replies to it." },
    { group: "Phone and text", k: "Appointment reminders sent", v: "3,571", na: WEAVE_FROM,
      note: "Reminder texts sent automatically before appointments.",
      noteInternal: "Weave category appointments-reminders: September 1,228, October 1,202, November 1,141. Weave attributes 1,817 completed appointments to reminders (vendor-defined, from the December 9 read; not quoted)." },
    { group: "Appointments", k: "Appointments completed", v: "1,645", na: "Not compared: records changed in July 2026",
      note: `${APPT_DEF} September 553, October 564, November 528. ${APPT_NOT}`,
      noteInternal: `${APPT_INT} 1,645 against 1,665 for June to August (−1.2%); no-shows 109 against 88, cancellations 363 against 234. Kept uncompared: statuses changed when Weave went live in July (no-shows ran 6 to 22 a month before July and 30 to 44 after), and Dr. Eisdorfer and Dr. Giraldo retired in 2026. Lenox Hill 872, Plaza District 453, Upper East Side 320.` },
    { group: "Google reviews", k: "New Google reviews", v: "15", prior: "13", c: "+15.4%",
      note: `${REV_DEF} Lenox Hill received 11 and Plaza District 4.`,
      noteInternal: "By month, on Google’s dates (Weave for Lenox Hill and Plaza District, the Murray Hill listing for Murray Hill; read December 11): June 1 (Plaza District), July 6 (Murray Hill 3), August 6, September 3, October 6, November 6. Weave files 1 Plaza District review in August that Google dates July 30. Upper East Side recorded 11 private feedback responses and no Google reviews in these 3 months. December 1–9 on the homepage widget: 8 more (Lenox Hill 5, Plaza District 3)." },
    { group: "Google reviews", k: "Review invitations sent", v: "870", na: INV_FROM,
      note: INV_DEF,
      noteInternal: `Weave reviews analytics: Lenox Hill 453, Plaza District 249, Upper East Side 168; 43 clicked (4.9%). Messaging analytics counts 881 review-request texts. Recorded from July 2026 like calls and texts, so the 6 and 12-month views give July to November on the chapter card: ${INV_INT_JN}` },
    { group: "Appointments", k: "New-patient appointments completed", v: "80", na: "Not compared: records changed in July 2026",
      note: `${NEWPT_DEF} ${APPT_NOT}`,
      noteInternal: `${NEWPT_INT} 80 is 4.9% of the 1,645 completed. By provider (read December 14): Dr. Elchami 30, Dr. Chesner 8, Dr. Kapparova 8, Dr. Tamay 5, Dr. Koo Min Chee 5, Dr. Farahani 3, other providers 21.` },
    { group: "Facebook", k: "Views a day", v: "26.3", prior: "37.9", c: "−30.6%",
      note: `Times the page’s content was seen, a day: 2,393 in all from September to November. The period before is June 1 to 21 and August, as ${FB_OUT}`,
      noteInternal: `${FB_INT} 2,393 over 91 days against 1,970 over 52 days (June 1–21 600, August 1,370). With the stretch, June – August read 22,021.` },
    { group: "LinkedIn", k: "Interactions", v: "256", prior: "78", c: "+228.2%",
      note: "Reactions, comments, clicks and shares on posts published in each period. The October 15 post from the Manhattan Magazine Wellness Summit at Hudson Yards drew 162.",
      noteInternal: `${LI_INT} 5 posts against 4. The October 15 multi-image post: 148 clicks (most of them opening the images), 10 reactions, 4 shares.` },
    { group: "LinkedIn", k: "Views", v: "1,214", prior: "928", c: "+30.8%",
      note: "Times posts published in each period were seen. The October 1 video, on knowing the person behind the smile, was seen 451 times, the most of any post.",
      noteInternal: "Post impressions by publish date: October 1 451, October 15 248, October 21 254, October 29 240, November 18 21; June 9 96, June 18 373, July 16 331, July 23 128." },
    { group: "LinkedIn", k: "Net new followers", v: "+4", prior: "+11", c: "−7 followers",
      note: "Followers at the end of each period, less the start. The page ended November at 136, double the 67 of March 20, 2026.",
      noteInternal: "Metricool followers: March 20 67 (first reading), May 31 121, August 31 132, November 30 136. Most of the growth came May 18 – 22 (73 to 121)." },
    { group: "Google listings", k: "Listing views", v: "9,904", na: GBP_FROM,
      note: "Times people viewed the practice’s Google listings for Lenox Hill, Plaza District and Murray Hill, on Google Search and Maps: September 3,383, October 3,511, November 3,010. 4 in 5 came from Search.",
      noteInternal: `${GBP_INT} Lenox Hill 4,538, Murray Hill 3,297, Plaza District 2,069. Search 7,921 (mobile 4,426, desktop 3,495), Maps 1,983. July 3,413, August 3,790.` },
    { group: "Google listings", k: "Calls from the listings", v: "125", na: GBP_FROM,
      note: "Taps on the call button in the listings: Lenox Hill 59, Plaza District 53, Murray Hill 13.",
      noteInternal: "By month: September 38, October 47, November 40 (July 19, August 30)." },
    { group: "Google listings", k: "Direction requests", v: "479", na: GBP_FROM,
      note: "Requests for directions to an office from the listings: Plaza District 240, Lenox Hill 145, Murray Hill 94.",
      noteInternal: "By month: September 174, October 135, November 170 (July 171, August 188). Murray Hill fell to 9 in October." },
    { group: "Google listings", k: "Website clicks", v: "123", na: GBP_FROM,
      note: "Clicks from the listings to the practice’s website: Plaza District 67, Lenox Hill 44, Murray Hill 12.",
      noteInternal: "By month: September 34, October 41, November 48 (July 35, August 52). No bookings or messages through the listings in any month." },
  ],
  "6m": [
    { group: "Instagram", k: "Views", v: short(86516), prior: short(55399), c: "+56.2%",
      note: "Times the account’s content was seen.",
      noteInternal: "Without July (17,351): 13,833 a month against 9,233, +49.8%. July reach ran at 917 a day with no piece above 763 reach." },
    { group: "Instagram", k: "Responses", v: "1,885", prior: "1,026", c: "+83.7%",
      note: "Likes, comments, saves and shares on pieces published in each period. The account posted more often, and each piece drew more responses.",
      noteInternal: "71 pieces against 55; 26.5 a piece against 18.7." },
    { group: "Instagram", k: "Net new followers", v: "+127", na: "Daily figures start January 2026",
      note: "Followers gained less followers lost. The account ended November at 809.",
      noteInternal: "Gained 185, lost 58. December 2025 has no daily figures, so the earlier 6 months are not covered." },
    { group: "Email", k: "Emails delivered", v: short(21846), prior: short(10714), c: "+103.9%",
      note: "Total deliveries across the period’s emails.",
      noteInternal: `19 sends on 12 dates against 13 on 7. 1,596 not delivered (6.8%) against 667 (5.9%). No email went out in March 2026. ${SMILE_OUT}` },
    { group: "Email", k: "Email clicks", v: "243", prior: "66", c: "+268.2%",
      note: `${CLICKS_DEF} October’s emails drew 73, the August 1 summer promotion 52 and the July whitening promotion 50.` },
    { group: "Email", k: "Email click rate", v: "1.11%", prior: "0.62%", c: "+0.50 points",
      note: "Clicks as a share of delivered emails." },
    { group: "Email", k: "Confirmed open rate", v: "10.60%", na: "Every email from April 10, 2026",
      note: `2,316 confirmed opens, as a share of delivered emails. All opens, including mail apps that load images on their own: ${short(11807)}, 54.0%.`,
      noteInternal: "Before April 10 Constant Contact reported confirmed opens equal to all opens, except January 16 and 27 (30 proxy each) and February 11, which reads confirmed 0 on all 4 sends. So December to May has no comparable figure." },
    { group: "Short links", k: "Booking link clicks", v: "1,591", prior: "864", c: "+84.1%",
      note: `${BOOK_DEF} ${NEW_LINKS} The new links drew 619 of them; the 4 earlier links drew 972, against 864.`,
      noteInternal: `Lenox Hill 444, Plaza District 390, Upper East Side 349, Murray Hill 326, all locations 82; against 237, 235, 195, 197. Monthly 155, 221, 190, 362, 310, 353. ${SHORTIO_INT}` },
    { group: "Search", k: "Search clicks", v: "1,375", prior: "1,423", c: "−3.4%",
      note: "Clicks from Google searches. June and July were the 2 highest months on record, 297 and 312; November brought 135.",
      noteInternal: "Without November: 248.0 a month against 237.2, +4.6%." },
    { group: "Search", k: "Search appearances", v: short(80730), prior: short(43771), c: "+84.4%",
      note: "Times the site appeared in Google results, including general searches such as “dentist nyc” from March to July, well down the results." },
    { group: "Search", k: "Name searches clicked", v: "12.7%", prior: "14.5%", c: "−1.8 points",
      note: `${NAME_DEF}: 357 clicks from 2,818 appearances, against 354 from 2,446. Clicks on these searches held level. The rate fell mainly because searches for Dr. El Chaar by name showed this site 514 times, against 178, with few clicks.`,
      noteInternal: "El Chaar searches: 3 clicks from 514 appearances against 1 from 178. Without them, 15.4% against 15.6% (appearances 2,304 against 2,268)." },
    { group: "Search", k: "Search click rate", v: "1.70%", prior: "3.25%", c: "−1.55 points",
      note: "Clicks as a share of appearances. The general searches from March to July added many appearances with few clicks.",
      noteInternal: "Average position 43.57 against 29.52." },
    { group: "Appointments", k: "Appointments completed", v: "3,310", na: "Not compared: records changed in July 2026",
      note: `${APPT_DEF} ${APPT_NOT}`,
      noteInternal: `${APPT_INT} 3,310 against 3,560 for December to May (−7.0%); no-shows 197 against 88, cancellations 597 against 371. Kept uncompared for the reasons in the 3-month note.` },
    { group: "Google reviews", k: "New Google reviews", v: "28", prior: "0", c: "+28 reviews",
      note: `${REV_DEF} Lenox Hill received 19, Plaza District 6 and Murray Hill 3. None came in from December 2025 to May 2026.`,
      noteInternal: "Weave’s review history accounts for Lenox Hill 60 of 60 and Plaza District 305 of 308; the homepage widget’s feed (5-star reviews with text) has none from July 2025 to May 2026 either, and Murray Hill’s listing has 3 from July 2026 and 4 from about 3 years ago, so the December to May zero holds. The year before had a run at Lenox Hill: 35 from March to June 2025." },
    { group: "Appointments", k: "New-patient appointments completed", v: "149", na: "Not compared: records changed in July 2026",
      note: `${NEWPT_DEF} ${APPT_NOT}`,
      noteInternal: `${NEWPT_INT} 149 is 4.5% of the 3,310 completed. By provider (read December 14): Dr. Elchami 51, Dr. Chesner 17, Dr. Koo Min Chee 12, Dr. Kapparova 11, Dr. Tamay 9, Dr. Farahani 4, other providers 45.` },
    { group: "Facebook", k: "Views a day", v: "30.5", prior: "25.9", c: "+17.6%",
      note: `Times the page’s content was seen, a day: 4,363 in all from June to November. ${FB_OUT}`,
      noteInternal: `${FB_INT} 4,363 over 143 days against 4,720 over 182 days. With the stretch, June – November read 24,414.` },
    { group: "LinkedIn", k: "Interactions", v: "334", na: LI_FROM,
      note: "Reactions, comments, clicks and shares on posts published from June to November. The October 15 Wellness Summit post drew 162, and the July 16 post on the practice’s Modern Luxury Manhattan Best of the City 2026 recognition 41.",
      noteInternal: `${LI_INT} 9 posts, all June 9 – November 18; none from March 20 to May.` },
    { group: "LinkedIn", k: "Views", v: "2,142", na: LI_FROM,
      note: "Times posts published from June to November were seen. The October 1 video was seen 451 times, and the June 18 post on the providers’ advanced iTero training 373." },
    { group: "LinkedIn", k: "Net new followers", v: "+15", na: LI_FROM,
      note: "Followers at the end of November, less those at the start of June. The page ended November at 136, double the 67 of March 20, 2026." },
  ],
  "12m": [
    { group: "Short links", k: "Booking link clicks", v: "2,455", na: "Recorded from September 2025",
      note: `${BOOK_DEF} ${NEW_LINKS} The new links drew 619 of them.`,
      noteInternal: `Lenox Hill 681, Plaza District 625, Upper East Side 544, Murray Hill 523, all locations 82. Dentrix 1,836. ${SHORTIO_INT}` },
    { group: "Search", k: "Search clicks", v: "2,798", na: "Recorded from October 2025",
      note: "Clicks from Google searches. They ran above 200 every month from January to October, with June and July the highest, 297 and 312." },
    { group: "Search", k: "Search appearances", v: short(124501), na: "Recorded from October 2025",
      note: "Times the site appeared in Google results." },
    { group: "Search", k: "Name searches clicked", v: "13.5%", na: "Recorded from October 2025",
      note: `${NAME_DEF}: 711 clicks from 5,264 appearances. “nyc dental smiles” alone drew 342 clicks.`,
      noteInternal: "“nyc dental smiles” at average position 1.4 (kept out of the client text, Walter Nov 10). Includes 692 appearances (4 clicks) on searches for Dr. El Chaar; without them, 15.5%." },
    { group: "Search", k: "Search click rate", v: "2.25%", na: "Recorded from October 2025",
      note: "Clicks as a share of appearances.",
      noteInternal: "Average position 38.63." },
    { group: "Instagram", k: "Views", v: short(141915), na: "Recorded from August 23, 2025",
      note: "Times the account’s content was seen." },
    { group: "Instagram", k: "Responses", v: "2,911", na: "Post history starts June 2025",
      note: "Likes, comments, saves and shares on pieces published in the year. Dr. Tamay’s September 18 reel drew the most, 179, and her November 20 reel the second-most, 141.",
      noteInternal: "126 pieces on 124 days. Metricool’s account timelines start August 23, 2025; interactions from June 20, 2025 come from its imported post history, so the year before is not covered." },
    { group: "Email", k: "Emails delivered", v: short(32560), na: EMAIL_FROM,
      note: "Total deliveries across the year’s emails.",
      noteInternal: `32 sends on 19 dates. 2,263 not delivered (6.5%). ${SMILE_OUT} ${EMAIL_12M_INT}` },
    { group: "Email", k: "Email clicks", v: "309", na: EMAIL_FROM,
      note: `${CLICKS_DEF} October brought 73, the most of any month in the year. The August 1 summer promotion drew 52, and the July whitening promotion 50.` },
    { group: "Email", k: "Email click rate", v: "0.95%", na: EMAIL_FROM,
      note: "Clicks as a share of delivered emails." },
    { group: "Appointments", k: "Appointments completed", v: "6,870", na: "Not compared: records changed in July 2026",
      note: `${APPT_DEF} ${APPT_NOT}`,
      noteInternal: `${APPT_INT} December 2024 – November 2025 read 7,956 on December 9 (−13.7%); kept uncompared for the reasons in the 3-month note.` },
    { group: "Google reviews", k: "New Google reviews", v: "28", na: "The 12-month view is not compared",
      note: `${REV_DEF} All 28 came in from June on.`,
      noteInternal: "The year before (December 2024 – November 2025) had 42 on these 3 listings: Lenox Hill 35 from March to June 2025, Plaza District 7, Murray Hill none (Weave’s Upper East Side listing, which the homepage widget does not show, had 5 more). Not compared, as the 12-month view compares nothing this edition; the client view gives the year on its own." },
    { group: "Appointments", k: "New-patient appointments completed", v: "301", na: "Not compared: records changed in July 2026",
      note: `${NEWPT_DEF} ${APPT_NOT}`,
      noteInternal: `${NEWPT_INT} 301 is 4.4% of the 6,870 completed. By provider (read December 14): Dr. Elchami 86, Dr. Chesner 38, Dr. Koo Min Chee 24, Dr. Tamay 18, Dr. Kapparova 18, Dr. Farahani 6, Dr. Eisdorfer 3, Dr. Giraldo 2, other providers 106.` },
    { group: "Facebook", k: "Views", v: "9,083", na: "June 22 – July 31, 2026 left out",
      note: `Times the page’s content was seen over the year, 28 a day. ${FB_OUT}`,
      noteInternal: `${FB_INT} 9,083 over 325 days. With the stretch, the year read 29,134.` },
    { group: "Facebook", k: "Followers", v: "981", na: "Recorded from March 30, 2026",
      note: "Page followers at the end of November.",
      noteInternal: "Metricool page follows: 979 on March 30, 2026, 981 on November 30." },
    { group: "LinkedIn", k: "Followers", v: "136", na: LI_FROM,
      note: "Followers at the end of November, double the 67 of March 20, 2026." },
    { group: "LinkedIn", k: "Interactions", v: "334", na: LI_FROM,
      note: "Reactions, comments, clicks and shares on the year’s posts, all from June on." },
    { group: "LinkedIn", k: "Views", v: "2,142", na: LI_FROM,
      note: "Times the year’s posts were seen." },
  ],
};

/* ---------------------------------------------------------- MONTH BY MONTH */
/* Monthly bars. Bars take the window's colors through CSS: plum for the
   selected window, a lighter plum for the earlier window where that window is
   compared (`priorIn`), pale plum for every other month. Above the bars a
   bracket per window names each period and its total, worked out on the page
   from these points, so the brackets always add up to the bars. `ann` labels
   one month; `band` shades a stretch of months behind the bars. */
export type Ann = { m: string; text: string };
export type Band = { from: string; to: string; text: string };
export type Mark = { d: string; text: string };
export type Chart = { id: string; title: string; unit: string; note: string; priorIn: WinId[]; points: { m: string; v: number }[]; ann?: Ann[]; band?: Band; marks?: Mark[] };

/* Walter, Dec 11: mark when the Weave booking links went live and when the new
   doctor and service pages went live, on the booking and search charts. Sep 8:
   the 5 new booking links (4 open Weave online booking for Lenox Hill, Plaza
   District, Upper East Side and all locations; Murray Hill's opens the site's
   own booking page). October: the 6 service posts are dated October 1 in
   WordPress; the 7 doctor pages (built August 28) went live in October. The
   NYCDS deck's booking-by-month slide carries the same 2 markers. */
const SITE_MARKS: Mark[] = [
  { d: "2026-09-08", text: "Sep 8 · Booking moves to Weave" },
  { d: "2026-10-01", text: "October · New doctor and service pages" },
];
const MARKS_NOTE = "Marked: September 8, when booking at Lenox Hill, Plaza District and the Upper East Side moved to Weave online booking (Murray Hill has its own booking page), and October, when the new doctor and service pages went live.";

const months = (start: string, values: number[]) => {
  const [y0, m0] = start.split("-").map(Number);
  return values.map((v, i) => {
    const t = (m0 - 1) + i;
    return { m: `${y0 + Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, "0")}`, v };
  });
};

const CHARTS_ALL: (Chart & { internalOnly?: boolean })[] = [
  { id: "c-views", title: "Instagram views", unit: "views", priorIn: ["3m", "6m"],
    points: months("2025-09", [8418, 24309, 6524, 10605, 5208, 7383, 7954, 14787, 9462, 12179, 17351, 15718, 13377, 15729, 12162]),
    note: "By month, from September 2025." },
  { id: "c-resp", title: "Instagram responses", unit: "responses", priorIn: ["3m", "6m"],
    points: months("2025-09", [170, 40, 73, 198, 156, 191, 120, 168, 193, 66, 232, 352, 504, 298, 433]),
    ann: [{ m: "2026-09", text: "Dr. Tamay’s reel" }],
    note: "Likes, comments, saves and shares, by the month a piece was published, from September 2025." },
  { id: "c-search", title: "Clicks from Google", unit: "clicks", priorIn: ["3m", "6m"],
    points: months("2025-11", [40, 161, 214, 256, 235, 277, 280, 297, 312, 227, 203, 201, 135]),
    marks: SITE_MARKS,
    note: `From November 2025, the first full month on record. ${MARKS_NOTE}` },
  { id: "c-appear", title: "Appearances in Google results", unit: "appearances", priorIn: ["3m", "6m"],
    points: months("2025-11", [1018, 4036, 3307, 4514, 9163, 10100, 12651, 29605, 21634, 11064, 5454, 5947, 7026]),
    band: { from: "2026-03", to: "2026-07", text: "General searches" },
    marks: SITE_MARKS,
    note: `Shaded: March to July, when the homepage also appeared, well down the results, for general searches such as “dentist nyc”. ${MARKS_NOTE}` },
  { id: "c-book", title: "Booking link clicks", unit: "clicks", priorIn: ["3m", "6m"],
    points: months("2025-09", [60, 115, 113, 86, 123, 164, 131, 132, 228, 155, 221, 190, 362, 310, 353]),
    marks: SITE_MARKS,
    note: `From September 2025. Clicks on each location’s new and earlier booking links both count. ${MARKS_NOTE}` },
  { id: "c-mail", title: "Email clicks", unit: "clicks", priorIn: ["3m", "6m"],
    points: months("2025-11", [52, 18, 20, 20, 0, 5, 3, 16, 50, 52, 19, 73, 33]),
    band: { from: "2026-07", to: "2026-08", text: "Promotions" },
    note: "By month sent, from November 2025. Shaded: the July whitening and August 1 summer promotions. No email went out in March 2026." },
  { id: "c-deliv", title: "Emails delivered", unit: "deliveries", priorIn: ["3m", "6m"],
    points: months("2025-11", [7955, 3767, 1891, 3849, 0, 285, 922, 1188, 3665, 3618, 2732, 7117, 3526]),
    note: "By month sent, from November 2025." },
  { id: "c-fb", title: "Facebook views", unit: "views", priorIn: ["3m", "6m", "12m"], internalOnly: true,
    points: months("2024-12", [40, 62, 79, 30, 29, 26, 75, 69, 32, 450, 722, 126, 477, 305, 571, 781, 1518, 1068, 10929, 9722, 1370, 696, 992, 705]),
    band: { from: "2026-06", to: "2026-07", text: "June 22 – July 31" },
    note: "Every month since December 2024. June and July 2026 include the stretch from June 22 to July 31." },
  { id: "c-calls", title: "Calls answered", unit: "calls", priorIn: [],
    points: months("2026-07", [423, 821, 874, 903, 907]),
    note: "By month, from July 2026, when the practice’s phone and texting system began. July is a partial month." },
  { id: "c-texts", title: "Texts from patients", unit: "texts", priorIn: [],
    points: months("2026-07", [179, 1124, 1315, 1308, 1640]),
    note: "Texts received, by month, from July 2026." },
  { id: "c-reviews", title: "New Google reviews", unit: "reviews", priorIn: ["3m", "6m"],
    points: months("2025-12", [0, 0, 0, 0, 0, 0, 1, 6, 6, 3, 6, 6]),
    ann: [{ m: "2026-07", text: "Invitations begin" }],
    note: `${REV_LOC}, by month, from December 2025.` },
  /* Added December 11. Facebook without June 22 – July 31 (so July reads 0);
     no period-before bracket, as the comparison is made a day. */
  { id: "c-fbv", title: "Facebook views", unit: "views", priorIn: [],
    points: months("2025-12", [477, 305, 571, 781, 1518, 1068, 600, 0, 1370, 696, 992, 705]),
    band: { from: "2026-06", to: "2026-07", text: "June 22 – July 31" },
    note: "By month, from December 2025. June 22 to July 31, 2026 is left out while we confirm that stretch, so July shows none." },
  { id: "c-li", title: "LinkedIn views", unit: "views", priorIn: ["3m"],
    points: months("2026-04", [0, 0, 469, 459, 0, 0, 1193, 21]),
    note: "Times posts were seen, by the month each was posted, from April 2026." },
  { id: "c-gbp", title: "Google listing views", unit: "views", priorIn: [],
    points: months("2026-07", [3413, 3790, 3383, 3511, 3010]),
    note: "Lenox Hill, Plaza District and Murray Hill, on Google Search and Maps, by month from July 2026." },
  { id: "c-gbp-act", title: "Calls, directions and website clicks", unit: "actions", priorIn: [],
    points: months("2026-07", [225, 270, 246, 223, 258]),
    note: "Taps to call, requests for directions and clicks to the website from the 3 listings, by month from July 2026." },
];
const CHART = (id: string) => CHARTS_ALL.find((c) => c.id === id) as Chart;

/* -------------------------------------------------------------- REFERRERS */
/* Walter, Nov 10: "a 2026 breakdown of top referrers". Website visits
   (sessions) by where they came from, January to September 2026, the same in
   every view: visit tracking from October on is still being confirmed. From
   the Dec 7 pull (GA4, US, the pull's own-traffic exclusions applied), grouped
   as REF_INTERNAL describes (the rule is in claude/nycds/review-ledger.md);
   the figures match the Nov 9 pull exactly. Smile Pass's site (46) sits in
   Other sources, as Smile Pass is out of the review. After the Nov 10
   independent review: the 181 visits tagged as paid (all June and July) are
   left out of the client view while the June 22 – July 31 stretch is
   confirmed, the same hold as Facebook; the appen-stonecoal3 spam referral
   (1) is dropped silently (data rules); the email app's own host (12, likely
   previews) counts in Other. */
export type Ref = { k: string; v: number; share: string; months: number[] };
const REF_MONTHS = ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09"];
const REF_ROWS: Ref[] = [
  { k: "Google search", v: 2095, share: "52%", months: [169, 232, 216, 260, 248, 290, 249, 231, 200] },
  { k: "Direct", v: 1402, share: "35%", months: [127, 110, 149, 153, 163, 121, 189, 210, 180] },
  { k: "Instagram", v: 164, share: "4%", months: [39, 22, 23, 17, 5, 13, 15, 15, 15] },
  { k: "Bing", v: 109, share: "3%", months: [4, 13, 7, 2, 13, 8, 7, 40, 15] },
  { k: "Yahoo", v: 44, share: "1%", months: [4, 1, 7, 7, 4, 4, 6, 5, 6] },
  { k: "Email", v: 30, share: "0.8%", months: [1, 0, 2, 0, 0, 3, 3, 1, 20] },
  { k: "Facebook", v: 19, share: "0.5%", months: [4, 5, 5, 0, 1, 1, 0, 2, 1] },
  { k: "ChatGPT", v: 14, share: "0.4%", months: [1, 1, 0, 1, 1, 1, 3, 4, 2] },
  { k: "Other sources", v: 119, share: "3%", months: [5, 5, 3, 4, 10, 6, 12, 32, 42] },
];
const REF_INTERNAL = [
  "GA4 sessions by session source / medium, US, the pull’s scoped list (gipkd.com, figmentcreative.com and *.vercel.app out): 4,178 in the scoped list against 4,187 US sessions in the monthly totals, January to September, on the December 7 read as on November 9. Shown: 3,996, after leaving out the 181 paid-tagged visits and 1 spam referral (appen-stonecoal3pd.workramp.io). Grouping: Instagram = ig, l.instagram.com, instagram.com, later-linkinbio; Facebook = facebook.com, m.facebook.com, l.facebook.com; Email = campaignlp and myemail.constantcontact.com, mail.google.com, hs_email.",
  "Paid-tagged visits, all in June and July: ig / paid 116 (June 8, July 108), fb / paid 47 (June 25, July 22), an / paid 18 (Meta Audience Network, June). That is Meta’s ad tagging (source fb, ig, an; medium paid), so Meta ads ran in the June 22 – July 31 stretch, which answers part of the Facebook question. With them, Instagram would read 280 and Facebook 84. The client note says 181 visits from June and July are left out while we confirm the stretch, without a paid label (no boost or paid mentions).",
  "Other sources (119): nycsmilepass.com 46 (July 9, August 18, September 19), (not set) 14 (8 in September), vendor sales tools 17 (Salesforce for Sunbit, Dandy, DearDoc, Cherry and Weave; Nooks; VanillaSoft; NetSuite; Twilio), app.constantcontact.com 12 (likely previews in the email app), DuckDuckGo 7 and Ecosia 2, the short-link domain 6, and 15 from single sites (LinkedIn 3, a hosting panel 3, newdimensiondentistry.com 2, labs.google.com 2, Apple Maps, Yelp, a White_Party event tag, and 2 others). Bing’s August 40 is unexplained. October and November stay out: 126 of 323 and 97 of 218 US sessions have no source.",
];

/* ------------------------------------------------------------ WHAT WORKED */
export type Piece = { url: string; format: string; date: string; title: string; views: number; reach: number; responses: number; why?: string };

const P = {
  tamay: { url: "https://www.instagram.com/reel/DdbtWpZJZUm/", format: "Reel", date: "September 18, 2026", title: "Dr. Tamay on helping every patient feel comfortable, heard and confident", views: 3331, reach: 1707, responses: 179,
    why: "47 seconds with Dr. Tamay on how she works with the practice’s specialists to make each patient feel supported. The most responses of any piece in the 12 months, with 11 comments and 13 shares, and the best response rate of any piece above 1,000 reach, 10.5%." },
  tamayNov: { url: "https://www.instagram.com/reel/Df-pZp-xpsg/", format: "Reel", date: "November 20, 2026", title: "Dr. Tamay on a beautiful smile that still feels like you", views: 2460, reach: 1588, responses: 141 },
  team: { url: "https://www.instagram.com/p/DbtibXmFvC9/", format: "Post", date: "August 6, 2026", title: "Behind every great patient experience is an incredible team", views: 3034, reach: 937, responses: 66 },
  wellness: { url: "https://www.instagram.com/p/DePqlGSFqjX/", format: "Post", date: "October 8, 2026", title: "At the Manhattan Magazine Wellness Event at Hudson Yards", views: 2865, reach: 1091, responses: 43 },
  person: { url: "https://www.instagram.com/reel/DdpAub1p424/", format: "Reel", date: "September 23, 2026", title: "Great dental care starts with knowing the person behind the smile", views: 1300, reach: 782, responses: 94 },
  farahani: { url: "https://www.instagram.com/reel/DSLU2lCkkf1/", format: "Reel", date: "December 12, 2025", title: "This or That with Dr. Farahani", views: 3759, reach: 2634, responses: 74 },
} satisfies Record<string, Piece>;

const WORKED: Record<WinId, { gallery: Piece[]; note: string }> = {
  "3m": { gallery: [P.wellness, P.tamayNov, P.person],
    note: "The next 2 by views: the Manhattan Magazine Wellness Event post, and Dr. Tamay’s November 20 reel with the second-most responses in the period, 141. Then the September 23 reel: the third-most responses, 94, from 782 accounts reached." },
  "6m": { gallery: [P.team, P.wellness, P.tamayNov],
    note: "The next 2 by views, plus Dr. Tamay’s November 20 reel: the second-most responses in the period, 141, and the second-widest reach, 1,588." },
  "12m": { gallery: [P.farahani, P.tamayNov, P.team],
    note: "Dr. Farahani’s This or That reel: the most views and the widest reach of the year. Dr. Tamay’s November 20 reel: the second-most responses, 141. The August 6 team post: the third-most views." },
};

/* ------------------------------------------------------------------ SEARCH */
const SEARCH_TABLE = {
  head: ["Month", "Search clicks", "Appearances", "Click rate", "Position", "Name searches clicked"],
  rows: [
    ["December 2025", "161", "4,036", "3.99%", "26.28", "16.9%"],
    ["January 2026", "214", "3,307", "6.47%", "15.79", "17.2%"],
    ["February 2026", "256", "4,514", "5.67%", "22.57", "20.6%"],
    ["March 2026", "235", "9,163", "2.56%", "26.91", "13.6%"],
    ["April 2026", "277", "10,100", "2.74%", "33.49", "11.9%"],
    ["May 2026", "280", "12,651", "2.21%", "35.33", "11.2%"],
    ["June 2026", "297", "29,605", "1.00%", "39.89", "9.3%"],
    ["July 2026", "312", "21,634", "1.44%", "36.49", "10.8%"],
    ["August 2026", "227", "11,064", "2.05%", "60.18", "17.7%"],
    ["September 2026", "203", "5,454", "3.72%", "51.53", "16.4%"],
    ["October 2026", "201", "5,947", "3.38%", "47.72", "14.8%"],
    ["November 2026", "135", "7,026", "1.92%", "45.07", "12.2%"],
  ],
};

const SEARCH_INTERNAL = [
  "Doctor pages by doctor, US, on Google’s listed page rows only (old /dr-… and new /doctors/dr-… addresses together), clicks from appearances. September – November: Dr. Chesner 10 from 203, Dr. Giraldo 4 from 46, Dr. Kapparova 3 from 63, Dr. Tamay 1 from 27, Dr. Farahani 1 from 13, Dr. Elchami 0 from 100, Dr. El Chaar 0 from 4, Dr. Koo Min Chee 0 from 4. June – November: Dr. Chesner 29 from 493, Dr. Giraldo 10 from 157, Dr. Farahani 5 from 47, Dr. Kapparova 4 from 80, Dr. Tamay 1 from 62, Dr. Elchami 0 from 179, Dr. Eisdorfer 0 from 16, Dr. El Chaar 0 from 4, Dr. Koo Min Chee 0 from 4. 12 months: Dr. Chesner 76 from 1,013 and Dr. Giraldo 10 from 188; the others as for June – November. Kept out of the client text with the other page figures.",
  "Google lists only part of US search by page: 163 of 539 US clicks for September to November, 813 of 2,798 over the 12 months. So the client text gives no page figures. On the listed rows, doctor pages took 19 clicks from 460 appearances (4.1%) against 30 from 582 (5.2%) at 3 months, and 49 from 1,042 (4.7%) against 47 from 551 (8.5%) at 6 months. The homepage took 105 of the 163 listed clicks; Locations 18, Meet Our Dentists 11, Dr. Chesner 10 (5 at each address), Services 7.",
  "The general searches: in June, 8 queries such as “dentist nyc”, “dentists in new york” and “dentist office new york ny” each drew between 1,123 and 1,411 appearances at average positions of 32 to 61, with no clicks. Listed queries beyond position 20 carried 19,951 of June’s 23,148 listed appearances. Clicks on queries at position 10 or better also eased, 234 (June to August) to 149 (September to November).",
  "Website (GA4): new visitors stop on September 30, 2026. October reads 14 US new visitors (23 all countries) on 323 sessions, 126 with no source; November 6 (12) on 218, 97 with no source. Every view ends in November, so the website is out of all 3. Through September, US visits from Google ran 290 (June), 249, 231 and 200; US new visitors 326, 451, 339 and 245. Johana switched the consent banner to WPConsent on December 8; website measures return once a full window is clean.",
  "Searches by name use rule v1-nov3 on the US monthly query lists, with doctor surnames from the 12-month doctor pages: Chaar, Chee, Chesner, Eisdorfer, Elchami, Farahani, Giraldo, Kapparova, Tamay (Chee and Chaar are new this edition, from the /doctors/ pages; Chee adds 3 appearances and no clicks: “dr chee dentist” in March and April and “min chee” in May, which may be Dr. Laura Koo Min Chee or a false match; Chaar adds nothing). Top named queries over the year: “nyc dental smiles” 342, “nyc dental smile team” 72, “nyc smiles” 51, “michael chesner” 33, “dr michael chesner” 32.",
];

/* Top searches (Walter, Nov 10: "also top search queries"). The searches that
   led to the most clicks in each window, from the US query lists in the pull:
   the top 10 by clicks, cut so no tie is split. Google lists a search on its
   own only when enough people make it, so each note gives the listed share of
   the window's clicks. No position (client rule). */
export type Query = { q: string; clicks: number; appearances: number };
const TOP_QUERIES: Record<WinId, { rows: Query[]; note: string }> = {
  "3m": { rows: [
    { q: "nyc dental smiles", clicks: 83, appearances: 187 },
    { q: "nyc dental smiles lenox hill", clicks: 14, appearances: 49 },
    { q: "nyc smiles", clicks: 11, appearances: 62 },
    { q: "michael chesner", clicks: 5, appearances: 53 },
    { q: "dr giraldo dentist", clicks: 5, appearances: 22 },
    { q: "nyc dental smile", clicks: 4, appearances: 10 },
    { q: "dana kapparova", clicks: 3, appearances: 50 },
    { q: "new dimension dentistry", clicks: 3, appearances: 18 },
    { q: "new dimension dentistry nyc", clicks: 3, appearances: 15 },
  ], note: "All but 2 name the practice or one of its doctors; those 2 are searches for New Dimension Dentistry. Google lists a search on its own only when enough people make it, and the listed searches account for 158 of the period’s 539 clicks." },
  "6m": { rows: [
    { q: "nyc dental smiles", clicks: 203, appearances: 424 },
    { q: "nyc smiles", clicks: 26, appearances: 126 },
    { q: "nyc dental smile team", clicks: 24, appearances: 62 },
    { q: "michael chesner", clicks: 14, appearances: 127 },
    { q: "nyc dental smiles lenox hill", clicks: 14, appearances: 49 },
    { q: "dana kapparova", clicks: 10, appearances: 115 },
    { q: "dr giraldo dentist", clicks: 10, appearances: 53 },
    { q: "nyc dental smile", clicks: 9, appearances: 23 },
  ], note: "Each names the practice or one of its doctors. Google lists a search on its own only when enough people make it, and the listed searches account for 397 of the period’s 1,375 clicks." },
  "12m": { rows: [
    { q: "nyc dental smiles", clicks: 342, appearances: 730 },
    { q: "nyc dental smile team", clicks: 72, appearances: 306 },
    { q: "nyc smiles", clicks: 51, appearances: 260 },
    { q: "michael chesner", clicks: 33, appearances: 260 },
    { q: "dr michael chesner", clicks: 32, appearances: 247 },
    { q: "nyc dental smile", clicks: 30, appearances: 68 },
    { q: "dana kapparova", clicks: 20, appearances: 222 },
    { q: "doris giraldo", clicks: 19, appearances: 157 },
    { q: "dr giraldo dentist", clicks: 18, appearances: 91 },
    { q: "dr farahani dentist", clicks: 18, appearances: 89 },
  ], note: "Each names the practice or one of its doctors. Google lists a search on its own only when enough people make it, and the listed searches account for 801 of the period’s 2,798 clicks." },
};

/* Appointments by doctor (Dec 14). Weave Appointment Analytics, past
   appointments filtered by provider, Lenox Hill, Plaza District and Upper East
   Side, read December 14, 2026 (aggregates only). `all` is completed
   appointments and `np` those for new patients. Shown: the 5 doctors who work
   at those 3 offices. Left out of the bars and given in the notes: other
   providers on the schedule (hygienists and team columns), and other doctors:
   Dr. Farahani and Dr. El Chaar (mostly Murray Hill, which is not on Weave),
   Dr. Castillo, and Dr. Giraldo and Dr. Eisdorfer, who retired in 2026. */
type DocAppt = { all: number; np: number };
const APPT_DOC: Record<WinId, { period: string; total: DocAppt; docs: [string, DocAppt][]; otherDocs: DocAppt; others: DocAppt }> = {
  "3m": { period: "September – November 2026", total: { all: 1645, np: 80 },
    docs: [["Dr. Chesner", { all: 264, np: 8 }], ["Dr. Tamay", { all: 162, np: 5 }], ["Dr. Elchami", { all: 144, np: 30 }], ["Dr. Koo Min Chee", { all: 112, np: 5 }], ["Dr. Kapparova", { all: 36, np: 8 }]],
    // Dr. Farahani 6 (3 new), Dr. El Chaar 1; Dr. Castillo, Dr. Giraldo and Dr. Eisdorfer 0.
    otherDocs: { all: 7, np: 3 }, others: { all: 920, np: 21 } },
  "6m": { period: "June – November 2026", total: { all: 3310, np: 149 },
    docs: [["Dr. Chesner", { all: 517, np: 17 }], ["Dr. Tamay", { all: 293, np: 9 }], ["Dr. Elchami", { all: 270, np: 51 }], ["Dr. Koo Min Chee", { all: 239, np: 12 }], ["Dr. Kapparova", { all: 85, np: 11 }]],
    // Dr. Giraldo 24, Dr. Farahani 13 (4 new), Dr. Castillo 8, Dr. Eisdorfer 2, Dr. El Chaar 1.
    otherDocs: { all: 48, np: 4 }, others: { all: 1858, np: 45 } },
  "12m": { period: "December 2025 – November 2026", total: { all: 6870, np: 301 },
    docs: [["Dr. Chesner", { all: 1013, np: 38 }], ["Dr. Elchami", { all: 535, np: 86 }], ["Dr. Tamay", { all: 480, np: 18 }], ["Dr. Koo Min Chee", { all: 440, np: 24 }], ["Dr. Kapparova", { all: 181, np: 18 }]],
    // Dr. Giraldo 266 (2 new), Dr. Eisdorfer 69 (3 new), Dr. Castillo 47, Dr. Farahani 25 (6 new), Dr. El Chaar 2.
    otherDocs: { all: 409, np: 11 }, others: { all: 3812, np: 106 } },
};
export const APPT_DOC_CHECK = APPT_DOC; // read by the render check (sums)
const pctOf = (v: number, of: number) => `${Math.round((v / of) * 100)}%`;
const APPT_MH = "Murray Hill is not included, so Dr. Farahani’s and Dr. El Chaar’s appointments there are not counted.";
const APPT_DOC_BARS: Record<WinId, Bars[]> = Object.fromEntries((["3m", "6m", "12m"] as WinId[]).map((w) => {
  const d = APPT_DOC[w];
  return [w, [
    { title: "Appointments completed, by doctor", period: d.period,
      rows: d.docs.map(([k, v]) => ({ k, v: v.all, tail: pctOf(v.all, d.total.all) })),
      note: `Share of the ${d.total.all.toLocaleString("en-US")} appointments completed at ${LOC3}. Other providers on the schedule, such as the hygienists, completed ${d.others.all.toLocaleString("en-US")}, and other doctors ${d.otherDocs.all}. ${APPT_MH}` },
    { title: "New-patient appointments, by doctor", period: d.period,
      rows: [...d.docs].sort((a, b) => b[1].np - a[1].np).map(([k, v]) => ({ k, v: v.np, tail: pctOf(v.np, d.total.np) })),
      note: `Share of the ${d.total.np} completed appointments for patients new to the practice. Other providers on the schedule, such as the hygienists, completed ${d.others.np}, and other doctors ${d.otherDocs.np}.` },
  ]];
})) as Record<WinId, Bars[]>;

/* --------------------------------------------------------------- CHAPTERS */
/* The story, in the order people meet the practice: seen on Instagram, found
   in Google, on the website, clicking to book, kept in touch by email. Each
   chapter has a takeaway and a short paragraph per window, a few figure cards
   and its charts. Cards read their figures from NUMBERS, so a chapter and the
   full table can never disagree; the full table keeps every note. */
export type Card = { k: string; v: string; c?: string; prior?: string; na?: string };
const card = (w: WinId, group: string, k: string, label?: string): Card => {
  const r = NUMBERS[w].find((x) => x.group === group && x.k === k);
  if (!r) throw new Error(`No ${group} row ${k} for ${w}`);
  return { k: label ?? r.k, v: r.v, c: r.c, prior: r.prior, na: r.na };
};
const NEW_LINK_CARD: Card = { k: "On the new links", v: "619", na: "From September 8, 2026" };
const BEST_MONTH_CARD: Card = { k: "Best month", v: "362", na: "September 2026" };
const SINCE_JULY_CALLS: Card = { k: "Calls answered", v: "3,928", na: "July to November 2026" };
const SINCE_JULY_TEXTS: Card = { k: "Texts from patients", v: "5,566", na: "July to November 2026" };
const RATING_CARD: Card = { k: "Google reviews to date", v: "374", na: "As of December 11, 2026, rated 5.0" };
const SINCE_JULY_INV: Card = { k: "Invitations sent", v: "1,300", na: "July to November 2026" };
/* Added December 11. */
const LI_FOLLOW_CARD: Card = { k: "LinkedIn followers", v: "136", na: "At November 30, from 67 on March 20" };
const GBP_JN = "July to November 2026";
const GBP_JN_CARDS: Card[] = [
  { k: "Listing views", v: "17,107", na: GBP_JN },
  { k: "Calls from the listings", v: "174", na: GBP_JN },
  { k: "Direction requests", v: "838", na: GBP_JN },
  { k: "Website clicks", v: "210", na: GBP_JN },
];

/* Ranked bars beside a chapter's charts (Dec 11). `tail` is the small text
   after each figure; rows show in the order given. */
export type BarRow = { k: string; v: number; tail: string };
export type Bars = { title: string; period: string; rows: BarRow[]; note: string };
const perWin = (b: Bars): Record<WinId, Bars[]> => ({ "3m": [b], "6m": [b], "12m": [b] });

/* Instagram followers by age, Metricool, as of November 30, 2026: 797 of 809
   followers give an age. 13–17 (2) sits in Under 25. Women 283, men 286,
   not given 228. Country is left out: 67% are in the US. */
const AGE_BARS: Bars = {
  title: "Instagram followers by age", period: "November 2026",
  rows: [
    { k: "Under 25", v: 48, tail: "6%" },
    { k: "25 to 34", v: 231, tail: "29%" },
    { k: "35 to 44", v: 261, tail: "33%" },
    { k: "45 to 54", v: 159, tail: "20%" },
    { k: "55 to 64", v: 63, tail: "8%" },
    { k: "65 and over", v: 35, tail: "4%" },
  ],
  note: "797 of the account’s 809 followers share their age with Instagram. 4 in 5 of them are 25 to 54, and women and men are about even.",
};

/* Booking link clicks by location, the Short.io figures in NUMBERS' notes. */
const OFFICE_NOTE = "Clicks on each office’s booking links, new and earlier together. The all-offices link, live from September 8, 2026, lets a patient pick an office.";
const office = (period: string, lh: number, pd: number, ues: number, mh: number): Bars => ({
  title: "Booking link clicks by office", period,
  rows: [
    { k: "Lenox Hill", v: lh, tail: "clicks" },
    { k: "Plaza District", v: pd, tail: "clicks" },
    { k: "Upper East Side", v: ues, tail: "clicks" },
    { k: "Murray Hill", v: mh, tail: "clicks" },
    { k: "All offices", v: 82, tail: "clicks" },
  ],
  note: OFFICE_NOTE,
});
const BOOK_BARS: Record<WinId, Bars[]> = {
  "3m": [office("September – November 2026", 259, 253, 218, 213)],
  "6m": [office("June – November 2026", 444, 390, 349, 326)],
  "12m": [office("December 2025 – November 2026", 681, 625, 544, 523)],
};

/* Most-clicked emails, Constant Contact (Dec 9 read): location versions sent
   the same day combined; click rate on delivered. The September 12 email is
   "RH NYCDS" in Constant Contact. */
const MAIL_NOTE = "Clicks on each email, with the share of deliveries that clicked. An email sent to each office’s list on the same day counts once.";
const MAIL_TOP: BarRow[] = [
  { k: "Summer promotion extension, August 1", v: 52, tail: "1.44%" },
  { k: "July whitening promotion, July 6", v: 50, tail: "1.36%" },
  { k: "National Dental Hygiene Month, October 19", v: 41, tail: "1.16%" },
  { k: "Veterans Day, November 5", v: 33, tail: "0.94%" },
  { k: "End-of-year benefits, October 28", v: 32, tail: "0.91%" },
];
const MAIL_BARS: Record<WinId, Bars[]> = {
  "3m": [{ title: "Most-clicked emails", period: "September – November 2026", note: MAIL_NOTE,
    rows: [MAIL_TOP[2], MAIL_TOP[3], MAIL_TOP[4], { k: "September 12 email", v: 18, tail: "0.67%" }] }],
  "6m": [{ title: "Most-clicked emails", period: "June – November 2026", note: MAIL_NOTE, rows: MAIL_TOP }],
  "12m": [{ title: "Most-clicked emails", period: "December 2025 – November 2026", note: MAIL_NOTE, rows: MAIL_TOP }],
};

/* Google listings: calls, directions and website clicks by listing. */
const GBP_BARS: Record<WinId, Bars[]> = {
  "3m": [{ title: "Calls, directions and website clicks by office", period: "September – November 2026",
    rows: [{ k: "Plaza District", v: 360, tail: "50%" }, { k: "Lenox Hill", v: 248, tail: "34%" }, { k: "Murray Hill", v: 119, tail: "16%" }],
    note: "Plaza District’s listing drew the most, 240 of them requests for directions. Lenox Hill’s was viewed the most, 4,538 times." }],
  "6m": [], "12m": [],
};
const GBP_BARS_JN: Bars = { title: "Calls, directions and website clicks by office", period: GBP_JN,
  rows: [{ k: "Plaza District", v: 566, tail: "46%" }, { k: "Lenox Hill", v: 436, tail: "36%" }, { k: "Murray Hill", v: 220, tail: "18%" }],
  note: "Plaza District’s listing drew the most, 391 of them requests for directions. Lenox Hill’s was viewed the most, 6,930 times." };
GBP_BARS["6m"] = [GBP_BARS_JN];
GBP_BARS["12m"] = [GBP_BARS_JN];

/* What the new Google reviews mention: every 5-star review with a written
   comment in the homepage widget's feed, June – November 2026 (24; the other
   4 new reviews have no comment), read December 11 and coded by hand. A review
   can count under several topics. Counts only: no reviewer or staff names. */
const REVIEW_BARS: Record<WinId, Bars[]> = {
  "3m": [{ title: "What patients mention", period: "September – November 2026",
    rows: [
      { k: "The team", v: 9, tail: "of 14" },
      { k: "A doctor by name", v: 6, tail: "of 14" },
      { k: "Kind, caring or friendly", v: 6, tail: "of 14" },
      { k: "A patient for years", v: 4, tail: "of 14" },
      { k: "The office", v: 4, tail: "of 14" },
      { k: "Professional", v: 3, tail: "of 14" },
      { k: "On time, efficient, or seen the same day", v: 3, tail: "of 14" },
    ],
    note: "Read from the 14 new reviews with a written comment. A review can mention several things. Doctors named: Dr. Chesner in 4, Dr. Kapparova and Dr. Giraldo in 1 each." }],
  "6m": [], "12m": [],
};
const REVIEW_BARS_JN: Bars = { title: "What patients mention", period: "June – November 2026",
  rows: [
    { k: "The team", v: 14, tail: "of 24" },
    { k: "Kind, caring or friendly", v: 13, tail: "of 24" },
    { k: "A doctor by name", v: 11, tail: "of 24" },
    { k: "On time, efficient, or seen the same day", v: 8, tail: "of 24" },
    { k: "A patient for years", v: 7, tail: "of 24" },
    { k: "Professional", v: 6, tail: "of 24" },
    { k: "Would recommend", v: 6, tail: "of 24" },
    { k: "Gentle, painless or at ease", v: 5, tail: "of 24" },
    { k: "The office", v: 4, tail: "of 24" },
    { k: "The hygienist or cleaning", v: 4, tail: "of 24" },
  ],
  note: "Read from the 24 new reviews with a written comment. A review can mention several things. Doctors named: Dr. Chesner in 5, Dr. Farahani in 3, Dr. Kapparova in 2 and Dr. Giraldo in 1." };
REVIEW_BARS["6m"] = [REVIEW_BARS_JN];
REVIEW_BARS["12m"] = [REVIEW_BARS_JN];

/* A short panel under a chapter's figures, with a link. */
export type Aside = { h: string; b: string; href: string; link: string };
const AI_ASIDE: Aside = {
  h: "In ChatGPT",
  b: "A separate report reads ChatGPT’s answers to 5 questions a patient might ask about Manhattan dentists, every week since October 2025. ChatGPT has not named the practice in those answers yet. The report shows which practices it does name, the sources it relies on, and the work done so the site is easy for it to read.",
  href: "/chatgpt",
  link: "Open the ChatGPT report",
};

type Text = { h: string; b: string };
export type Chapter = { id: string; n: string; step: string; title: string; text: Record<WinId, Text>; cards: Record<WinId, Card[]>; charts: Chart[]; after?: string[]; queries?: Record<WinId, { rows: Query[]; note: string }>; bars?: Record<WinId, Bars[]>; aside?: Aside };

const CHAPTERS: Chapter[] = [
  { id: "instagram", n: "01", step: "Seen", title: "Instagram",
    text: {
      "3m": { h: "Dr. Tamay’s September and November reels drew the most responses of the year.",
        b: `Responses nearly doubled against June to August, to 1,235, while views eased 9% to ${short(41268)}. The account gained 56 followers net, against 71, and ended November at 809.` },
      "6m": { h: `Views reached ${short(86516)}, 56% more than December to May.`,
        b: "Responses rose 84% to 1,885: the account posted more often, and each piece drew more responses. The account gained 127 followers net and ended November at 809." },
      "12m": { h: `Instagram content was seen ${short(141915)} times over the year.`,
        b: "Responses reached 2,911. Dr. Farahani’s This or That reel drew the most views and the widest reach of the year, and Dr. Tamay’s September 18 and November 20 reels the most responses." },
    },
    cards: {
      "3m": [card("3m", "Instagram", "Responses"), card("3m", "Instagram", "Views"), card("3m", "Instagram", "Net new followers"), card("3m", "Instagram", "Engagement rate")],
      "6m": [card("6m", "Instagram", "Views"), card("6m", "Instagram", "Responses"), card("6m", "Instagram", "Net new followers")],
      "12m": [card("12m", "Instagram", "Views"), card("12m", "Instagram", "Responses")],
    },
    charts: [CHART("c-views"), CHART("c-resp")],
    bars: perWin(AGE_BARS) },
  /* Added December 11. Facebook leaves out June 22 – July 31 and compares a
     day; LinkedIn is recorded from March 20, 2026, so it compares at 3 months
     only. */
  { id: "social", n: "02", step: "Seen", title: "Facebook and LinkedIn",
    text: {
      "3m": { h: "LinkedIn interactions more than tripled, to 256.",
        b: "The October 15 post from the Manhattan Magazine Wellness Summit at Hudson Yards drew 162 of them. LinkedIn followers reached 136 by the end of November, double the 67 of March. Facebook views averaged 26 a day, against 38 for June to August, leaving out June 22 to July 31." },
      "6m": { h: "LinkedIn posts were seen 2,142 times and drew 334 interactions.",
        b: "The October 1 video, on knowing the person behind the smile, was seen 451 times, the most of any post. In July the page shared the practice’s Modern Luxury Manhattan Best of the City 2026 recognition. Facebook views averaged 31 a day, against 26 for December to May." },
      "12m": { h: "LinkedIn followers doubled, to 136 from 67 in March.",
        b: "LinkedIn posts drew 334 interactions, all from June on. Facebook content was seen 9,083 times over the year, leaving out June 22 to July 31, and the page ended November with 981 followers." },
    },
    cards: {
      "3m": [card("3m", "LinkedIn", "Interactions", "LinkedIn interactions"), card("3m", "LinkedIn", "Views", "LinkedIn views"), card("3m", "Facebook", "Views a day", "Facebook views a day"), LI_FOLLOW_CARD],
      "6m": [card("6m", "LinkedIn", "Interactions", "LinkedIn interactions"), card("6m", "LinkedIn", "Views", "LinkedIn views"), card("6m", "Facebook", "Views a day", "Facebook views a day"), LI_FOLLOW_CARD],
      "12m": [card("12m", "LinkedIn", "Followers", "LinkedIn followers"), card("12m", "LinkedIn", "Interactions", "LinkedIn interactions"), card("12m", "Facebook", "Views", "Facebook views"), card("12m", "Facebook", "Followers", "Facebook followers")],
    },
    charts: [CHART("c-li"), CHART("c-fbv")] },
  { id: "search", n: "03", step: "Found", title: "Search",
    text: {
      "3m": { h: "539 clicks from Google, after the record months of June and July.",
        b: "June to August included June and July, the 2 highest months on record, 297 and 312. Clicks eased from 203 in September to 135 in November. Appearances fell as general searches such as “dentist nyc” fell away, so the click rate rose to 2.93% from 1.34%." },
      "6m": { h: "June and July brought the most clicks from Google of any month.",
        b: "1,375 clicks from June to November, against 1,423 from December to May. From March to July the homepage also appeared, well down the results, for general searches such as “dentist nyc”, which added appearances with few clicks." },
      "12m": { h: "2,798 clicks from Google over the year.",
        b: "Clicks ran above 200 every month from January to October, with June and July the highest, 297 and 312. The top search was the practice’s name." },
    },
    cards: Object.fromEntries((["3m", "6m", "12m"] as WinId[]).map((w) => [w, [card(w, "Search", "Search clicks", "Clicks"), card(w, "Search", "Search appearances", "Appearances"), card(w, "Search", "Search click rate", "Click rate")]])) as Record<WinId, Card[]>,
    charts: [CHART("c-search"), CHART("c-appear")],
    queries: TOP_QUERIES,
    aside: AI_ASIDE },
  /* Added December 11: the practice's Google Business Profiles. Google's view
     covers the latest 6 months, so the 6 and 12-month cards give July to
     November, and the table rows are in the 3-month view only. */
  { id: "listings", n: "04", step: "Found", title: "Google listings",
    text: {
      "3m": { h: "People viewed the practice’s Google listings 9,904 times.",
        b: "From September to November they also tapped to call 125 times, asked for directions 479 times and clicked through to the website 123 times. 4 in 5 views came from Google Search, the rest from Maps. These figures are available from July 2026." },
      "6m": { h: "People asked for directions to the offices 838 times since July.",
        b: "From July to November the listings for Lenox Hill, Plaza District and Murray Hill were viewed 17,107 times, and people tapped to call 174 times and clicked through to the website 210 times. Google’s listing figures go back to July 2026, so this view gives July to November." },
      "12m": { h: "People asked for directions to the offices 838 times since July.",
        b: "From July to November the listings for Lenox Hill, Plaza District and Murray Hill were viewed 17,107 times, and people tapped to call 174 times and clicked through to the website 210 times. Google’s listing figures go back to July 2026, so this view gives July to November." },
    },
    cards: {
      "3m": [card("3m", "Google listings", "Listing views"), card("3m", "Google listings", "Calls from the listings"), card("3m", "Google listings", "Direction requests"), card("3m", "Google listings", "Website clicks")],
      "6m": GBP_JN_CARDS,
      "12m": GBP_JN_CARDS,
    },
    charts: [CHART("c-gbp"), CHART("c-gbp-act")],
    bars: GBP_BARS },
  { id: "booking", n: "06", step: "Clicked to book", title: "Booking",
    text: {
      "3m": { h: "1,025 booking link clicks, with 362 in September, the most of any month.",
        b: "Each location’s new booking link went live on September 8. Over the 3 months the new links drew 619 and the earlier links 406, against 566 for June to August. November brought 353, the second-most of any month." },
      "6m": { h: "September and November brought the most booking link clicks of any month.",
        b: "1,591 over the 6 months, against 864 from December to May. The new links drew 619 and the earlier links 972." },
      "12m": { h: "2,455 clicks on booking links over the year.",
        b: "September 2026 brought 362, the most of any month, after each location’s new booking link went live on September 8, and November 353. Clicks on both the new and earlier links count." },
    },
    /* No change chip on the booking total: the new links exist only in the
       current window, so a percentage would mix link sets (Nov 10 review). */
    cards: {
      "3m": [{ ...card("3m", "Short links", "Booking link clicks"), c: undefined, prior: undefined, na: "On new and earlier links" }, NEW_LINK_CARD, BEST_MONTH_CARD],
      "6m": [{ ...card("6m", "Short links", "Booking link clicks"), c: undefined, prior: undefined, na: "On new and earlier links" }, NEW_LINK_CARD, BEST_MONTH_CARD],
      "12m": [card("12m", "Short links", "Booking link clicks"), NEW_LINK_CARD, BEST_MONTH_CARD],
    },
    charts: [CHART("c-book")],
    bars: BOOK_BARS },
  { id: "email", n: "07", step: "Kept in touch", title: "Email",
    text: {
      "3m": { h: "October brought 73 email clicks, the most of any month in the year.",
        b: `125 clicks from ${short(13375)} deliveries over the 3 months, against 118 from 8,471 for June to August. The click rate was 0.93%, against 1.39% for June to August, which included the July whitening and August 1 summer promotions.` },
      "6m": { h: "Email clicks more than tripled, to 243 from 66.",
        b: "Deliveries doubled, and the click rate rose to 1.11% of delivered emails from 0.62%. October’s emails drew 73 clicks, the August 1 summer promotion 52 and the July whitening promotion 50." },
      "12m": { h: `309 email clicks from ${short(32560)} deliveries over the year.`,
        b: "October brought 73, the most of any month in the year. The August 1 summer promotion drew 52 clicks and the July whitening promotion 50." },
    },
    cards: Object.fromEntries((["3m", "6m", "12m"] as WinId[]).map((w) => [w, [card(w, "Email", "Email clicks", "Clicks"), card(w, "Email", "Emails delivered", "Delivered"), card(w, "Email", "Email click rate", "Click rate")]])) as Record<WinId, Card[]>,
    charts: [CHART("c-mail"), CHART("c-deliv")],
    bars: MAIL_BARS },
  /* Calls and texts start in July 2026, so the 6 and 12-month cards give July
     to November, labeled, and the table rows are in the 3-month view only. */
  { id: "phone", n: "08", step: "Answered", title: "Calls and texts",
    text: {
      "3m": { h: "The team answered 2,684 calls over the 3 months.",
        b: `Patients also sent 4,263 texts, and the practice sent 3,571 appointment reminders. Patients completed 1,645 appointments at ${LOC3}, 80 of them for new patients. Among the doctors, Dr. Chesner completed the most, 264, and Dr. Elchami the most for new patients, 30. Calls and texts are recorded from July 2026, when the practice’s phone and texting system began.` },
      "6m": { h: "3,928 calls answered since the phone and texting system began in July.",
        b: `From July to November patients sent 5,566 texts, and the practice sent 4,665 appointment reminders. Patients completed 3,310 appointments at ${LOC3} over the 6 months, 149 of them for new patients. Among the doctors, Dr. Chesner completed the most, 517, and Dr. Elchami the most for new patients, 51.` },
      "12m": { h: "Patients completed 6,870 appointments over the year, 301 of them for new patients.",
        b: `They were at ${LOC3}. Among the doctors, Dr. Chesner completed the most, 1,013, and Dr. Elchami the most for new patients, 86. The practice’s phone and texting system began in July 2026. From July to November the team answered 3,928 calls, patients sent 5,566 texts, and the practice sent 4,665 appointment reminders.` },
    },
    cards: {
      "3m": [card("3m", "Phone and text", "Calls answered"), card("3m", "Phone and text", "Texts from patients"), card("3m", "Appointments", "Appointments completed"), card("3m", "Appointments", "New-patient appointments completed", "For new patients")],
      "6m": [SINCE_JULY_CALLS, SINCE_JULY_TEXTS, card("6m", "Appointments", "Appointments completed"), card("6m", "Appointments", "New-patient appointments completed", "For new patients")],
      "12m": [card("12m", "Appointments", "Appointments completed"), card("12m", "Appointments", "New-patient appointments completed", "For new patients"), SINCE_JULY_CALLS, SINCE_JULY_TEXTS],
    },
    charts: [CHART("c-calls"), CHART("c-texts")],
    bars: APPT_DOC_BARS },
  { id: "reviews", n: "09", step: "Recommended", title: "Google reviews",
    text: {
      "3m": { h: "15 new Google reviews, up from 13 for June to August.",
        b: "Lenox Hill received 11 and Plaza District 4. The practice’s texting system sent 870 review invitations over the 3 months. On December 11, the practice’s Google listings for Lenox Hill, Plaza District and Murray Hill held 374 reviews, rated 5.0." },
      "6m": { h: "28 new Google reviews from June to November, after none from December to May.",
        b: "Lenox Hill received 19, Plaza District 6 and Murray Hill 3. From July to November, the practice’s texting system sent 1,300 review invitations. On December 11, the practice’s Google listings for Lenox Hill, Plaza District and Murray Hill held 374 reviews, rated 5.0." },
      "12m": { h: "28 new Google reviews over the year, all from June on.",
        b: "From July to November, the practice’s texting system sent 1,300 review invitations. On December 11, the practice’s Google listings for Lenox Hill, Plaza District and Murray Hill held 374 reviews, rated 5.0." },
    },
    cards: Object.fromEntries((["3m", "6m", "12m"] as WinId[]).map((w) => [w, [card(w, "Google reviews", "New Google reviews"), w === "3m" ? card(w, "Google reviews", "Review invitations sent", "Invitations sent") : SINCE_JULY_INV, RATING_CARD]])) as Record<WinId, Card[]>,
    charts: [CHART("c-reviews")],
    bars: REVIEW_BARS },
];

/* Internal paragraphs under the booking chapter (Weave requests, Murray Hill's form). */
const BOOKING_INTERNAL = [
  "Booking by doctor (checked December 14): not available. The Book with Dr. buttons on the doctor pages (live November 30) use each office’s booking link, for example Dr. Chesner’s use /lenoxhill-booking-weave, the Lenox Hill link, so Short.io counts them under the office. Weave’s Request History has no provider column, and GA4 has undercounted since September 30. The chapter instead shows completed appointments by doctor from Weave, beside Calls and texts. For next year, Walter’s call: a short link per doctor’s button, or a GA4 event that records the doctor. Notes: claude/booking-by-doctor-2026-12-14.md.",
  "Online booking requests (Weave Request History, read December 11; counts only): 15 in all, for appointments from September 2 to December 16, against 497 clicks on the 4 Weave booking links from September to November (Lenox Hill 151, Plaza District 139, Upper East Side 125, all locations 82). Lenox Hill 8: 4 accepted, 3 dismissed, 1 rejected. Plaza District 6: all dismissed, on December 1–2. Upper East Side 1: pending since its October 27 appointment date, never reviewed. Weave records no source for any of them.",
  "The Upper East Side and all-locations links open Weave booking id 646d6584…, which is the practice’s Weave organization (the page where a patient picks a location), not a missing location. That answers the December 9 question.",
  "Murray Hill’s booking form (the site’s booking page and popup, nyc-dental-smiles-booking on Vercel) keeps no record: each request is an email through Resend to appointments@nycdentalsmile.com. Resend keeps 30 days (1 request, November 13, and no sends at all since) and Vercel 24 hours, so the year can only be counted from that inbox, which is not in Walter’s Gmail (searched December 11). Left out of the client view (Walter, December 11: “the things you can’t answer, leave out”). For scale, the Murray Hill booking link drew 122 clicks from September to November, and clicks that open the popup on the site never reach the link. 2 parts of the form can drop a real request while showing success: the hidden website field (a password manager could fill it) and the 3-second timing check, which compares the visitor’s clock with the server’s.",
];

/* The website chapter (05) is the same in every view: January to September
   2026, from REFERRERS. */
const WEBSITE = {
  id: "website", n: "05", step: "Visited", title: "Website",
  h: "About half of website visits came from Google search.",
  b: "Google search brought 2,095 of the 3,996 visits from January to September 2026. Direct visits brought 1,402: people typing the address, using a bookmark, or following a link that does not show where it came from, such as one in a text message. Instagram sent 164, the most of any social channel.",
  cards: [{ k: "Website visits", v: "3,996", na: "January to September 2026" }, { k: "From Google search", v: "2,095", na: "52% of visits" }] as Card[],
  period: "January – September 2026",
  months: REF_MONTHS,
  rows: REF_ROWS,
  note: "Visits by where they came from. October and November are left out while the site’s visit tracking is confirmed, so this part covers January to September 2026 in every view. 181 visits from June and July are also left out while we confirm what ran from June 22 to July 31.",
};

/* ------------------------------------------------------------ WEBSITE WORK */
/* Walter, Dec 11: the 2026 work on nycdentalsmiles.com, the same list as the
   Canva deck's slide 8 (no dates; Walter: "it's irrelevant when the work
   happened"). The same in every view. The client copy says "online booking"
   for Weave. Dates and sources, internal only. */
const WORK = {
  kicker: "Behind the numbers",
  title: "Website work in 2026",
  lede: "19 updates to nycdentalsmiles.com this year, in 4 groups.",
  groups: [
    { t: "Pages and reviews", items: [
      "A services hub and 6 new service pages, each over 1,000 words",
      "7 new doctor pages, reviewed with the doctors before launch",
      "Google reviews on Home and About, rated 5.0 on Google",
      "A Write a Review button, so patients can post a Google review from the site",
    ] },
    { t: "Booking", items: [
      "A custom booking form for Dr. Farahani and Dr. El Chaar at Murray Hill, opening in a pop-up on the site",
      "Online booking at 3 offices, and a tracked booking link for all 4",
      "A Book with Dr. button on every doctor page, for that doctor’s office",
      "The Murray Hill booking pop-up added to Dr. Farahani’s and Dr. El Chaar’s pages",
    ] },
    { t: "Google and AI search", items: [
      "A full search audit of the site: 41 items and a plan",
      "Search descriptions and structured data for the 15 new pages",
      "A guide for AI tools, and the sitemap sent to Google",
      "New titles for 15 main pages, such as Dental Implants in Manhattan",
      "Homepage details for Google: office phone numbers and the rating",
      "One main heading per page, and descriptions for 42 images",
    ] },
    { t: "Site care", items: [
      "8 old doctor page addresses now open the new pages",
      "Every page, link and image on the site checked",
      "About 30 more old addresses, such as /contact, now open the right page",
      "Footer links to Doctors, Technology, Blog and Locations, and a year that updates itself",
      "A new cookie consent banner",
    ] },
  ],
  internal: [
    "Dates (Canva deck slide 8 speaker notes): Murray Hill booking form built April 24 – May 15 (nyc-dental-smiles-booking repo); service pages October 1; doctor pages live in October (WordPress posts built August 28); booking links September 8 (4 to Weave, Murray Hill to the site’s booking page); Book with Dr. buttons November 30; reviews widget and Write a Review button December 4; Murray Hill pop-up on the doctor pages December 7 (WPCode 2165); search audit September 15; descriptions, structured data, robots.txt, llms.txt and sitemap October 14; redirects, links, titles, headings, alt text, footer and homepage details December 8 (claude/nycds/site-fixes-2026-12.md); cookie banner (WPConsent replacing CookieAdmin) December 8 by Johana, confirmed December 9.",
    "Not listed: the Manhattan guide (not published), office pages (not built), the October 14 noindex fix. Several items fall after November 30, the review’s data end; the list is the year’s work, not the windows’.",
  ],
};

/* --------------------------------------------------------------------- ADS */
/* Walter, Dec 11: the year's Facebook and Instagram ad campaigns for NYC
   Dental Smiles and NYC Smile Pass, from the 2 Ads Manager campaign exports he
   shared (reporting January 1 – December 11, 2026). The December offer is
   updated from the ad-level export he shared December 14 (November 14 –
   December 13): its 2 ads added together. His choices: show spend and
   cost per result; say it plainly ("ads", "Facebook and Instagram", NYC Smile
   Pass by name) in this section; keep the Facebook June 22 – July 31 stretch
   and the 181 ad-tagged website visits left out elsewhere for now.
   The same in every view: the exports have no start dates, so a campaign cannot
   be placed in the windows. Each figure below is the export's own; link clicks
   are link click-through rate × impressions (a whole number for every
   campaign), and reach is per campaign, never added. Files:
   claude/nycds/ads-dec11.md in the project. */
type AdRaw = { name: string; when: string; spent: number; budget?: number; impressions: number; reach?: number; ctr: number;
  result?: { n: number; cost: number; k: string }; running?: boolean };

/* The running campaign's figures run to this date (the Dec 14 export). */
const ADS_RUNNING_TO = "December 13";
type AdBrandRaw = { brand: string; period: string; lede: string; campaigns: AdRaw[] };

const ADS_RAW: AdBrandRaw[] = [
  { brand: "NYC Dental Smiles", period: "Summer 2026", lede: "link clicks from 2 summer campaigns",
    campaigns: [
      // "July Whitening Promo 2026": lifetime budget $312.50; landing page views.
      { name: "July Whitening Promo", when: "Ended July 31. The same offer went out by email on July 6.", spent: 312.5, impressions: 35238, reach: 21990, ctr: 2.114195,
        result: { n: 596, cost: 0.52432886, k: "offer page visits" } },
      // "Summer Campaign 2026": ad set budget; no result recorded.
      { name: "Summer Campaign", when: "Ended July 1", spent: 245.05, impressions: 12014, reach: 7899, ctr: 1.548194 },
    ] },
  { brand: "NYC Smile Pass", period: "August – December 2026", lede: "link clicks from 4 campaigns",
    campaigns: [
      { name: "First Month Free", when: "August, ended August 30", spent: 749.9, budget: 750, impressions: 86990, reach: 62053, ctr: 2.576158,
        result: { n: 1604, cost: 0.4675187, k: "offer page visits" } },
      // "Reel Leads Fall 2026": no result recorded.
      { name: "Reel campaign", when: "Fall, ended November 9", spent: 399.88, budget: 400, impressions: 12198, reach: 7884, ctr: 14.092474 },
      // "Reel Engagement/Follows Fall 2026": profile visits.
      { name: "Reel for follows", when: "Fall, ended November 9", spent: 99.93, budget: 100, impressions: 4216, reach: 2666, ctr: 6.214421,
        result: { n: 336, cost: 0.29741071, k: "Instagram profile visits" } },
      // "Smile Pass December 2026 - $79 Offer": active, ends December 31. From
      // the ad-level export of Dec 14 (Nov 14 – Dec 13), ad set "Smile Pass EOY
      // Offer 2026", 2 ads on the campaign budget ($350 in the Dec 11 export):
      // Reel 1 ($79/month) $41.27, 4,041 impressions, 3,030 reach, CTR 1.806484
      // (73 link clicks), 42 landing page views at $0.98261905; Reel 2 (2027
      // Wellness) $4.67, 567, 524, 0.529101 (3), 2 at $2.335. Reach can't be
      // added across the 2 ads, so the row shows offer page visits instead
      // (Walter, Dec 14). ctr is the 2 ads' 76 link clicks over 4,608 impressions.
      { name: "$79 Offer", when: "December, running through December 31", spent: 45.94, budget: 350, impressions: 4608, ctr: (76 / 4608) * 100,
        result: { n: 44, cost: 45.94 / 44, k: "offer page visits" }, running: true },
    ] },
];

/* Money as the cards show it: under $1 in cents, otherwise dollars and cents. */
const money = (v: number): string => (v < 1 ? `${Math.round(v * 100)}¢` : Number.isInteger(v) ? `$${v.toLocaleString("en-US")}` : `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
const linkClicks = (c: AdRaw) => Math.round((c.impressions * c.ctr) / 100);
export const ADS_CHECK = ADS_RAW; // read by the render check against the exports

const ADS = {
  kicker: "Facebook and Instagram",
  title: "Ads in 2026",
  lede: `6 campaigns this year: 2 for NYC Dental Smiles in the summer, and 4 for NYC Smile Pass from August on. The December offer is counted through ${ADS_RUNNING_TO}, 2026. The same in every view.`,
  top: Math.max(...ADS_RAW.flatMap((b) => b.campaigns.map(linkClicks))),
  brands: ADS_RAW.map((b) => {
    const clicks = b.campaigns.reduce((s, c) => s + linkClicks(c), 0);
    const spent = b.campaigns.reduce((s, c) => s + c.spent, 0);
    const shown = b.campaigns.reduce((s, c) => s + c.impressions, 0);
    return {
      brand: b.brand, period: b.period, lede: b.lede,
      clicks: clicks.toLocaleString("en-US"),
      stats: [
        { v: money(spent), k: "spent" },
        { v: money(spent / clicks), k: "a link click" },
        { v: short(shown), k: "times shown" },
      ],
      campaigns: b.campaigns.map((c) => {
        const n = linkClicks(c);
        const parts = c.running
          ? [`${money(c.spent)} of ${money(c.budget ?? 0)} spent by ${ADS_RUNNING_TO}`,
             c.result ? `${c.result.n.toLocaleString("en-US")} ${c.result.k}, ${money(c.result.cost)} each` : `${short(c.reach ?? 0)} reached so far`]
          : [`${money(c.spent)} spent`, `${short(c.reach ?? 0)} reached`, c.result ? `${c.result.n.toLocaleString("en-US")} ${c.result.k}, ${money(c.result.cost)} each` : `${money(c.spent / n)} a link click`];
        return { name: c.name, when: c.when, clicks: n, clicksText: n.toLocaleString("en-US"), unit: n === 1 ? "link click" : "link clicks", running: !!c.running, detail: parts.join("  ·  ") };
      }),
    };
  }),
  note: "Link clicks are clicks on an ad’s link. Offer page visits count the clicks where the offer page finished loading. Reach is the number of people who saw a campaign, so it is not added across campaigns.",
};

const ADS_INTERNAL = [
  "Source: Ads Manager campaign exports for the NYCDS and Smile Pass ad accounts, reporting January 1 – December 11, 2026, shared by Walter December 11; the Smile Pass December offer from the ad-level export Walter shared December 14 (November 14 – December 13), its 2 ads added together. Link clicks = link click-through rate × impressions (745, 186, 2,241, 1,719 and 262 come out whole, and the December offer’s 73 and 3). Totals: NYCDS $557.55, 47,252 impressions, 931 link clicks, 59.9¢ each; Smile Pass $1,295.65, 108,012 impressions, 4,298 link clicks, 30.1¢ each. On December 11 the December offer read $1.77, 317 impressions, 309 reach and 1 link click. Attribution: Summer Campaign and Reel Leads 7-day click, 1-day view or 1-day engaged-view; July Whitening Promo, First Month Free and the $79 Offer 7-day click or 1-day view; Reel Engagement/Follows 1-day click. No start dates in the exports, so the section is the same in every view; it runs to December 11, and the December offer to December 13.",
  "Results: offer page visits are Ads Manager landing page views (July Whitening Promo 596 at $0.524, First Month Free 1,604 at $0.468); Reel Engagement/Follows counts Instagram profile visits (336 at $0.297); the $79 Offer counts landing page views too, 44 so far at $1.044 (Reel 1 ($79/month) 42 at $0.983, Reel 2 (2027 Wellness) 2 at $2.335). Its reach can’t be added across the 2 ads (3,030 and 524), so its row shows offer page visits instead (Walter, December 14). Summer Campaign 2026 and Reel Leads Fall 2026 record no result, so their rows give the cost a link click. A leads campaign with 1,719 link clicks and no leads recorded is worth checking in Ads Manager (lead form or pixel event) before this goes out. Export names shown as: Reel Leads Fall 2026 → Reel campaign, Reel Engagement/Follows Fall 2026 → Reel for follows, Smile Pass December 2026 - $79 Offer → $79 Offer.",
  "Overlap with what is left out: both NYCDS campaigns end inside the Facebook stretch of June 22 – July 31 (Summer Campaign July 1, July Whitening Promo July 31), so they are the likely source of its views and of GA4’s 181 ad-tagged visits (ig / paid 116, fb / paid 47, an / paid 18). Ads Manager counts 596 offer page visits for the promo alone, far more than 181, so its landing page is probably outside the GA4-tracked site or its links were not tagged; not checked. Walter, December 11: keep the stretch and the 181 visits left out for now. The client FAQ still says we are confirming the stretch.",
  "Smile Pass is otherwise out of the review (Walter, Nov 9); its 2 emails and short links stay out. Its Instagram reels of October 1 and September 17 show boosted reach (7,929 and 3,063), close to the 2 reel campaigns’ reach (7,884 and 2,666), so they are most likely the promoted posts; not confirmed. EEC (DDS PC) ran its own July 2026 Whitening Promo ($312.05, 696 link clicks, 404 landing page views); it belongs to the EEC review.",
];

/* ------------------------------------------------------------ DATA NOTES */
const NOTES = [
  { title: "Search clicks eased to 135 in November", body: "US clicks ran 45 to 54 a week from September 7 to October 18, 41 and 42 in the last 2 October weeks, then 32, 38, 30 and 26 in the November weeks (all countries 148 for the month, against 208 in October). Appearances rose (7,026 against 5,947), so this is fewer clicks per appearance. Of the 66 fewer clicks, the searches Google lists account for 15 (59 to 44), and the listed name searches for 17 (54 to 37; general listed searches rose 2): the top search, “nyc dental smiles”, drew 18 clicks from 53 appearances in November against 34 from 62 in October, at average position 1.5 against 1.3. The other 51 are in searches Google does not list, so the pull cannot say which. The doctor pages also moved to /doctors/ addresses in October and November (the old /dr- addresses redirect; Dr. Eisdorfer’s and Dr. Giraldo’s go to /ourdoctors/): listed doctor-page clicks were 6 in November, all on the new addresses, against 6 to 10 a month from August. The Google listings (read December 11) show no shift that would explain it: November brought 40 calls from the listings against 47 in October, 170 direction requests against 135 and 48 website clicks against 41, on 3,010 listing views against 3,511. The client text gives the November figure without a cause." },
  { title: `Facebook views: ${short(20051)} between June 22 and July 31`, body: `That is 69% of the 12 months’ ${short(29134)} (June 1 to 21 recorded 600). Page visits peaked on June 22 (59). The same stretch has Instagram reach at 917 a day in July with no July piece above 763 reach. It decides the Facebook comparison in every window: 3 months 2,393 against 22,021 (−89.1%; without the stretch 26.3 a day against 37.9, −30.6%), 6 months 24,414 against 4,720, 12 months 29,134 against 1,740. Page visits: 3 months 160 against 301, 6 months 461 (from March 30, 2026). The website answers part of it: GA4 has Meta ad-tagged visits only in June and July (fb / paid 47, an / paid 18, ig / paid 116), so Meta ads ran in the stretch. Walter, December 11: leave the stretch out. So the client view shows Facebook views without June 22 – July 31, compared a day (3 months 26.3 against 37.9, −30.6%; 6 months 30.5 against 25.9, +17.6%; 12 months 9,083), and page followers (981). Page visits are not shown (160 in 3 months). This full chart, with the stretch, stays in the internal build. The year before is thin too: Metricool returns Facebook views on 8 to 14 days a month before September 2025 (a day without views has no row).` },
  { title: "Website visit tracking stops on September 30, 2026", body: "GA4 US new visitors read 14 for October and 6 for November (all countries 23 and 12), and 126 of 323 October sessions and 97 of 218 November sessions have no source, against 8 of 481 in September. Every window ends in November, so website measures are out of all 3; the client brief and FAQ say visit tracking from October on is being confirmed, as the weekly report does. Johana switched the consent banner to WPConsent on December 8 and reports GA4 requests working; GA4 Realtime, Site Kit and Meta Pixel consent are still to be checked. Website measures return to the windows once a full window is clean. The 2026 sources chart (Walter, Nov 10) covers January to September only and is the same in every view. The pull leaves out gipkd.com, figmentcreative.com and every *.vercel.app source." },
  { title: "Booking links: 2 sets, one basis in every window", body: "The 4 Dentrix links (NYCDS-58th-Street, NYCDS-60th-Street, NYCDS-5thAve from September 12, 2025; NYCDS-35thStreet from October 21, 2025) and the 5 links created September 8, 2026 (4 to Weave, including all locations, which shares the Upper East Side address; murray-hill-booking to the site’s booking page) count together, as in the weekly report. Every window gives the total, with the new links’ 619 and the earlier links’ figure in the client note; booking does not lead any view. The Dentrix links alone: 406 against 566 at 3 months (−28.3%), 972 against 864 at 6 months (+12.5%); by month 190 (August), 180, 88, 138. nycds-5thAve (mixed case) counts with NYCDS-5thAve, as in the weekly pull; the older /60thStreet and /58thStreet paths (not on the allowlist) are left out. Short.io’s monthly counts moved between the November 9 and December 7 reads (October 2025 110 to 115, November 2025 115 to 113, December 84 to 86, February 166 to 164, March 148 to 131, April 120 to 132, May 221 to 228, July 227 to 221, August 195 to 190, September 358 to 362, October 299 to 310); this edition uses the December 7 read throughout." },
  { title: "Website link clicks are held out of the client rows", body: "6 months read 1,054 against 239: June 54, July 136, August 249, September 77, October 199, November 339 (283 on /nycds-website, unexplained). The December 7 read moved about 190 /nycds-website clicks from July to August (293 and 39 on November 9). October was mostly the boosted Facebook post (152 of the week of October 26, 114 attributed). The bare short domain has also been a link page made in Short.io since February 25, 2026, not the homepage (56 in November). 3 months 615 against 439; 12 months 1,293. The client copy does not mention the boost (Nov 2 rule)." },
  { title: "Search: general searches and Dr. El Chaar searches", body: "Appearances rose from about 4,000 a month (December to February) to 29,605 in June as the homepage showed for general searches at positions 30 to 60, then fell from August. They drive the appearances, click rate and position comparisons at 3 and 6 months; the client notes explain them. Separately, searches for Dr. El Chaar by name (inside the name rule) showed this site 492 times June to August (weighted position 9.6) and 22 times September to November (31.7): that, not more clicks, lifts the 3-month name-search rate (clicks 140 against 217; without El Chaar searches 14.7% against 15.8%) and lowers the 6-month one (514 against 178; without them 15.4% against 15.6%). Both client notes say so. Decide whether El Chaar stays in the NYCDS name rule (it is in the weekly rule v1-nov3), and whether New Dimension Dentistry joins it: 6 clicks September to November, 2 of the 3-month top searches, and site: searches for newdimensiondentistry.com show this site. Search Console starts October 7, 2025." },
  { title: "Instagram history", body: "Metricool’s account timelines start August 23, 2025; interactions from June 20, 2025 come from its imported post history; the follower count starts June 17, 2026 and daily gains and losses January 2026. So 12-month views and responses stand alone, and net followers compare only at 3 months." },
  { title: "Email: what counts as NYCDS", body: "Every Constant Contact sender other than EEC’s, less both Smile Pass emails (Smile Pass is out of the review): the July 15 NYC Smile Pass announcement and the November 30 Smile Pass Intro Offer (12 delivered, sent as NYC Smile Pass). 49 sends since November 2024. That includes the small event lists (White Party, Manhattan Magazine, Dr. Eisdorfer’s party). The 2 Oral Genome emails are sent as “Edgard El Chaar, DDS, PC” and are counted in the EEC review, not here. No NYCDS email went out between December 24, 2024 and October 14, 2025, and none in November 2026 after November 5 (the Thanksgiving email is still a draft). Constant Contact keeps revising recent emails a little: October 19 read 40 clicks on November 9 and 41 now, October 28 30 and 32, November 5 3,532 delivered and 28 clicks, now 3,526 and 33." },
  { title: "Short links count Human clicks here, all clicks in EEC", body: "This review uses the NYCDS weekly basis (Short.io’s unfiltered path view, which equals the dashboard’s Human clicks). The EEC review counts all clicks. The 2 reviews’ short-link figures are not on the same basis (open decision 3 in the NYCDS handoff)." },
  { title: "Weave: what the calls, texts and appointments cover", body: "Read December 11, 2026 in Walter’s logged-in Weave through Weave’s analytics endpoints, as monthly aggregates; no patient details copied. 3 locations: Lenox Hill, Plaza District, Upper East Side (Murray Hill is not on Weave). Phones and texts start July 7–9, 2026, so their rows are in the 3-month view only, with July to November on the 6 and 12-month chapter cards; they first compare in the edition ending January 2027 (November to January against August to October, as July is a partial month). Each month’s locations add up to the total, incoming calls equal answered + missed + abandoned, texts sent equal the sum of their categories, and appointment statuses (completed + cancelled + no-show) equal the total. September to November matches the December 9 read for calls, appointments and reviews; texts moved by up to 2 (October 1,308 received against 1,310). Weave Marketing has no call-tracking numbers, and every online booking request’s source reads unknown, so calls and requests cannot yet be tied to a channel." },
  { title: "Unanswered calls: 937 in 3 months", body: "September to November: 516 missed and 421 abandoned of 3,621 incoming (25.9%). Answered 76.5% in September, 74.1% in October, 72.0% in November (July 63.7%, August 74.0%; December 1–10 74.2%). Plaza District answers least: 718 of 1,059 (67.8%), against Lenox Hill 1,616 of 2,105 (76.8%) and Upper East Side 350 of 457 (76.6%). Weave sent 442 missed-call texts. The client view shows calls answered only." },
  { title: "Appointments are shown but not compared", body: "Completed by month, December 2025 to November 2026: 681, 537, 525, 603, 653, 561, 667, 506, 492, 553, 564, 528. No-shows ran 6 to 22 a month before July and 30 to 44 after, and cancellations 49 to 94 before September and 103 to 132 after, as statuses changed when Weave went live (December 9 analysis); Dr. Eisdorfer and Dr. Giraldo also retired in 2026. So 3 months 1,645 against 1,665 (−1.2%), 6 months 3,310 against 3,560 (−7.0%) and 12 months 6,870 against 7,956 (−13.7%, December 9 read) stay internal. Weave’s “confirmed” status appears only from November (205)." },
  { title: "Google reviews: 28 since June, none in the 6 months before", body: "The total is the homepage reviews widget’s (Walter, December 11: the authoritative count), read from its Google sources on December 11: Plaza District 307 (5.0), Lenox Hill 60 (5.0), Murray Hill 7 (3.9), 374 in all, 4.98 weighted, shown as 5.0. The homepage’s own line still reads “Rated 5.0 Stars on Google (370)” from December 4 and is typed by hand in the Reviews pattern. Monthly counts cover the same 3 listings: Weave for Lenox Hill and Plaza District, as it also counts reviews with no text (the widget shows only 5-star reviews with text), on Google’s dates; every Lenox Hill review in the widget falls in Weave’s month, and 1 Plaza District review is July 30 on Google and August in Weave. Murray Hill is not on Weave: its listing has 3 reviews from July 2026 and 4 from about 3 years ago. By month: June 1, July 6, August 6, September 3, October 6, November 6; none from July 2025 to May 2026. Weave’s Upper East Side listing (5 reviews, March to May 2025; its invitations now bring private feedback, 11 from September to November) is not in the widget, and Weave reads Plaza District 308 against the widget’s 307. Review invitations began in July: 1,300 sent to November, 66 clicked. The year before had 42 on the 3 listings (Lenox Hill 35 from March to June 2025), so the 12-month figure would fall if compared; the 12-month view compares nothing this edition." },
  { title: "Google listings: read December 11", body: "Business Profile Manager’s Performance view, in Walter’s logged-in Chrome, for the 3 verified listings (Plaza District, Lenox Hill, Murray Hill), each month from July to November and the Sep – Nov and Jul – Nov totals; every listing’s months add up to its totals, and calls + directions + website clicks equal Google’s interactions in every month. Google’s view offers the latest 6 months only, so nothing compares until the edition ending January 2027 (November – January against August – October). Bookings and messages through the listings: 0 everywhere. The 5th Avenue (Upper East Side) listing is unverified (“Verification required”), so it has no figures: verifying it would add the 4th office. Google’s own year-on-year for Plaza District, July – November: interactions −24.0%, views −19.3%, searches −37.8%. Plaza District’s top searches July – November: “dentist” 441 and “dimensions” 367 of 953 (likely New Dimension Dentistry, see the search note). Murray Hill dipped in October: 18 actions and 45 searches, against 52 and 203 in September. Google showed Plaza District with 308 reviews on December 11, against the widget’s 307. Metricool’s Cranberry USA brand is connected to the Murray Hill listing (location 9861335636760626436), not the NYCDS brand, which has none: worth fixing in Metricool." },
  { title: "LinkedIn: recorded from March 20, 2026", body: "Metricool’s NYCDS brand has the LinkedIn page; its daily timeline starts March 20, 2026 at 67 followers. 9 posts, June 9 – November 18, none before; their impressions sum to 2,142 and interactions (reactions, comments, clicks, shares) to 334, matching the account timeline’s interactions. Most of the follower growth came May 18 – 22 (73 to 121), before any post. The October 15 Wellness Summit post’s 148 clicks are mostly image opens on a multi-image post. Post counts stay out of the client copy (data rules)." },
  { title: "Review topics: how they were counted", body: "The homepage widget’s feed (5-star Google reviews with text, Lenox Hill, Plaza District and Murray Hill) holds 24 reviews dated June 2 – November 26, 2026, which with 4 reviews without text make the 28 new reviews. Each was read on December 11 and coded by hand: the team (staff, front desk, assistants, the whole team), a doctor by name, kind or caring or friendly (welcoming, lovely, compassion), a patient for years, on time or efficient or seen the same day (including emergencies), professional, would recommend (including referring), gentle or painless or at ease, the office (clean, well run, new facility, technology), the hygienist or a cleaning. Doctors named: Dr. Chesner 5, Dr. Farahani 3 (all Murray Hill), Dr. Kapparova 2, Dr. Giraldo 1. No reviewer or staff names and no quotes go into the review. December 1 – 9 had 8 more with text (Dr. Chesner in 3)." },
  { title: "New patients: Weave’s contact type", body: "Weave’s appointment analytics filters past appointments by contact type (New Patient or Existing Patient). New Patient, completed: September – November 80 (of 93 scheduled), June – November 149 (181), December 2025 – November 2026 301 (348), so June – August 69 and December – May 152 (+15.9% at 3 months and −2.0% at 6 months, kept internal). Not compared in the client view for the same reasons as all appointments: history before July came from the practice system at go-live, and Weave flags its rates on this view as out of normal range (status mapping). Read in the app’s own view; nothing below the totals was copied." },
  { title: "Left out: Murray Hill booking form requests", body: "Walter asked (December 11) whether the review counts the Murray Hill form’s submissions. They exist only as emails to appointments@nycdentalsmile.com: Resend keeps 30 days and the form keeps no record (booking notes above), and the inbox is not in Walter’s Gmail. Walter, December 11: leave out what can’t be answered. Counting them needs whoever reads that inbox." },
  { title: "Self-check: 13 of 14 matched", body: "The pull rebuilt the November 23 week from its monthly data and matched the ledgers (all-country): Search 27 clicks and 2,235 impressions at position 48.7, GA4 19 visits from Google, Instagram 2,480 views, 120 reach per day, 807 followers, Facebook 119 views and 4 page visits, Short.io 173 named clicks. GA4 new visitors read 3 against the ledger’s 1; website measures are out of the review, so nothing here rests on it. Instagram interactions read 69 against the 61 published, as expected: pieces keep gathering after a week closes. US Search and GA4 figures sit within the all-country figures in every month." },
];

/* ---------------------------------------------------------------- DETAIL */
type Panel = { id: string; title: string; rows: [string, string][]; note: string; noteClient?: string; faq?: { q: string; a: string }[] };

const DETAIL_PANELS: Panel[] = [
  { id: "read", title: "How to read this review", rows: BRIEF.map((b) => [b.role, b.text] as [string, string]), note: "" },
  { id: "coverage", title: "What each source covers",
    rows: [
      ["Instagram views", "August 23, 2025 onward"],
      ["Instagram responses", "Post history from June 2025"],
      ["Followers gained and lost", "January 2026 onward"],
      ["Instagram reach and engagement rate", "June 12, 2026 onward"],
      ["Booking links", "September 2025 onward; new links for each location from September 8, 2026"],
      ["Email", "NYC Dental Smiles emails, shown from November 2025"],
      ["Confirmed email opens", "Every email from April 10, 2026"],
      ["Search", "October 2025 onward"],
      ["Website visits", "January to September 2026; visit tracking from October on is being confirmed, and 181 visits from June and July are left out"],
      ["Calls, texts and review invitations", "July 2026 onward, for Lenox Hill, Plaza District and Upper East Side"],
      ["Appointments completed", "Lenox Hill, Plaza District and Upper East Side, every month shown; not compared"],
      ["Google reviews", "Lenox Hill, Plaza District and Murray Hill, every month shown"],
      ["Instagram follower ages", "November 2026"],
      ["Facebook", "Every month shown, leaving out June 22 to July 31, 2026; page followers from March 30, 2026"],
      ["LinkedIn", "March 20, 2026 onward"],
      ["Google listings", "July 2026 onward, for Lenox Hill, Plaza District and Murray Hill"],
      ["What patients mention", "New Google reviews with a written comment"],
      ["New-patient appointments", "Lenox Hill, Plaza District and Upper East Side, every month shown; not compared"],
      ["Facebook and Instagram ads", "Every NYC Dental Smiles and NYC Smile Pass campaign in 2026, read December 11, 2026; the same in every view"],
    ],
    note: "From the December 7 pull, the December 9 email read and the December 11 Weave, LinkedIn, Google listing and review reads. Google listings: Business Profile Manager’s Performance view, which offers the latest 6 months (July 2026 on); the 5th Avenue listing is unverified and has no figures. LinkedIn: Metricool, from March 20, 2026. Facebook: the December 7 pull without June 22 – July 31 (Walter, December 11). A measure appears in a view only when its source covers every month of it, and is compared only when the earlier window is covered as well. Search Console starts October 7, 2025. GA4 starts October 10, 2025 and its new visitors stop on September 30, 2026, so website measures are out of the 3 windows; the 2026 sources chart covers January to September. Constant Contact has every NYCDS email since November 2024; the review shows November 2025 on (Walter, Nov 10). Weave: phones and texts from July 7–9, 2026 at the 3 Weave locations (Murray Hill is not on Weave), so their rows are 3-month only and the 6 and 12-month cards give July to November; appointments synced from the practice system back to June 2024 but not compared. Google reviews: the total and rating from the homepage reviews widget’s Google sources (Plaza District, Lenox Hill, Murray Hill; December 11), the monthly counts from Weave for Lenox Hill and Plaza District on Google’s dates plus the Murray Hill listing.",
    noteClient: "A measure appears in a view only when its record covers every month, and is compared only when the earlier period is covered too. The website section is the exception: it covers January to September 2026 in every view. Calls, texts and review invitations are recorded from July 2026, when the practice’s phone and texting system began, and Google listing figures go back to July 2026, so the 6 and 12-month views give July to November for them. LinkedIn is recorded from March 20, 2026." },
  { id: "method", title: "How the figures are measured",
    rows: [],
    note: "Instagram and Facebook: Metricool account timelines summed by day in New York time; responses are interactions (likes, comments, saves, shares) on feed posts and reels on their publish date; engagement rate is interactions ÷ summed daily reach. Short links: Short.io path view, unfiltered (Human clicks), nycdentalsmileteam.short.gy; booking = the 4 Dentrix links and the 5 links of September 8, 2026, by location; website links held out; Smile Pass, DDS-PC and unlisted paths left out. Email: Constant Contact per-send results, rates on delivered, both Smile Pass emails left out. Search: Search Console daily rows filtered to the US, position impression-weighted; searches by name on rule v1-nov3 over the US monthly query lists. Calls, texts, appointments and review invitations: Weave analytics for the 3 Weave locations (Lenox Hill, Plaza District, Upper East Side), read December 11 as monthly aggregates in New York time (no patient details). Google reviews: the total and rating from the homepage reviews widget’s Google sources (Lenox Hill, Plaza District, Murray Hill); the months from Weave for Lenox Hill and Plaza District on Google’s dates, and from the Murray Hill listing; Weave’s Upper East Side listing is not in the widget. Facebook: Metricool page media views by day, June 22 – July 31 left out, compared a day. LinkedIn: Metricool, each post’s impressions and interactions by publish date; followers from the daily timeline. Ads: the Ads Manager campaign exports (NYCDS and Smile Pass ad accounts, January 1 – December 11, 2026); link clicks = link click-through rate × impressions; results and cost per result as Ads Manager reports them. Google listings: Business Profile Performance by listing and month (views on Search and Maps; calls, directions and website clicks). Review topics: the widget feed’s reviews with text, coded by hand. New patients: Weave contact type New Patient, completed.",
    noteClient: "Instagram figures are summed by day. Responses are likes, comments, saves and shares on pieces published in the period; engagement rate is responses divided by each day’s reach, summed. Facebook views are compared a day, as the period before leaves out June 22 to July 31. LinkedIn views and interactions count each post by the day it was posted. Short links count clicks on each location’s booking links. Email clicks count each person once per email; email rates use delivered emails. Search figures and Google listing figures come from Google. Website visits are sessions, grouped by where each visit came from. Calls, texts and appointments come from the practice’s phone and texting system. Google reviews come from the practice’s Google listings, and what patients mention is read from each new review with a written comment. Ad figures come from Facebook and Instagram’s own reporting for each campaign.",
    faq: [
      { q: "Why do some figures have no comparison?", a: "A figure is compared only when the earlier period is fully covered. Otherwise it shows the date it is recorded or shown from." },
      { q: "Why are appointments not compared?", a: "The practice’s appointment records changed when its phone and texting system began in July 2026, so earlier months do not compare directly. Completed appointments are shown for each period on their own." },
      { q: "Why is Murray Hill not under calls and texts?", a: "Murray Hill is not on the practice’s phone and texting system, which records the calls, texts and appointments shown here. Its Google reviews are included." },
      { q: "Why do Facebook figures leave out June 22 to July 31?", a: "Facebook views in that stretch ran far above any other part of the year, and we are confirming it. So every Facebook figure leaves it out, and the comparison is made a day, as the period before then has fewer days. For the same reason, the website section leaves out 181 visits from June and July." },
      { q: "What do the ad figures count?", a: "Each campaign’s figures come from Facebook and Instagram’s own reporting. Link clicks are clicks on the ad’s link, and offer page visits count the clicks where the offer page finished loading. Reach is the number of people who saw a campaign, so it is not added across campaigns. The ads section covers every campaign this year and is the same in every view." },
      { q: "What are the Google listings?", a: "The entries Google shows for each office in Search and Maps, with the address, hours, phone number and reviews. They cover Lenox Hill, Plaza District and Murray Hill, and Google’s figures for them go back to July 2026." },
      { q: "How are the topics in reviews counted?", a: "We read each new Google review with a written comment and noted what it mentions, such as the team, a doctor by name or feeling at ease. A review can mention several things. Only the counts are shown." },
      { q: "What counts as a new patient?", a: "A patient the practice’s system marks as new to the practice. The figure counts their completed appointments at Lenox Hill, Plaza District and Upper East Side." },
      { q: "Why do website visits stop at September?", a: "Visit tracking from October on is being confirmed. The website section covers January to September 2026 and moves forward once the later months are confirmed." },
      { q: "What is a direct visit?", a: "A visit that does not show where it came from: someone typing the address, using a bookmark, or following a link in a text message or some apps." },
      { q: "Why do the locations have new and earlier booking links?", a: "Each location kept its earlier booking link when its new one went live on September 8, 2026. Clicks on both count." },
      { q: "Are booking link clicks appointments?", a: "No. They count clicks on each location’s booking links. Completed appointments at Lenox Hill, Plaza District and Upper East Side are shown in chapter 08, Called and texted the practice." },
      { q: "Why are email opens shown as confirmed opens?", a: "Many mail apps open every message on arrival to load images. Confirmed opens count people only; the email platform has reported them on every email since April 2026. All opens are shown alongside." },
      { q: "Why does Instagram’s app show different numbers?", a: "The app counts views differently and keeps updating. Every Instagram figure here comes from a single reporting tool, read December 7, 2026, so the periods compare." },
      { q: "Will these figures change?", a: "Some will. Responses keep coming in for weeks after a piece is published, so recent months can rise. Google keeps processing recent days, and short-link counts can be revised." },
      { q: "How often is the review updated?", a: "Monthly. Each view moves forward 1 month." },
    ] },
];

/* --------------------------------------------------------------- SOURCES */
/* Walter, Dec 11: a source label on every section, so it is clear where each
   one's figures come from ("it is not clear that this section is Weave"). He
   chose to name the tools in both builds, which lifts the earlier client-copy
   ban on Weave, Metricool, Short.io and Search Console for these labels.
   Website says Google Analytics (GA4 stays out of client copy); ads say
   Facebook and Instagram Ads Manager (Meta stays out). */
const SOURCES: Record<string, string> = {
  instagram: "Metricool, which reads the practice’s Instagram account. Read December 7, 2026.",
  worked: "Metricool, read December 7, 2026. Each post is shown from Instagram.",
  social: "Metricool, which reads the Facebook and LinkedIn pages. Read December 7 and 11, 2026.",
  search: "Google Search Console. Read December 7, 2026.",
  listings: "Google Business Profile, each office’s listing. Read December 11, 2026.",
  website: "Google Analytics. Read December 7, 2026.",
  booking: "Short.io, which counts clicks on each office’s booking link. Since September 8, the links for Lenox Hill, Plaza District and the Upper East Side open Weave online booking. Read December 7, 2026.",
  email: "Constant Contact. Read December 9, 2026.",
  phone: "Weave, the practice’s phone, texting and scheduling system. Read December 11, 2026, and by doctor on December 14.",
  reviews: "Google, through the homepage reviews widget (Elfsight) and Weave. Read December 11, 2026.",
  ads: "Facebook and Instagram Ads Manager, each campaign’s results. Read December 11, 2026, and the December offer again on December 14.",
  work: "Figment Creative’s project records.",
};

/* --------------------------------------------------------------- EXPORT */
export const RV = {
  client: "NYC Dental Smiles",
  studio: "Figment Creative",
  readOn: "December 7, 9 and 11, 2026",
  through: THROUGH,
  lead: LEAD,
  journey: JOURNEY,
  howTo: "Each view ends November 30, 2026. The 3 and 6-month views are compared with the equal period before them; the 12-month view is not compared. Switch periods at the top of the page.",
  chapters: CHAPTERS,
  website: { ...WEBSITE, internal: IS_INTERNAL ? REF_INTERNAL : [] },
  booking: { internal: IS_INTERNAL ? BOOKING_INTERNAL : [] },
  work: { ...WORK, internal: IS_INTERNAL ? WORK.internal : [] },
  ads: { ...ADS, internal: IS_INTERNAL ? ADS_INTERNAL : [] },
  sources: SOURCES,
  numbers: {
    lede: "Each measure here with its notes, compared with the equal period before it where that period is covered. Other figures show the date they are recorded or shown from.",
    rows: Object.fromEntries(
      (Object.keys(NUMBERS) as WinId[]).map((w) => [w, NUMBERS[w].map((r) => ({ ...r, noteInternal: IS_INTERNAL ? r.noteInternal : undefined }))]),
    ) as Record<WinId, Row[]>,
  },
  internalCharts: IS_INTERNAL ? CHARTS_ALL.filter((c) => c.internalOnly) as Chart[] : [],
  worked: {
    lede: "The Instagram pieces that went furthest.",
    hero: P.tamay as Piece,
    byWin: WORKED,
    footnote: "Read December 7, 2026. Pieces keep gathering responses.",
  },
  search: {
    parasInternal: IS_INTERNAL ? SEARCH_INTERNAL : [],
    /* Walter, Nov 10: no Position column in the client view. */
    table: IS_INTERNAL ? SEARCH_TABLE : { head: SEARCH_TABLE.head.filter((_, i) => i !== 4), rows: SEARCH_TABLE.rows.map((r) => r.filter((_, i) => i !== 4)) },
    tableCaption: "Search by month, December 2025 to November 2026",
    tableNote: pick("Google’s search reporting. Position is the average place in the results, lower is better (internal only). Name searches clicked: searches naming the practice or one of its doctors that led to a click.",
      "Google’s search reporting. Name searches clicked: searches naming the practice or one of its doctors that led to a click."),
  },
  notes: { lede: "Gaps, oddities and open questions. Internal only.", items: IS_INTERNAL ? NOTES : [] },
  detail: { lede: "How the review is built and what each source covers.", panels: DETAIL_PANELS.map((p) => ({ ...p, note: pick(p.note, p.noteClient ?? p.note) })) },
};
