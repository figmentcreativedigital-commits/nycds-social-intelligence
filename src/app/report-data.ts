/* ==========================================================================
   REPORT DATA  ·  NYC Dental Smiles
   --------------------------------------------------------------------------
   THIS CYCLE — a single week.
     November 23 – 29 against November 16 – 22: two 7-day windows, Monday to
     Sunday, directly comparable. Built on the 4 API pulls
     (scripts/*-pull.mjs), all read November 30, 9:11 – 9:12 AM. Metricool
     account totals for both weeks read November 30: November 16 – 22 views
     2,924 to 2,926, reach per day 209 to 210, Facebook views 189 to 191.
     Per-piece figures keep their day-after reading (interactions 138,
     engagement rate 9.43%).

   MASTHEAD — brief.lead (kicker, headline, deck, 4 figures). Headline is
     one idea; every figure renders in both builds. brief.head is the
     internal note shown under the figures.

   READ-DATE RULE — Metricool per-piece figures are each read the day after
     their week closed.

   WEBSITE (GA4) — the October 19 fix still does not show. The pull reads 52
     sessions and 3 new visitors; 2 sessions and 2 new visitors came from a
     spam referral (serpcraft.online, no engagement), dropped silently: 50
     sessions, 1 new visitor, 22 with no source (44%). All 3 new visitors
     landed on the homepage, so the 2 spam sessions are taken from its
     landing views: 28 less 2 = 26. All 3 new visitors were on desktop, so the
     2 spam visitors are taken from desktop users too: 22 desktop and 9
     mobile of 31, 71% and 29% (the pull reads 24 and 9 of 33). 2 sessions came
     from the November 2025 postcard QR code (directmail / qr). Client copy
     says website figures are being confirmed; no comparison.

   ADS AND EMAIL — none November 23 – 29 (Walter, Nov 30). The Thanksgiving
     email passed unsent; the Smile Pass Intro Offer ($79) email is a draft.
     detail.email is null.

   SHORT LINKS — Short.io API pull, path view, unfiltered, every week read
     November 30 (Walter, Nov 9). Booking 116 against 75; trend 60, 55, 102,
     75, 116 (October 26 now 60: 59 on Nov 16, 51 on Nov 23). Plaza District
     37, Lenox Hill 25, Murray Hill 25, Upper East Side 23, all locations 6,
     Dentrix Ascend links included. Veterans Day nomination 1. /nycsmilepass
     0. /* catch-all 2. Left out (Walter, Nov 30): /o7cvpm (Weave booking
     request, 1), /hYDr9l (Nov 2025 postcard QR, 2), /nycds-locations (2);
     /4NwBwU (1) and /dgMYW6 (1) as before.

   SEARCH — Search Console API pull (the Chart.csv figures). November 16 –
     22 re-read November 30: 33 clicks on 1,942 appearances (reported
     1,941). Searches by name on rule v1-nov3 (the site’s doctor pages now
     list 8 surnames, Eisdorfer gone; Giraldo still listed): 7 clicks from 68
     appearances. Doctor pages: 10 clicks from 142 appearances.

   SOCIAL — hidden until the social lead’s write-up arrives after first review.

   SMILE PASS — July 1 – November 29. GA4 pull: 3,434 new visitors, 13 this
     week against 8. Organic social from the Metricool connector, read
     November 30: Instagram 51 followers, Facebook 40; 8 reels, 4,317 organic
     views, 327 average reach; 3 new feed posts (Nov 25 – 27) promoting the
     $79 offer, 47 reach and 3 interactions in all.
     Membership leads 10, none new (Walter, Nov 30): the lead list of 12
     entries, less 2 repeat submissions. Names stay out of this file because
     the repo is public.
     Fall ads: Meta’s final export for October 1 – November 10, unchanged.

   CONTENT PUBLISHED — removed from the ledger and client-facing detail at
     Walter’s request.

   ENCODING — literal characters for apostrophes, dashes and the minus sign.
     No backslash-u escapes anywhere in the strings.

   Nothing here is estimated or inferred. Every value is carried from a source
   export, or is plain arithmetic on two figures already present.
   ========================================================================== */

type Variant = "client" | "internal";

export const VARIANT: Variant =
  process.env.NEXT_PUBLIC_REPORT_VARIANT === "internal" ? "internal" : "client";
export const IS_INTERNAL: boolean = VARIANT === "internal";

export const REPORT = {
  client: { name: "NYC Dental Smiles", short: "NYCDS", agency: "Figment Creative" },

  period: {
    label: "November 23 – 29, 2026",
    length: "7 days",
    comparedWith: "the 7 days before it (November 16 – 22)",
    paidStatus:
      "Both weeks are 7 days, Monday to Sunday, so every comparison is direct.",
  },

  copy: {
    scoreboard: {
      title: "The week in numbers",
      lede: "Each measure this week and the week before, with its trend over the last 5 weeks. This week is the plum point.",
    },
    worked: {
      title: "A National Flossing Day reel led the week",
      galleryTitle: "The feed pieces from this week, ranked by views",
    },
    attention: {
      title: "What needs attention",
      lede: "5 things worth a second look, each labeled so it is clear which to act on and which to note.",
    },
    learned: {
      title: "Learnings",
      lede: "6 things worth carrying into the next report.",
    },
    moves: {
      title: "Recommended next moves",
      lede: "6 actions, each with the reason behind it and the number that shows whether it worked.",
    },
    detail: {
      title: "Supporting detail",
      lede: "The figures behind the report. Open only what you need.",
    },
  },

  /* ------------------------------------------------------------- THE BRIEF */
  brief: {
    title: "The Brief",
    lede: "The week in brief.",
    head: "Booking links 116 against 75, the most of the 5 weeks, every location up; Plaza District 37 from 19. Doctor-page click rate 7.0% from 4.0%; Google appearances 2,234 against 1,942, but clicks 27 against 33, click rate 1.21% and position 48.7 from 38.5. Instagram after the Dr. Tamay week: reach per day 120 against 210, interactions 61 against 138, engagement rate 7.26%; the flossing reel drew 617 views and 46 interactions. Followers 807. Smile Pass 13 new visitors with no ads running; leads hold at 10.",
    /* The masthead lead, restructured November 16 (Walter: the 3-sentence
       paragraph at display size read as a wall of text). It runs kicker,
       headline, deck, figures, as the EEC report has since November 2.
       THE HEADLINE IS ONE IDEA, under about 12 words. The deck adds what the
       figures do not show. Every figure here renders in both builds; only
       `head` above is internal (shown under the figures in the internal
       build). Each figure carries last week's value in `was`. */
    lead: {
      kicker: "Booking links",
      headline: "Every location drew more booking clicks, led by Plaza District.",
      deck: "Plaza District nearly doubled to 37, and the 116 clicks in all were the most of the last 5 weeks.",
      figures: [
        { v: "116", l: "Booking link clicks", was: "from 75" },
        { v: "7.0%", l: "Doctor page click rate", was: "from 4.0%" },
        { v: "2,234", l: "Appearances in Google", was: "from 1,942" },
        { v: "807", l: "Instagram followers", was: "from 804" },
      ] as { v: string; l: string; was: string }[],
    },
    items: [
      {
        role: "The outcome",
        text: "Booking links 75 to 116: Plaza District 19 to 37, Lenox Hill 16 to 25, Murray Hill 16 to 25, Upper East Side 21 to 23, all locations 3 to 6. Doctor-page click rate 4.0% to 7.0%. Google appearances 1,942 to 2,234.",
        client: {
          role: "The standout",
          text: "Booking links drew 116 clicks, up from 75, and every location rose, led by Plaza District with 37. Doctor pages clicked through from Google 7.0% of the time, up from 4.0%.",
        },
      },
      {
        role: "Strongest signal",
        text: "The National Flossing Day reel with hygienist Katie: 617 views, 389 reach, 46 interactions, 6 shares, 11.8%. Dr. Laura Koo Min Chee’s reel 15.2%, the week’s highest. Followers 804 to 807; 11 Stories drew 261 impressions against 172.",
        client: {
          role: "The wider picture",
          text: "On Instagram, a National Flossing Day reel with hygienist Katie drew 617 views and 46 interactions, and Dr. Laura Koo Min Chee’s reel on aesthetic dentistry drew the week’s highest engagement rate, 15.2%. Followers rose to 807, and the site appeared in Google results 2,234 times, up from 1,942.",
        },
      },
      {
        role: "What softened",
        text: "Instagram after the Dr. Tamay week: reach per day 210 to 120, interactions 138 to 61, engagement rate 9.43% to 7.26%, views 2,926 to 2,474. Google clicks 33 to 27 over Thanksgiving week, click rate 1.70% to 1.21%, position 38.5 to 48.7; name searches 12.9% to 10.3%. Facebook views 191 to 119 and page visits 8 to 4. GA4 still shows the gap: 1 new visitor once a spam referral is removed, 22 of 50 sessions with no source. No email since November 5.",
        client: {
          role: "What we are monitoring",
          text: "We are confirming the website’s visit tracking after last month’s fix, so website figures are shown without a comparison this week.",
        },
      },
      {
        role: "Next action",
        internalOnly: true,
        text: "Confirm the GA4 tag with Aren and Johana. Settle how the booking trend reads earlier weeks. Send the Smile Pass intro offer email with a booking link before the offer ends December 31, after removing bounced addresses. Plan the next doctor reel.",
        client: {
          role: "What we are doing next",
          text: "We will keep building on short, practical reels with the team and the doctors, like the ones that led this week.",
        },
      },
    ] as { role: string; text: string; internalOnly?: boolean; client?: { role: string; text: string } }[],
  },

  /* ------------------------------------------------------------ SCOREBOARD */
  /* The ledger. `trend` runs oldest to newest and ends with this week. Each
     earlier point is that week's most recent reading, as published. Booking
     links are restated on the current rules for every week shown, all read
     the same day (Dentrix links included from the Nov 2 – 8 cycle).
     Change strings start with "+" or "−" (minus sign) to draw an arrow. */
  scoreboard: {
    weeks: ["Oct 26", "Nov 2", "Nov 9", "Nov 16", "Nov 23"],
    cols: [
      { label: "This week", sub: "Nov 23 – 29" },
      { label: "Previous week", sub: "Nov 16 – 22" },
    ],
    rows: [
      { group: "Booking links", k: "Booking link clicks", note: "Plaza District 37, Lenox Hill 25, Murray Hill 25, Upper East Side 23, all locations 6. The most of the 5 weeks. Every week is read the same day, so earlier weeks can shift slightly.", cells: [{ v: "116", c: "+55%" }, { v: "75" }], trend: [60, 55, 102, 75, 116], fmt: "int" },
      { group: "Google search", k: "Doctor page click rate", note: "All doctor pages: 10 clicks from 142 appearances. Dr. Tamay’s page led with 3.", cells: [{ v: "7.0%", c: "+3.0 points" }, { v: "4.0%" }], trend: [5.0, 2.3, 5.8, 4.0, 7.0], fmt: "pct1" },
      { group: "Google search", k: "Times the site appeared", note: "The most of the 5 weeks shown. Part of the growth came from broad searches such as “dentist in new york”.", cells: [{ v: "2,234", c: "+15%" }, { v: "1,942" }], trend: [1499, 1365, 1535, 1942, 2234], fmt: "int" },
      { group: "Google search", k: "Searches by name", note: "Click rate on searches for the practice or a doctor: 7 clicks from 68 appearances, against 9 from 70 the week before. “nyc dental smiles” drew 4.", cells: [{ v: "10.3%", c: "−2.6 points" }, { v: "12.9%" }], trend: [15.7, 20.0, 6.1, 12.9, 10.3], fmt: "pct1" },
      { group: "Google search", k: "Click rate", note: "Appearances rose while clicks eased over Thanksgiving week, mostly from broad searches far down the results.", cells: [{ v: "1.21%", c: "−0.49 points" }, { v: "1.70%" }], trend: [2.74, 2.71, 2.74, 1.70, 1.21], fmt: "pct" },
      { group: "Google search", k: "Clicks", note: "Thanksgiving week. Tuesday, November 24, led with 6.", cells: [{ v: "27", c: "−6" }, { v: "33" }], trend: [41, 37, 42, 33, 27], fmt: "int" },
      { group: "Instagram", k: "Followers", note: "Account total at the end of each week: 5 gained, 2 lost.", cells: [{ v: "807", c: "+3" }, { v: "804" }], trend: [792, 798, 801, 804, 807], fmt: "int" },
      { group: "Instagram", k: "Engagement rate", note: "Interactions divided by reach. Dr. Laura’s reel drew 15.2% and the flossing reel 11.8%.", cells: [{ v: "7.26%", c: "−2.17 points" }, { v: "9.43%" }], trend: [5.31, 8.72, 2.74, 9.43, 7.26], fmt: "pct" },
      { group: "Instagram", k: "Reach per day", note: "Average accounts reached each day. The week before included Dr. Tamay’s reel, which reached 1,154 on its own.", cells: [{ v: "120", c: "−43%" }, { v: "210" }], trend: [113, 231, 141, 210, 120], fmt: "int" },
      { group: "Instagram", k: "Interactions", note: "Likes, comments, saves and shares on posts and reels. The flossing reel drew 46, with 6 shares. The week before included Dr. Tamay’s reel, which drew 127 on its own.", cells: [{ v: "61", c: "−77" }, { v: "138" }], trend: [42, 141, 27, 138, 61], fmt: "int" },
      { group: "Instagram", k: "Views", note: "Account total, including views of earlier posts. The flossing reel drew 617. The week before included Dr. Tamay’s reel, which drew 1,946 on its own.", cells: [{ v: "2,474", c: "−15%" }, { v: "2,926" }], trend: [2593, 3744, 2596, 2926, 2474], fmt: "int" },
      { group: "Facebook", k: "Views", note: "Account total, Metricool; a single post swings it at this scale.", cells: [{ v: "119", c: "−38%" }, { v: "191" }], trend: [85, 194, 158, 191, 119], fmt: "int" },
      { group: "Facebook", k: "Page visits", note: "Reported for completeness. At this scale the figures move on single posts.", cells: [{ v: "4", c: "−4" }, { v: "8" }], trend: [8, 24, 15, 8, 4], fmt: "int" },
    ] as { group: string; k: string; note?: string; cells: { v: string; c?: string }[]; trend: number[]; fmt: "int" | "pct" | "pct1" }[],
    after: "Website figures are being confirmed after the October 19 tracking fix and appear in Supporting detail.",
  },

  /* -------------------------------------------- THE PERIOD LINE (signature) */
  periodLine: {
    title: "Clicks from Google held at 2 to 6 a day over Thanksgiving week",
    note:
      "Clicks from Google search each day across both weeks. Shown in place of new website visitors while the website’s visit tracking is confirmed.",
    noteClient:
      "Clicks from Google search each day across both weeks.",
    /* Search Console daily clicks, both weeks read November 30. */
    series: [
      { d: "Nov 16", v: 4 }, { d: "Nov 17", v: 8 }, { d: "Nov 18", v: 5 },
      { d: "Nov 19", v: 7 }, { d: "Nov 20", v: 5 }, { d: "Nov 21", v: 2 },
      { d: "Nov 22", v: 2 }, { d: "Nov 23", v: 5 }, { d: "Nov 24", v: 6 },
      { d: "Nov 25", v: 4 }, { d: "Nov 26", v: 3 }, { d: "Nov 27", v: 2 },
      { d: "Nov 28", v: 3 }, { d: "Nov 29", v: 4 },
    ],
    /* Index of the last day of the previous week (Nov 22). */
    splitAt: 6,
    shade: null as { through: number; label: string } | null,
    markers: [] as { i: number; label: string }[],
    /* derived: 33 ÷ 7 = 4.7; 27 ÷ 7 = 3.9 */
    bands: [
      { label: "November 16 – 22", value: "5 a day", detail: "Previous week" },
      { label: "November 23 – 29", value: "4 a day", detail: "This week" },
    ],
    read: {
      title: "Reading this fairly:",
      body: "Both weeks are 7 days. Clicks went from 33 to 27 over Thanksgiving week, while appearances in Google rose to 2,234 from 1,942. Tuesday, November 24, was the strongest day with 6. Google may still add to the last days of the week.",
    },
  },

  /* ----------------------------------------------------------- WHAT WORKED */
  worked: {
    ledeClient: "A National Flossing Day reel with hygienist Katie was the week’s strongest piece, with 617 views and 46 interactions. Dr. Laura Koo Min Chee’s reel on aesthetic dentistry drew the week’s highest engagement rate, 15.2%.",
    /* Internal build only. */
    lede: "The November 27 National Flossing Day reel led: 617 views, 389 accounts reached and 46 interactions (38 likes, 6 shares, 1 comment, 1 save), 11.8%. Viewers watched 38% of the 35-second reel on average. Dr. Laura Koo Min Chee’s November 24 aesthetic dentistry reel drew 15.2% on 79 reach, with 16% of its 64 seconds watched, and the November 25 TMJ Awareness Month post 9.7% on 31. Reach per day fell to 120 from 210, against a week carrying Dr. Tamay’s 1,154-reach reel.",
    lead: {
      kind: "Reel",
      title: "Black Friday shopping can wait. Your smile deserves a little attention, too!",
      date: "November 27",
      url: "https://www.instagram.com/reel/DgQPz-aTjzU/",
      stats: [
        { v: "617", l: "views" },
        { v: "389", l: "accounts reached" },
        { v: "46", l: "interactions" },
        { v: "11.8%", l: "engagement rate" },
      ],
      why:
        "617 views and 389 accounts reached, with 46 interactions: 38 likes, 6 shares, 1 comment and 1 save. For National Flossing Day, hygienist Katie demonstrates proper flossing technique, and the reel invites patients to schedule their next hygiene appointment.",
      repeatable:
        "Dr. Laura Koo Min Chee’s November 24 reel on aesthetic dentistry drew the week’s highest engagement rate, 15.2%, with 3 comments. The November 25 post for TMJ Awareness Month reached 31 accounts at 9.7%.",
    },
    gallery: [
      {
        title: "Black Friday shopping can wait. Your smile deserves a little attention, too!", format: "Reel", date: "Nov 27",
        url: "https://www.instagram.com/reel/DgQPz-aTjzU/",
        views: "617", reach: "389", er: "11.8%", lead: true,
      },
      {
        title: "The best smile transformations are the ones you can’t quite put your finger on", format: "Reel", date: "Nov 24",
        url: "https://www.instagram.com/reel/DgI1zg4Rnfb/",
        views: "129", reach: "79", er: "15.2%", lead: false,
      },
      {
        title: "Jaw pain, frequent headaches, or waking up with a sore jaw?", format: "Post", date: "Nov 25",
        url: "https://www.instagram.com/p/DgLByuBlh6z/",
        views: "80", reach: "31", er: "9.7%", lead: false,
      },
    ],
    galleryNote:
      "The feed pieces from November 23 to 29, ranked by views. Engagement is interactions divided by reach.",
    channel: {
      title: "Booking links rose at every location, and doctor pages clicked through more often",
      body:
        "Booking links drew 116 clicks, up from 75: Plaza District 37, Lenox Hill 25, Murray Hill 25 and Upper East Side 23, each up from the week before. Doctor pages clicked through from Google 7.0% of the time, up from 4.0%, led by Dr. Tamay’s page.",
    },
  },
  /* ---------------------------------------------------------------- SOCIAL */
  /* Hidden this cycle: the social lead's write-up arrives after first review.
     Not in ALL_SECTIONS, so it does not render. When it arrives, check every
     figure against the Metricool export before adding it back. */
  social: {
    title: "Social",
    lede: "",
    items: [] as string[],
    takeaway: "",
  },

  /* -------------------------------------------------------- NEEDS ATTENTION */
  attention: [
    {
      tag: "issue",
      title: "The GA4 fix still does not show in the data",
      body:
        "1 new visitor for the week against 27 clicks from Google, once 2 sessions from a spam referral (serpcraft.online) are removed, and 22 of 50 sessions have no source (44%), against 3 and 30 of 67 the week before. The October 19 fix has not taken.",
      so:
        "Ask Aren and Johana to confirm the GA4 tag fires on every page; GA4’s Realtime report shows a visit within a minute. The client report says the fix is being confirmed.",
    },
    {
      tag: "limitation",
      title: "Short.io moved October 26 again",
      body:
        "October 26 – November 1 reads 60 booking clicks today, against 51 on November 23 and 59 on November 16. November 2, 9 and 16 held at 55, 102 and 75. This week’s 116 is the most of the 5 weeks, with Plaza District nearly doubling to 37.",
      so:
        "Decide whether to keep reading every week the same day, or freeze each week once it is 2 weeks old so published figures stop changing.",
    },
    {
      tag: "note",
      title: "Google appearances rose while clicks fell and position slipped",
      body:
        "2,234 appearances against 1,942, but 27 clicks against 33, a 1.21% click rate and an average position of 48.7 against 38.5. Broad searches such as “dentist in new york” (63 appearances) and “dentist nyc” (48, at position 68.7) added appearances far down the results; desktop appearances rose to 1,657 from 1,511 at position 54.8. It was Thanksgiving week.",
      so:
        "No action. Read it against next week.",
    },
    {
      tag: "note",
      title: "3 NYC Dental Smiles short links sit outside the allowlist",
      body:
        "/o7cvpm (the Weave appointment request page, 1 click), /hYDr9l (the November 2025 postcard QR code, 2 clicks; GA4 shows the 2 visits as directmail / qr) and /nycds-locations (the Locations page, 2 clicks) are left out, as Walter decided on November 30.",
      so:
        "Revisit if they keep drawing clicks; /o7cvpm would count as a booking link.",
    },
    {
      tag: "note",
      title: "Smile Pass is quiet, and the $79 offer email has not gone out",
      body:
        "13 new visitors November 23 – 29 against 8, /nycsmilepass no clicks, and no new membership leads for 3 weeks; leads hold at 10. No ads ran and no email has gone out since November 5: the Thanksgiving email passed unsent, and the Smile Pass Intro Offer ($79) email is still a draft, with the offer ending December 31. 3 Instagram posts promoted the offer, reaching 47 accounts with 3 interactions.",
      so:
        "Send the Smile Pass intro offer email before December 31, and wire lead capture to Meta and GA4 before any new ad runs.",
    },
  ],
  /* --------------------------------------------------------- WHAT WE LEARNED */
  learned: [
    { f: "116", u: "booking link clicks", t: "up from 75, with all 4 locations rising." },
    { f: "37", u: "booking link clicks for Plaza District", t: "the most of any location, up from 19." },
    { f: "7.0%", u: "click rate on doctor pages in Google", t: "up from 4.0%. Dr. Tamay’s page drew 3 clicks from 19 appearances." },
    { f: "2,234", u: "appearances in Google results", t: "up from 1,942, the most of the 5 weeks shown." },
    { f: "15.2%", u: "engagement rate on Dr. Laura Koo Min Chee’s aesthetic dentistry reel", t: "the week’s highest, with 3 comments." },
    { f: "617", u: "views on the National Flossing Day reel", t: "with 46 interactions and 6 shares." },
  ],
  /* ------------------------------------------------------------- NEXT MOVES */
  moves: [
    {
      action: "Confirm the GA4 tag fires on every page",
      why: "The October 19 fix still does not show: 1 new visitor for the week once a spam referral is removed, and 22 of 50 sessions with no source.",
      owner: "Web — Figment with Johana and Aren",
      measure: "GA4 visits in line with Search Console clicks.",
    },
    {
      action: "Settle how the booking trend reads earlier weeks",
      why: "Short.io has now read October 26 – November 1 as 59, 51 and 60 on 3 Mondays.",
      owner: "Account — Figment",
      measure: "A booking trend that stops changing once a week is 2 weeks old.",
    },
    {
      action: "Send the Smile Pass intro offer email with a booking link, after removing bounced addresses",
      why: "No email has gone out since November 5, and the Thanksgiving email passed unsent. The $79 offer ends December 31, and 242 of the 3,768 Veterans Day sends bounced.",
      owner: "Email — Figment",
      measure: "Membership leads and booking link clicks from the email, and bounces under 2% of sends.",
    },
    {
      action: "Plan the next doctor reel",
      why: "Dr. Laura Koo Min Chee’s reel drew 15.2% this week, and Dr. Tamay’s reached 1,154 accounts the week before.",
      owner: "Social — Figment",
      measure: "Reach on the next doctor reel, against 1,154.",
    },
    {
      action: "Wire membership-lead capture back to Meta and Google Analytics",
      why: "No new membership leads for 3 weeks, and the fall leads ad spent $399.88 with no leads recorded in Meta while WordPress holds 10. Any new Smile Pass ad needs lead capture in place first.",
      owner: "Web — Figment",
      measure: "New leads attributed to the ad in Meta.",
    },
    {
      action: "Pull the October and November boost figures for the record",
      why: "The boosted post behind most of /nycds-website’s Facebook clicks in October and early November was never pulled from Ads Manager. No ads ran this week.",
      owner: "Account — Figment",
      measure: "Boost reach, spend and dates in the cycle ledger.",
    },
  ],
  /* ---------------------------------------------------------------- DETAIL */
  detail: {
    subtitles: {
      instagram: "November 23 – 29 · account totals from Metricool",
      search: "November 23 – 29 · Google Search Console",
      website: "November 23 – 29 · Google Analytics",
      links: "November 23 – 29 · Short.io",
    },
    instagram: {
      kv: [
        { k: "Views", v: "2,474" },
        { k: "Reach per day", v: "120" },
        { k: "Accounts engaged", v: "81" },
        { k: "Followers", v: "807" },
        { k: "Interactions", v: "61" },
      ],
      postsChart: {
        title: "The feed pieces from this week",
        note: "Ranked by views. Engagement is interactions divided by reach.",
      },
      posts: [
        { t: "Black Friday shopping can wait. Your smile deserves a little attention, too!", f: "Reel", d: "Nov 27", v: "617", r: "389", i: "46", e: "11.8%" },
        { t: "The best smile transformations are the ones you can’t quite put your finger on", f: "Reel", d: "Nov 24", v: "129", r: "79", i: "12", e: "15.2%" },
        { t: "Jaw pain, frequent headaches, or waking up with a sore jaw?", f: "Post", d: "Nov 25", v: "80", r: "31", i: "3", e: "9.7%" },
      ],
      interactionsChart: {
        title: "The reels drew most of the interactions",
        note: "61 interactions: 58 on the 2 reels and 3 on the post.",
      },
      interactions: [
        { label: "Feed posts", value: 3 },
        { label: "Reels", value: 58 },
      ],
      viewsChart: {
        title: "Views by format",
        note: "From Metricool’s format summaries. Stories are shown as impressions. These are not summed; the account total of 2,474 is measured separately.",
      },
      viewsByFormat: [
        { label: "Feed posts", value: 80 },
        { label: "Reels", value: 746 },
        { label: "Stories", value: 261 },
      ],
      storiesTitle: "Stories",
      stories:
        "Stories drew 261 impressions, with an average reach of 24.",
      note:
        "Account totals are Metricool’s account-level figures, both weeks read November 30; last week now reads 2,926 views and 210 reach per day, against 2,924 and 209 on November 23. Per-piece figures are each read the day after their week closed. Engagement rate is Metricool’s: interactions on posts and reels divided by 7 days of reach per day, 61 against 840 this week and 138 against 1,463 the week before (its November 23 reading). 11 Stories this week, against 5, with 261 impressions against 172. Metricool shows 5 followers acquired and 2 lost. None of the week’s Instagram pieces carried paid reach.",
      clientNote:
        "Account totals come from Metricool’s account-level figures rather than a sum of individual posts. Figures for individual posts keep growing after a week ends, so each week is read the day after it closes. Engagement rate is interactions divided by reach.",
    },
    search: {
      kv: [
        { k: "Clicks", v: "27" },
        { k: "Impressions", v: "2,234" },
        { k: "Click rate", v: "1.21%" },
      ],
      impressionsChart: {
        title: "Impressions per day",
        note: "Daily appearances in Google results across the week.",
      },
      impressionsSeries: [
        { d: "Nov 23", v: 270 }, { d: "Nov 24", v: 402 }, { d: "Nov 25", v: 246 },
        { d: "Nov 26", v: 389 }, { d: "Nov 27", v: 290 }, { d: "Nov 28", v: 277 },
        { d: "Nov 29", v: 360 },
      ],
      pagesChart: {
        title: "The homepage draws most of the appearances, and doctor pages click through more often",
        note: "Clicks, appearances, click rate and average position by page. The doctor pages together drew 10 clicks from 142 appearances.",
      },
      pages: [
        { p: "Homepage", c: "16", i: "1,293", r: "1.24%", pos: "48.9" },
        { p: "Dr. Maria Tamay", c: "3", i: "19", r: "15.79%", pos: "6.8" },
        { p: "Meet Our Dentists", c: "2", i: "413", r: "0.48%", pos: "40.1" },
        { p: "Dr. Michael Chesner", c: "2", i: "47", r: "4.26%", pos: "6.8" },
        { p: "Dr. Sherman Farahani", c: "2", i: "9", r: "22.22%", pos: "10.1" },
        { p: "Dr. Dana Kapparova", c: "1", i: "28", r: "3.57%", pos: "4.4" },
        { p: "Dr. Ben Elchami", c: "1", i: "14", r: "7.14%", pos: "6.7" },
        { p: "Dr. Laura Koo Min Chee", c: "1", i: "6", r: "16.67%", pos: "10.0" },
        { p: "About", c: "0", i: "120", r: "0%", pos: "44.7" },
        { p: "Locations", c: "0", i: "110", r: "0%", pos: "43.0" },
      ],
      devicesChart: {
        title: "Mobile clicks through at a higher rate than desktop",
        note: "Clicks, appearances, click rate and average position by device. Mobile 1.81% against 1.03%.",
      },
      devices: [
        { d: "Desktop", c: "17", i: "1,657", r: "1.03%", pos: "54.8" },
        { d: "Mobile", c: "10", i: "554", r: "1.81%", pos: "30.9" },
        { d: "Tablet", c: "0", i: "23", r: "0%", pos: "42.4" },
      ],
      queriesChart: {
        title: "Searches that name the practice or a doctor bring the clicks",
        note: "From the query export, which holds 8 of the 27 clicks and 1,849 of the appearances. Useful for share; totals come from the daily export.",
      },
      queries: [
        { q: "nyc dental smiles", c: "4", i: "13", r: "30.77%", pos: "2.0" },
        { q: "michael chesner", c: "2", i: "4", r: "50.00%", pos: "1.8" },
        { q: "nyc smiles", c: "1", i: "4", r: "25.00%", pos: "4.3" },
        { q: "new dimension dentistry nyc", c: "1", i: "3", r: "33.33%", pos: "1.0" },
        { q: "dentist in new york", c: "0", i: "63", r: "0%", pos: "29.6" },
        { q: "dentist nyc", c: "0", i: "48", r: "0%", pos: "68.7" },
      ],
      brandSplit: {
        title: "Named and general searches",
        note: "Matched on the practice name, “nyc smiles”, Dr. El Chaar and doctor surnames, the same rule for every week shown. These are shares within the query sample; totals come from the daily export.",
        rows: [
          { k: "Names the practice or a doctor", c: "7", i: "68", r: "10.29%" },
          { k: "General searches", c: "1", i: "1,781", r: "0.06%" },
        ],
      },
      note:
        "Totals come from Search Console’s daily export for November 23 to 29, read November 30. November 16 – 22 was re-read the same day: 33 clicks on 1,942 appearances. Average position is weighted by appearances, 48.7 this week against 38.5. Doctor-page click rate counts every doctor page address in both weeks.",
    },
    website: {
      kv: [
        { k: "Sessions", v: "50" },
        { k: "Desktop", v: "71%" },
        { k: "Mobile", v: "29%" },
      ],
      sourcesChart: {
        title: "Where visitors came from",
        note: "Sessions by source. Direct means someone typed the address or used a saved link. Source not recorded means the site did not record where the visit came from.",
      },
      sources: [
        { label: "Source not recorded", value: 22 },
        { label: "Google — organic", value: 19 },
        { label: "Direct", value: 5 },
        { label: "Postcard QR code", value: 2 },
      ],
      deviceChart: {
        title: "Desktop leads",
        note: "Share of visitors by device.",
      },
      deviceSplit: [
        { label: "Desktop", pct: 71 },
        { label: "Mobile", pct: 29 },
      ] as { label: string; pct: number }[],
      landingChart: {
        title: "Where visitors landed",
        note: "Views by landing page.",
      },
      landing: [
        { label: "Homepage", value: 26 },
        { label: "Meet Our Dentists", value: 24 },
        { label: "Locations", value: 7 },
        { label: "Services", value: 4 },
        { label: "Cosmetic Dentistry", value: 2 },
      ] as { label: string; value: number }[],
      note:
        "We are confirming the site’s visit tracking after the October 19 fix, so these figures are shown without a comparison. The week recorded 1 new visitor. 2 further sessions came from the practice’s short links.",
    },
    links: {
      kv: [
        { k: "Booking · all locations", v: "116" },
        { k: "Homepage and website", v: "56" },
        { k: "Veterans Day nomination", v: "1" },
        { k: "Total", v: "173" },
      ],
      destsChart: {
        title: "Clicks by link",
        note: "The practice’s short links with clicks this week.",
      },
      dests: [
        { label: "Main website", value: 47 },
        { label: "Plaza District — booking", value: 37 },
        { label: "Lenox Hill — booking", value: 25 },
        { label: "Murray Hill — booking", value: 25 },
        { label: "Upper East Side — booking", value: 23 },
        { label: "Homepage", value: 9 },
        { label: "All locations — booking", value: 6 },
        { label: "Veterans Day nomination", value: 1 },
      ],
      note:
        "173 clicks this week against 168, with every week read November 30. Booking links drew 116 against 75, the website and homepage links 56 against 86, and the Veterans Day nomination links 1 against 7. Booking links include the practice’s earlier online booking links. The Smile Pass link is reported in the Smile Pass section.",
    },
    email: null as null | {
      window: string;
      note: string;
      table: { head: string[]; rows: string[][] };
      tableInternal: { head: string[]; rows: string[][] };
      tableChart: { title: string; note: string };
    },
    facebook: {
      subtitle: "November 23 – 29 · account totals from Metricool",
      kv: [
        { k: "Followers", v: "980" },
        { k: "Views", v: "119" },
        { k: "Page visits", v: "4" },
      ],
      note:
        "Views 119 against 191 for the week before, both read November 30. Page visits 4 against 8. Followers 980, unchanged. At this scale the figures move on single pieces of content and are reported for completeness.",
    },
    method: [
      { q: "What the report covers", a: "November 23 to 29, 2026, 7 full days, Monday to Sunday, compared with November 16 to 22. Both weeks are the same length, so every comparison is direct." },
      { q: "Where the Instagram totals come from", a: "Metricool’s account-level figures. Per-piece figures are used only to rank content against content." },
      { q: "How engagement rate is calculated", a: "Interactions on posts and reels divided by reach, meaning the share of people who saw something and engaged with it." },
      { q: "Why each week is read the day after it closes", a: "Figures for individual posts keep growing after a week ends. Reading each week the day after it closes means both weeks have had the same time to collect views." },
      { q: "Which reading the previous week uses", a: "Metricool account totals for November 16 to 22 were read again on November 30, so both weeks are read the same day; per-piece interactions and engagement rate keep their November 23 reading. Search figures for that week were re-read the same day, and short link figures for every week shown were read November 30.", internalOnly: true },
      { q: "Why the search figures may change", a: "Google keeps processing search data for several days, so the most recent days of any week are the least settled." },
      { q: "How the doctor page click rate is calculated", a: "Every doctor page address, counted the same way in both weeks: 10 clicks from 142 appearances this week, 9 from 224 the week before." },
      { q: "How searches by name are counted", a: "Searches that include the practice name, “nyc smiles”, Dr. El Chaar’s name or a doctor’s surname, within Google’s query sample. The same rule is applied to every week shown, so earlier weeks can read slightly differently from past reports." },
      { q: "How short link clicks are counted", a: "Clicks on the practice’s named short links, counted the same way in every week shown. Booking links include the practice’s earlier online booking links. Every week is read on the same day, so earlier weeks can shift slightly as Short.io finishes counting. The Smile Pass link is reported in the Smile Pass section." },
      { q: "Why website figures are not compared this week", a: "The way the site counts visits changed at the end of September. A fix was made on October 19 and is being confirmed; this week recorded 1 new visitor. Until it is confirmed, website figures are shown without a week-to-week comparison, and the daily chart shows clicks from Google instead." },
      { q: "Where the Social section is", a: "The social lead’s write-up arrives after first review. It is checked figure by figure against the Metricool export before it is added.", internalOnly: true },
      { q: "What is not in this report", a: "Story interactions are not in the Instagram export. The Smile Pass section is reported since launch, separate from the weekly figures." },
    ] as { q: string; a: string; internalOnly?: boolean; clientOnly?: boolean }[],
  },
  /* ------------------------------------------------------------ SMILE PASS
     A separate overview, not part of the weekly comparison. July 1 –
     November 29, 2026. Sources: GA4 property "NYC Dental Smiles Membership",
     Meta Ads (August export; fall campaigns, final export October 1 –
     November 10), Short.io,
     Metricool (organic only), Search Console, and the website's own
     membership lead list. */
  smilepass: {
    title: "NYC Smile Pass",
    dateLine: "July 1 – November 29, 2026, since launch",
    lede:
      "Smile Pass since July 1. 10 membership leads to date, none new for 3 weeks. November 23 – 29 drew 13 new visitors, against 8, with no ads running, and /nycsmilepass no clicks. 3 Instagram posts promoted the $79 introductory offer, which ends December 31; the offer email is still a draft. The October 23 Dr. Tamay reel remains the strongest Smile Pass piece, now at 3,384 views.",
    ledeClient:
      "An overview of NYC Smile Pass since July 1. The site has recorded 10 membership leads and 3,434 new visitors since launch, and new posts this week promote the introductory membership rate, which runs through December 31. The Dr. Tamay reel remains the strongest Smile Pass post so far.",
    kv: [
      { k: "Membership leads", v: "10" },
      { k: "New website visitors", v: "3,434" },
      { k: "People reached by the August campaign", v: "62,053" },
      { k: "Profile visits from the engagement ad", v: "336" },
      { k: "Instagram followers", v: "51" },
      { k: "Facebook followers", v: "40" },
    ],
    daily: [
      { d: "Jul 1", v: 3 }, { d: "Jul 2", v: 2 }, { d: "Jul 3", v: 0 }, { d: "Jul 4", v: 2 }, { d: "Jul 5", v: 1 }, { d: "Jul 6", v: 6 },
      { d: "Jul 7", v: 1 }, { d: "Jul 8", v: 0 }, { d: "Jul 9", v: 2 }, { d: "Jul 10", v: 7 }, { d: "Jul 11", v: 0 }, { d: "Jul 12", v: 1 },
      { d: "Jul 13", v: 11 }, { d: "Jul 14", v: 6 }, { d: "Jul 15", v: 3 }, { d: "Jul 16", v: 2 }, { d: "Jul 17", v: 1 }, { d: "Jul 18", v: 1 },
      { d: "Jul 19", v: 1 }, { d: "Jul 20", v: 6 }, { d: "Jul 21", v: 1 }, { d: "Jul 22", v: 4 }, { d: "Jul 23", v: 5 }, { d: "Jul 24", v: 2 },
      { d: "Jul 25", v: 0 }, { d: "Jul 26", v: 1 }, { d: "Jul 27", v: 6 }, { d: "Jul 28", v: 1 }, { d: "Jul 29", v: 5 }, { d: "Jul 30", v: 2 },
      { d: "Jul 31", v: 1 }, { d: "Aug 1", v: 0 }, { d: "Aug 2", v: 0 }, { d: "Aug 3", v: 5 }, { d: "Aug 4", v: 10 }, { d: "Aug 5", v: 3 },
      { d: "Aug 6", v: 0 }, { d: "Aug 7", v: 0 }, { d: "Aug 8", v: 4 }, { d: "Aug 9", v: 1 }, { d: "Aug 10", v: 11 }, { d: "Aug 11", v: 117 },
      { d: "Aug 12", v: 157 }, { d: "Aug 13", v: 204 }, { d: "Aug 14", v: 93 }, { d: "Aug 15", v: 31 }, { d: "Aug 16", v: 102 }, { d: "Aug 17", v: 142 },
      { d: "Aug 18", v: 113 }, { d: "Aug 19", v: 111 }, { d: "Aug 20", v: 78 }, { d: "Aug 21", v: 108 }, { d: "Aug 22", v: 128 }, { d: "Aug 23", v: 102 },
      { d: "Aug 24", v: 80 }, { d: "Aug 25", v: 105 }, { d: "Aug 26", v: 91 }, { d: "Aug 27", v: 69 }, { d: "Aug 28", v: 72 }, { d: "Aug 29", v: 109 },
      { d: "Aug 30", v: 55 }, { d: "Aug 31", v: 2 }, { d: "Sep 1", v: 2 }, { d: "Sep 2", v: 0 }, { d: "Sep 3", v: 0 }, { d: "Sep 4", v: 0 },
      { d: "Sep 5", v: 0 }, { d: "Sep 6", v: 0 }, { d: "Sep 7", v: 2 }, { d: "Sep 8", v: 1 }, { d: "Sep 9", v: 0 }, { d: "Sep 10", v: 0 },
      { d: "Sep 11", v: 1 }, { d: "Sep 12", v: 2 }, { d: "Sep 13", v: 0 }, { d: "Sep 14", v: 6 }, { d: "Sep 15", v: 0 }, { d: "Sep 16", v: 0 },
      { d: "Sep 17", v: 0 }, { d: "Sep 18", v: 1 }, { d: "Sep 19", v: 2 }, { d: "Sep 20", v: 0 }, { d: "Sep 21", v: 5 }, { d: "Sep 22", v: 0 },
      { d: "Sep 23", v: 1 }, { d: "Sep 24", v: 1 }, { d: "Sep 25", v: 0 }, { d: "Sep 26", v: 0 }, { d: "Sep 27", v: 1 }, { d: "Sep 28", v: 6 },
      { d: "Sep 29", v: 0 }, { d: "Sep 30", v: 1 }, { d: "Oct 1", v: 1 }, { d: "Oct 2", v: 0 }, { d: "Oct 3", v: 0 }, { d: "Oct 4", v: 0 },
      { d: "Oct 5", v: 16 }, { d: "Oct 6", v: 3 }, { d: "Oct 7", v: 0 }, { d: "Oct 8", v: 1 }, { d: "Oct 9", v: 28 }, { d: "Oct 10", v: 18 },
      { d: "Oct 11", v: 8 }, { d: "Oct 12", v: 11 }, { d: "Oct 13", v: 15 }, { d: "Oct 14", v: 12 }, { d: "Oct 15", v: 55 }, { d: "Oct 16", v: 9 },
      { d: "Oct 17", v: 27 }, { d: "Oct 18", v: 44 }, { d: "Oct 19", v: 46 }, { d: "Oct 20", v: 19 }, { d: "Oct 21", v: 118 }, { d: "Oct 22", v: 64 },
      { d: "Oct 23", v: 59 }, { d: "Oct 24", v: 75 }, { d: "Oct 25", v: 27 },
      { d: "Oct 26", v: 50 }, { d: "Oct 27", v: 13 }, { d: "Oct 28", v: 8 }, { d: "Oct 29", v: 7 }, { d: "Oct 30", v: 43 }, { d: "Oct 31", v: 77 },
      { d: "Nov 1", v: 68 }, { d: "Nov 2", v: 39 }, { d: "Nov 3", v: 67 }, { d: "Nov 4", v: 38 }, { d: "Nov 5", v: 31 }, { d: "Nov 6", v: 16 },
      { d: "Nov 7", v: 39 }, { d: "Nov 8", v: 13 }, { d: "Nov 9", v: 4 }, { d: "Nov 10", v: 17 }, { d: "Nov 11", v: 2 }, { d: "Nov 12", v: 4 },
      { d: "Nov 13", v: 2 }, { d: "Nov 14", v: 0 }, { d: "Nov 15", v: 0 }, { d: "Nov 16", v: 7 }, { d: "Nov 17", v: 0 }, { d: "Nov 18", v: 0 },
      { d: "Nov 19", v: 0 }, { d: "Nov 20", v: 1 }, { d: "Nov 21", v: 0 }, { d: "Nov 22", v: 0 }, { d: "Nov 23", v: 7 }, { d: "Nov 24", v: 1 },
      { d: "Nov 25", v: 1 }, { d: "Nov 26", v: 0 }, { d: "Nov 27", v: 3 }, { d: "Nov 28", v: 1 }, { d: "Nov 29", v: 0 },
    ],
    dailyChart: {
      title: "Visits peaked with the August campaign and continued through the fall",
      /* indices into `daily`: 41 = Aug 11, 60 = Aug 30 */
      band: { from: 41, to: 60, label: "August campaign" },
      note:
        "New website visitors each day since July 1. 2,067 of the 3,434 arrived between August 11 and 30, during the launch campaign. November 23 – 29 drew 13, against 8 the week before, with no ads running; 7 came on November 23. The same week, /nycsmilepass drew no clicks.",
      noteClient:
        "New website visitors each day since July 1. Most arrived during the August launch campaign and the fall campaign, which ran from October to November 9.",
    },
    ads: {
      title: "The August campaign",
      table: {
        head: ["Ad", "Spend", "People reached", "Landing page views", "Cost per view", "Click rate"],
        rows: [
          ["August Promo · General", "$616.81", "53,392", "1,293", "$0.48", "2.49%"],
          ["August Promo · No Insurance", "$133.04", "9,132", "311", "$0.43", "3.12%"],
          ["Campaign total", "$749.85", "62,053", "1,604", "$0.47", "2.58%"],
        ],
      },
      note:
        "1 campaign, August 2026 First Month Free, with a $750 lifetime budget, ending August 30. It was set to optimize for landing page views and delivered those cheaply. Meta ranks both ads’ conversion rate in the bottom 35% of ads; quality is average. The No Insurance ad had the higher click rate and cheaper views but received 18% of the budget. People reached counts each person once, so the 2 ad rows add up to more than the campaign total.",
      noteClient:
        "The launch campaign ran with a $750 budget and ended on August 30. It was set up to bring people to the site, and it did so at 47 cents a visit. The No Insurance message drew a higher click rate than the general one. People reached counts each person once, so the 2 ads add up to more than the campaign total.",
    },
    adsNow: {
      title: "The fall ads, which ended November 9",
      table: {
        head: ["Ad", "Goal", "Spend of budget", "People reached", "Impressions", "Link click rate", "Result"],
        rows: [
          ["Reel Engagement/Follows Fall 2026", "Instagram profile visits", "$99.93 of $100", "2,666", "4,216", "6.21%", "336 profile visits, $0.30 each"],
          ["Reel Leads Fall 2026", "Membership leads", "$399.88 of $400", "7,884", "12,198", "14.09%", "0 in Meta; 10 on the website"],
          ["Total", "", "$499.81 of $500", "", "16,414", "", ""],
        ],
      },
      tableClient: {
        head: ["Ad", "Goal", "People reached", "Impressions", "Link click rate", "Result"],
        rows: [
          ["Engagement ad", "Visits to the Smile Pass Instagram profile", "2,666", "4,216", "6.21%", "336 profile visits, 30 cents each"],
          ["Leads ad", "Membership leads", "7,884", "12,198", "14.09%", "10 membership leads to date on the website"],
        ],
      },
      note:
        "Meta’s final campaign export for October 1 – November 10; both ads ended November 9, with $499.81 of $500 spent. 80% of the spend, $399.88, went to the leads ad, which optimized for membership leads; Meta records none against it, though the website’s own list holds 10. Its link click rate finished at 14.09%. The engagement ad drew 336 profile visits at 30 cents each. This export carries no quality ranking. People reached is not added across the 2 ads, since the same person can see both.",
      noteClient:
        "2 ads ran this fall, from October 1 to November 9. The engagement ad brought people to the Smile Pass Instagram profile. The leads ad, which carried most of the budget, was set up to find people likely to become members; the website has recorded 10 membership leads to date. People reached is counted per ad, since the same person can see both.",
    },
    sources: {
      title: "Where visitors came from, by source",
      table: {
        head: ["Source", "Visits", "Share"],
        rows: [
          ["Instagram ads", "1,698", "44.9%"],
          ["Audience Network ads", "1,024", "27.1%"],
          ["Facebook ads", "492", "13.0%"],
          ["Direct", "297", "7.9%"],
          ["Google search", "133", "3.5%"],
          ["Instagram and Facebook, unpaid", "73", "1.9%"],
        ],
      },
      note:
        "July 1 – November 29, sessions by source from GA4, 3,780 in all. Paid Instagram brought 1,698, 45% of the total; Audience Network 1,024 and Facebook ads 492, none added since the ads ended November 9. Direct rose to 297 from 287, Google search to 133 from 131 and unpaid social to 73 from 70. Threads ads (34), Bing (8), the unassigned group (11), Yahoo (2) and 8 referral visits, 5 of them from figmentcreative.com, are not shown.",
      noteClient:
        "Sessions by source since July 1. Most visits came through the paid campaigns on Instagram, Audience Network and Facebook. Direct visits and Google search follow. Sources with fewer than 50 visits are not shown.",
    },
    social: {
      title: "Smile Pass on social",
      table: {
        head: ["", "Instagram", "Facebook"],
        rows: [
          ["Followers", "51", "40"],
          ["Average reach per post", "50", "15"],
          ["Reels", "4,317 views · 327 average reach", "1,119 video views"],
          ["Strongest piece", "Oct 23 reel · 3,384 views · 1,895 reach", "—"],
        ],
      },
      note:
        "Unpaid content only, from July 10, from Metricool, read November 30. Account-level reach and views include ad delivery and are not used. Followers 51 and 40, against 50 and 40. Average reach per post 50 and 15. 3 new Instagram posts, November 25 to 27, promoted the $79 introductory offer: 47 accounts reached and 3 interactions in all. No new reels; the 8 reels have drawn 4,317 organic views, from 4,275. The strongest piece remains the October 23 reel, “No dental insurance? Dr. Tamay has some good news for you.”: 3,384 views, 1,895 reach and 169 interactions, up from 3,345, 1,880 and 167 at the November 23 reading.",
      noteClient:
        "Unpaid posts only, from July 10. Instagram has grown to 51 followers and Facebook has 40. New posts promote the introductory membership rate, which runs through December 31. The strongest post remains the October 23 reel with Dr. Tamay, now at 3,384 views and 169 interactions.",
    },
    search: {
      title: "Search",
      kv: [
        { k: "Clicks from Google", v: "45" },
        { k: "Appearances in Google", v: "592" },
        { k: "Most common search", v: "“nyc dental smiles”" },
      ],
      note:
        "July 1 – November 29, from the daily export. The query list shows 169 appearances for “nyc dental smiles” and 33 for “dental membership plan nyc”. The join page drew 2 clicks from 55 appearances. November 23 – 29 drew no clicks from 40 appearances, against 1 from 48.",
      noteClient:
        "Search presence is still early for a new site. Most searches that showed Smile Pass were for the NYC Dental Smiles name, and the site has drawn 45 clicks from Google since July.",
    },
    findings: {
      title: "What we learned",
      items: [
        {
          t: "Membership leads hold at 10",
          b: "10 membership leads to date: the website’s lead list of 12 entries, less 2 repeat submissions. None new for 3 weeks; the most recent arrived November 6. The Meta leads ad spent $399.88 at a 14.09% link click rate but records no leads; GA4 has no lead event either, so neither can yet link a lead to an ad.",
          client: { t: "10 membership leads to date", b: "The website has recorded 10 membership leads since launch. Connecting leads to Meta and Google Analytics is the next step, so every future report can show where they come from." },
        },
        {
          t: "The engagement ad finished at 336 profile visits",
          b: "336 profile visits for $99.93, 30 cents each, by November 9. Smile Pass followers reached 51 on Instagram, from 50, and held at 40 on Facebook.",
          client: { t: "The engagement ad brought 336 profile visits", b: "The engagement ad drew 336 visits to the Smile Pass Instagram profile at 30 cents each, and the account has grown to 51 followers." },
        },
        {
          t: "Visits have been quiet since the ads ended",
          b: "13 new visitors from November 23 to 29 against 8, 7 of them on November 23. Paid sources have added no visits since November 9; Direct reached 297 and Google search 133. The 3 offer posts reached 47 accounts.",
          client: { t: "The ads reached beyond Instagram and Facebook", b: "Audience Network, Meta’s placements across other apps and sites, brought 1,024 visits during the campaigns, 27% of all visits to the site." },
        },
        {
          t: "A Dr. Tamay reel remains the strongest Smile Pass piece",
          b: "The October 23 reel: 3,384 views, 1,895 accounts reached, 169 interactions and 16 shares, up from 3,345, 1,880 and 167 at the November 23 reading. Nothing since has surpassed it.",
          client: { t: "A reel with Dr. Tamay is still the top post", b: "The October 23 reel with Dr. Tamay has now reached 1,895 people with 169 interactions." },
        },
        {
          t: "Visits since launch reached 3,434",
          b: "2,067 of the 3,434 arrived during the August campaign; the fall campaign added through October and early November.",
          client: { t: "Visits keep building", b: "The site has drawn 3,434 new visitors since July. Most arrived during the August launch campaign and the fall campaign." },
        },
      ],
    },
    next: {
      title: "What we’d do next",
      items: [
        { t: "Wire membership-lead capture back to Meta and Google Analytics", b: "The website holds 10 leads the leads ad could not see. Recording each lead lets Meta find more people like them, and lets every report measure leads directly." },
        { t: "Make more doctor-led reels", b: "The Dr. Tamay reel drew the most views and reach of any Smile Pass post. More reels with the doctors will show whether the format repeats." },
        { t: "Compare leads by ad placement", b: "Audience Network brought 1,024 visits during the campaigns. Once leads are recorded, comparing them by placement will show where the budget works hardest." },
        { t: "Keep sharing Smile Pass from NYC Dental Smiles", b: "NYC Dental Smiles has 807 Instagram followers; Smile Pass has 51." },
      ],
    },
    method:
      "New visitor totals come from GA4’s daily series, July 1 – November 29, property NYC Dental Smiles Membership; visits by source cover the same dates. August campaign figures are Meta’s August export. Fall ad figures are Meta’s final campaign export for October 1 – November 10; both ads ended November 9. Short link clicks are Short.io, November 23 – 29. Social figures are organic only, from July 10, from Metricool, because account totals include ad delivery. Search covers July 1 – November 29. Membership leads are the website’s own lead list, with repeat entries removed.",
    methodClient:
      "Figures cover July 1 to November 29, 2026. Website figures are from Google Analytics, ad figures from Meta for October 1 to November 9, social figures from Metricool and search figures from Google Search Console. Membership leads are from the website’s own records. Social figures cover unpaid posts only.",
  },
};

type SectionDef = { id: string; label: string; internalOnly?: boolean; clientOnly?: boolean };

export const ALL_SECTIONS: SectionDef[] = [
  { id: "brief", label: "The brief" },
  { id: "scoreboard", label: "The week in numbers" },
  { id: "period", label: "Daily clicks" },
  { id: "worked", label: "What worked" },
  { id: "attention", label: "Needs attention", internalOnly: true },
  { id: "learned", label: "Learnings" },
  { id: "moves", label: "Next moves", internalOnly: true },
  { id: "detail", label: "Detail" },
  { id: "smilepass", label: "Smile Pass" },
];

export const NAV = ALL_SECTIONS.filter((x) => (IS_INTERNAL ? !x.clientOnly : !x.internalOnly));
const ORDINALS = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
export const numOf = (id: string) => ORDINALS[NAV.findIndex((n) => n.id === id)] ?? "";
export const has = (id: string) => NAV.some((n) => n.id === id);

export const SOURCE_WINDOWS = [
  { k: "Instagram", v: "Nov 23 – 29", p: "Account-level figures from Metricool, against Nov 16 – 22." },
  { k: "Facebook", v: "Nov 23 – 29", p: "Account-level figures from Metricool." },
  { k: "Search", v: "Nov 23 – 29", p: "Against Nov 16 – 22. The last days of this week may still rise." },
  { k: "Website", v: "Nov 23 – 29", p: "Being confirmed after the October 19 fix. Shown without a comparison." },
  { k: "Short links", v: "Nov 23 – 29", p: "All named NYC Dental Smiles links, every week read the same day." },
  { k: "Smile Pass", v: "Jul 1 – Nov 29", p: "An overview since launch, separate from the weekly figures. Fall ads: Meta, Oct 1 – Nov 9." },
];
