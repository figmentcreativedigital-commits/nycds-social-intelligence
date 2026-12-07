/* ==========================================================================
   REPORT DATA  ·  NYC Dental Smiles
   --------------------------------------------------------------------------
   THIS CYCLE — a single week.
     November 30 – December 6 against November 23 – 29: two 7-day windows,
     Monday to Sunday, directly comparable. Built on the 4 API pulls
     (scripts/*-pull.mjs), all read December 7, 8:40 AM. Metricool account
     totals for both weeks read December 7: November 23 – 29 views 2,474 to
     2,480; reach per day, Facebook views and page visits unchanged.
     Per-piece figures keep their day-after reading (interactions 61,
     engagement rate 7.26%).

   MASTHEAD — brief.lead (kicker, headline, deck, 4 figures). Headline is
     one idea; every figure renders in both builds. brief.head is the
     internal note shown under the figures.

   READ-DATE RULE — Metricool per-piece figures are each read the day after
     their week closed.

   WEBSITE (GA4) — the October 19 fix still does not show. The pull reads 64
     sessions and 4 new visitors; 3 sessions and 3 new visitors came from a
     spam referral (serpcraft.online, no engagement), dropped silently: 61
     sessions, 1 new visitor, 27 with no source (44%). All 4 new visitors
     landed on the homepage, so the 3 spam sessions are taken from its
     landing views: 42 less 3 = 39. The 1 other new visitor came from
     m.facebook.com, so the mobile new visitor is that one and the 3 spam
     visitors are desktop: 17 desktop and 19 mobile of 36, 47% and 53% (the
     pull reads 20 and 19 of 39). 8 sessions came from Figment’s Manhattan
     guide preview (nycds-manhattan-guide-4w6siev8q.vercel.app), kept in as
     NYCDS has no own-traffic rule; 1 from the postcard QR code (directmail /
     qr); 1 from m.facebook.com. Client copy says website figures are being
     confirmed; no comparison.

   ADS AND EMAIL — no email November 30 – December 6 (Walter, Dec 7); none
     since November 5. The Smile Pass Intro Offer ($79) email is a draft.
     detail.email is null. No ads ran (Walter, Dec 7); Metricool shows no
     paid reach on any NYCDS Instagram piece.

   SHORT LINKS — Short.io API pull, path view, unfiltered, every week read
     December 7 (Walter, Nov 9). Booking 31 against 116; trend 55, 102, 75,
     116, 31 (earlier weeks read the same as on November 30). Plaza
     District 7, Lenox Hill 7, Upper East Side 7, Murray Hill 5, all
     locations 5, Dentrix Ascend links included. /nycds-website 3 (from 47),
     link page 7 (from 9). Veterans Day nomination 2 (/y9wdZ7). /nycsmilepass
     1. /* catch-all 3. Left out: /thewellnessconnection (7) and /4NwBwU (1),
     ignored since Nov 9; /o7cvpm, /hYDr9l and /nycds-locations (Walter, Nov
     30) drew none.

   SEARCH — Search Console API pull (the Chart.csv figures). November 23 –
     29 re-read December 7: 27 clicks on 2,235 appearances (reported 2,234).
     Searches by name on rule v1-nov3: the site’s doctor pages now list 7
     surnames, Giraldo gone (she has retired), so the rule no longer matches
     her name. This week 6 clicks from 67 appearances; the week before re-read
     on the same list, 7 from 64 (10.9%, reported 10.3%). Earlier weeks keep
     their published figures. Doctor pages: 13 clicks from 251 appearances.

   SOCIAL — hidden until the social lead’s write-up arrives after first review.

   SMILE PASS — July 1 – December 6. GA4 pull: 3,445 new visitors, 11 this
     week against 13; 19 sessions against 17, 22 page views against 17.
     Site Kit weekly report for nycsmilepass.com (Walter, Dec 7): 17 visitors
     against 15 (+13.3%; all users, not only new), Direct 10 against 9,
     Organic Search 6 against 3, Organic Social 0; homepage 16 page views,
     Special Pricing 3, Join 2; Search 5 clicks and 59 impressions against
     40, the same as the Search Console pull. Organic social from the Metricool connector, read
     December 7: Instagram 51 followers, Facebook 40; 8 reels, 4,381 organic
     views, 340 average reach; 3 new feed posts (Dec 2 – 4) promoting the
     $79 offer, 47 reach and 5 interactions in all.
     Membership leads 10, none new (Walter, Dec 7): the lead list of 12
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
    label: "November 30 – December 6, 2026",
    length: "7 days",
    comparedWith: "the 7 days before it (November 23 – 29)",
    paidStatus:
      "Both weeks are 7 days, Monday to Sunday, so every comparison is direct.",
  },

  copy: {
    scoreboard: {
      title: "The week in numbers",
      lede: "Each measure this week and the week before, with its trend over the last 5 weeks. This week is the plum point.",
    },
    worked: {
      title: "A full-mouth reconstruction case led the week",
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
    head: "Google clicks 35 against 27, appearances 2,471 (the most of the 5 weeks), click rate 1.42%; doctor pages 13 clicks from 251 appearances, Dr. Farahani’s page 7. Instagram reach per day 201 against 120, views 2,955, followers 811, but interactions 24 against 61 and engagement rate 1.71%. Booking links 31 against 116, every location down. Facebook views 219, page visits 28. Smile Pass 17 visitors against 15, 11 of them new; no ads ran; leads hold at 10.",
    /* The masthead lead, restructured November 16 (Walter: the 3-sentence
       paragraph at display size read as a wall of text). It runs kicker,
       headline, deck, figures, as the EEC report has since November 2.
       THE HEADLINE IS ONE IDEA, under about 12 words. The deck adds what the
       figures do not show. Every figure here renders in both builds; only
       `head` above is internal (shown under the figures in the internal
       build). Each figure carries last week's value in `was`. */
    lead: {
      kicker: "Google search",
      headline: "More people found the practice on Google and clicked through.",
      deck: "Clicks from Google rose to 35 from 27, and the site appeared 2,471 times, the most of the last 5 weeks. Doctor pages drew 13 of the clicks, led by Dr. Farahani’s page with 7.",
      figures: [
        { v: "35", l: "Clicks from Google", was: "from 27" },
        { v: "2,471", l: "Appearances in Google", was: "from 2,235" },
        { v: "201", l: "Instagram reach per day", was: "from 120" },
        { v: "811", l: "Instagram followers", was: "from 807" },
      ] as { v: string; l: string; was: string }[],
    },
    items: [
      {
        role: "The outcome",
        text: "Google clicks 27 to 35, appearances 2,235 to 2,471 (the most of the 5 weeks), click rate 1.21% to 1.42%, 21 of the clicks on mobile. Doctor pages 13 clicks from 251 appearances, from 10 from 142; Dr. Farahani’s page 7 from 25. Instagram reach per day 120 to 201, views 2,480 to 2,955, followers 807 to 811. Facebook views 119 to 219, page visits 4 to 28.",
        client: {
          role: "The standout",
          text: "Clicks from Google rose to 35, up from 27, and the site appeared in Google results 2,471 times, the most of the last 5 weeks. Doctor pages drew 13 clicks, led by Dr. Farahani’s page with 7.",
        },
      },
      {
        role: "Strongest signal",
        text: "The December 2 full-mouth reconstruction post (Dr. Farahani and Dr. El Chaar): 728 views, 260 reach, 8 interactions, 3.1%. Dr. Kapparova’s December 4 reel 301 views, 194 reach, 12 interactions, 6.2%, 38% of its 21 seconds watched. 6 Stories drew 657 impressions against 261, average reach 103.",
        client: {
          role: "The wider picture",
          text: "On Instagram, a full-mouth reconstruction case by Dr. Farahani and Dr. El Chaar drew 728 views, the most of the week, and reach per day rose to 201 from 120. Followers reached 811, and Facebook views rose to 219 from 119.",
        },
      },
      {
        role: "What softened",
        text: "Booking links 116 to 31: Plaza District 37 to 7, Lenox Hill 25 to 7, Murray Hill 25 to 5, Upper East Side 23 to 7, all locations 6 to 5; the main website link 47 to 3. Instagram interactions 61 to 24, engagement rate 7.26% to 1.71%. Doctor-page click rate 7.0% to 5.2% on more appearances; name searches 10.9% to 9.0%; position 48.7 to 50.7. GA4 still shows the gap: 1 new visitor once a spam referral is removed, 27 of 61 sessions with no source. No email since November 5.",
        client: {
          role: "What we are monitoring",
          text: "We are confirming the website’s visit tracking after the October 19 fix, so website figures are shown without a comparison this week.",
        },
      },
      {
        role: "Next action",
        internalOnly: true,
        text: "Find out what changed for the booking links after November 29. Confirm the GA4 tag with Aren and Johana. Send the Smile Pass intro offer email with a booking link before the offer ends December 31, after removing bounced addresses. Plan the next doctor-led case post.",
        client: {
          role: "What we are doing next",
          text: "We will keep building on doctor-led content, like this week’s full-mouth reconstruction case.",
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
    weeks: ["Nov 2", "Nov 9", "Nov 16", "Nov 23", "Nov 30"],
    cols: [
      { label: "This week", sub: "Nov 30 – Dec 6" },
      { label: "Previous week", sub: "Nov 23 – 29" },
    ],
    rows: [
      { group: "Google search", k: "Clicks", note: "Tuesday, December 1, led with 9. 21 of the 35 clicks came from phones.", cells: [{ v: "35", c: "+8" }, { v: "27" }], trend: [37, 42, 33, 27, 35], fmt: "int" },
      { group: "Google search", k: "Times the site appeared", note: "The most of the 5 weeks shown.", cells: [{ v: "2,471", c: "+11%" }, { v: "2,235" }], trend: [1365, 1535, 1942, 2235, 2471], fmt: "int" },
      { group: "Google search", k: "Click rate", note: "Clicks rose faster than appearances. Mobile searches clicked through at 2.94%.", cells: [{ v: "1.42%", c: "+0.21 points" }, { v: "1.21%" }], trend: [2.71, 2.74, 1.70, 1.21, 1.42], fmt: "pct" },
      { group: "Google search", k: "Doctor page click rate", note: "All doctor pages: 13 clicks from 251 appearances, up from 10 clicks from 142. Dr. Farahani’s page led with 7.", cells: [{ v: "5.2%", c: "−1.8 points" }, { v: "7.0%" }], trend: [2.3, 5.8, 4.0, 7.0, 5.2], fmt: "pct1" },
      { group: "Google search", k: "Searches by name", note: "Click rate on searches for the practice or a doctor: 6 clicks from 67 appearances, against 7 from 64 the week before. “nyc dental smiles lenox hill” drew 3.", cells: [{ v: "9.0%", c: "−1.9 points" }, { v: "10.9%" }], trend: [20.0, 6.1, 12.9, 10.9, 9.0], fmt: "pct1" },
      { group: "Instagram", k: "Reach per day", note: "Average accounts reached each day. The full-mouth reconstruction post reached 260 accounts.", cells: [{ v: "201", c: "+68%" }, { v: "120" }], trend: [231, 141, 210, 120, 201], fmt: "int" },
      { group: "Instagram", k: "Views", note: "Account total, including views of earlier posts. The full-mouth reconstruction post drew 728.", cells: [{ v: "2,955", c: "+19%" }, { v: "2,480" }], trend: [3744, 2596, 2926, 2480, 2955], fmt: "int" },
      { group: "Instagram", k: "Followers", note: "Account total at the end of each week.", cells: [{ v: "811", c: "+4" }, { v: "807" }], trend: [798, 801, 804, 807, 811], fmt: "int" },
      { group: "Instagram", k: "Interactions", note: "Likes, comments, saves and shares on posts and reels. Dr. Kapparova’s reel drew 12. The week before included the National Flossing Day reel, which drew 46 on its own.", cells: [{ v: "24", c: "−37" }, { v: "61" }], trend: [141, 27, 138, 61, 24], fmt: "int" },
      { group: "Instagram", k: "Engagement rate", note: "Interactions divided by reach. Reach rose while interactions fell; the “Bonding or veneers?” post drew 10.3%.", cells: [{ v: "1.71%", c: "−5.55 points" }, { v: "7.26%" }], trend: [8.72, 2.74, 9.43, 7.26, 1.71], fmt: "pct" },
      { group: "Booking links", k: "Booking link clicks", note: "Plaza District 7, Lenox Hill 7, Upper East Side 7, Murray Hill 5, all locations 5. The lowest of the 5 weeks, with every location down; the week before was the most of the 5 weeks.", cells: [{ v: "31", c: "−73%" }, { v: "116" }], trend: [55, 102, 75, 116, 31], fmt: "int" },
      { group: "Facebook", k: "Views", note: "Account total, Metricool; a single post swings it at this scale.", cells: [{ v: "219", c: "+84%" }, { v: "119" }], trend: [194, 158, 191, 119, 219], fmt: "int" },
      { group: "Facebook", k: "Page visits", note: "The most of the 5 weeks. Reported for completeness; at this scale the figures move on single posts.", cells: [{ v: "28", c: "+24" }, { v: "4" }], trend: [24, 15, 8, 4, 28], fmt: "int" },
    ] as { group: string; k: string; note?: string; cells: { v: string; c?: string }[]; trend: number[]; fmt: "int" | "pct" | "pct1" }[],
    after: "Website figures are being confirmed after the October 19 tracking fix and appear in Supporting detail.",
  },

  /* -------------------------------------------- THE PERIOD LINE (signature) */
  periodLine: {
    title: "Clicks from Google rose to 5 a day, with 9 on December 1",
    note:
      "Clicks from Google search each day across both weeks. Shown in place of new website visitors while the website’s visit tracking is confirmed.",
    noteClient:
      "Clicks from Google search each day across both weeks.",
    /* Search Console daily clicks, both weeks read December 7. */
    series: [
      { d: "Nov 23", v: 5 }, { d: "Nov 24", v: 6 }, { d: "Nov 25", v: 4 },
      { d: "Nov 26", v: 3 }, { d: "Nov 27", v: 2 }, { d: "Nov 28", v: 3 },
      { d: "Nov 29", v: 4 }, { d: "Nov 30", v: 7 }, { d: "Dec 1", v: 9 },
      { d: "Dec 2", v: 6 }, { d: "Dec 3", v: 6 }, { d: "Dec 4", v: 3 },
      { d: "Dec 5", v: 2 }, { d: "Dec 6", v: 2 },
    ],
    /* Index of the last day of the previous week (Nov 29). */
    splitAt: 6,
    shade: null as { through: number; label: string } | null,
    markers: [] as { i: number; label: string }[],
    /* derived: 27 ÷ 7 = 3.9; 35 ÷ 7 = 5.0 */
    bands: [
      { label: "November 23 – 29", value: "4 a day", detail: "Previous week" },
      { label: "November 30 – December 6", value: "5 a day", detail: "This week" },
    ],
    read: {
      title: "Reading this fairly:",
      body: "Both weeks are 7 days. Clicks rose to 35 from 27, and appearances in Google rose to 2,471 from 2,235. Tuesday, December 1, was the strongest day with 9. Google may still add to the last days of the week.",
    },
  },

  /* ----------------------------------------------------------- WHAT WORKED */
  worked: {
    ledeClient: "A full-mouth reconstruction case by Dr. Farahani and Dr. El Chaar was the week’s most-viewed piece, with 728 views and 260 accounts reached. Dr. Kapparova’s reel on smiling with confidence drew 301 views and 12 interactions.",
    /* Internal build only. */
    lede: "The December 2 full-mouth reconstruction post led: 728 views, 260 accounts reached and 8 interactions (6 likes, 1 comment, 1 share), 3.1%. Dr. Kapparova’s December 4 reel drew 301 views, 194 reach and 12 interactions, 6.2%, with 38% of its 21 seconds watched on average. The December 4 “Bonding or veneers?” post drew the week’s highest rate, 10.3%, on 39 reach. Reach per day rose to 201 from 120, but interactions fell to 24 from 61.",
    lead: {
      kind: "Post",
      title: "A full-mouth reconstruction takes more than one set of hands.",
      date: "December 2",
      url: "https://www.instagram.com/p/DgdZeRTlkoG/",
      stats: [
        { v: "728", l: "views" },
        { v: "260", l: "accounts reached" },
        { v: "8", l: "interactions" },
        { v: "3.1%", l: "engagement rate" },
      ],
      why:
        "728 views and 260 accounts reached, the most of the week, with 8 interactions: 6 likes, 1 comment and 1 share. Dr. Farahani and Dr. El Chaar planned this patient’s treatment together, with upper crowns and bridges and a lower full-arch prosthesis supported by implants, coordinated with the practice’s in-house lab. The post shows the before and after.",
      repeatable:
        "Dr. Kapparova’s December 4 reel on smiling with confidence drew 301 views and 12 interactions, with 2 shares and a save. The December 4 “Bonding or veneers?” post drew the week’s highest engagement rate, 10.3%, on 39 accounts reached.",
    },
    gallery: [
      {
        title: "A full-mouth reconstruction takes more than one set of hands.", format: "Post", date: "Dec 2",
        url: "https://www.instagram.com/p/DgdZeRTlkoG/",
        views: "728", reach: "260", er: "3.1%", lead: true,
      },
      {
        title: "You deserve to smile without a second thought.", format: "Reel", date: "Dec 4",
        url: "https://www.instagram.com/reel/DgidgTPJP0h/",
        views: "301", reach: "194", er: "6.2%", lead: false,
      },
      {
        title: "Bonding or veneers? The right answer depends on more than just how you want your smile to look.", format: "Post", date: "Dec 4",
        url: "https://www.instagram.com/p/DgibGomlnC6/",
        views: "133", reach: "39", er: "10.3%", lead: false,
      },
    ],
    galleryNote:
      "The feed pieces from November 30 to December 6, ranked by views. Engagement is interactions divided by reach.",
    channel: {
      title: "Clicks from Google rose, and doctor pages drew more of them",
      body:
        "Clicks from Google rose to 35 from 27, and the site appeared 2,471 times, the most of the 5 weeks shown. Doctor pages drew 13 clicks, up from 10, led by Dr. Farahani’s page with 7 from 25 appearances.",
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
      title: "Booking links fell to 31 from 116",
      body:
        "Every location fell: Plaza District 37 to 7, Lenox Hill 25 to 7, Murray Hill 25 to 5, Upper East Side 23 to 7, all locations 6 to 5. The main website link fell to 3 from 47 and the link page to 7 from 9. Earlier weeks read the same as on November 30 (55, 102, 75, 116), so this is not Short.io restating them. 31 is the lowest of the 5 weeks shown.",
      so:
        "The website’s booking buttons still use the short links, and the Google Business Profiles never did (checked December 7: their Website buttons go straight to nycdentalsmiles.com, and the Plaza District and Murray Hill appointment links straight to Dentrix Ascend), so these clicks come from the website and the Instagram link page. Compare referrers and browsers for the 2 weeks in Short.io, and re-read next Monday; Short.io can still add clicks to the week.",
    },
    {
      tag: "issue",
      title: "The GA4 fix still does not show in the data",
      body:
        "1 new visitor for the week against 35 clicks from Google, once 3 sessions from a spam referral (serpcraft.online) are removed, and 27 of 61 sessions have no source (44%), against 1 and 22 of 50 the week before. The October 19 fix has not taken.",
      so:
        "Ask Aren and Johana to confirm the GA4 tag fires on every page; GA4’s Realtime report shows a visit within a minute. The client report says the fix is being confirmed.",
    },
    {
      tag: "note",
      title: "Instagram reach rose while interactions fell",
      body:
        "Reach per day 201 against 120 and views 2,955 against 2,480, but 24 interactions against 61 and an engagement rate of 1.71%, the lowest of the 5 weeks. 3 pieces, against 3; the December 2 post drew 728 views and 8 interactions. Per-piece interactions keep growing after the week closes: last week’s 61 now reads 69.",
      so:
        "No action. Read it against next week.",
    },
    {
      tag: "note",
      title: "8 sessions came from Figment’s Manhattan guide preview",
      body:
        "nycds-manhattan-guide-4w6siev8q.vercel.app sent 8 of the 61 sessions, kept in because NYC Dental Smiles has no own-traffic rule. The EEC report removes Figment’s own visits.",
      so:
        "Decide whether NYC Dental Smiles should remove Figment’s own visits too.",
    },
    {
      tag: "issue",
      title: "The $79 offer email has not gone out, and the offer ends December 31",
      body:
        "Smile Pass drew 17 visitors November 30 – December 6 against 15 (Site Kit), 11 of them new against 13, and Google sent 5 clicks against none. /nycsmilepass drew 1 click. No new membership leads for 4 weeks; leads hold at 10. No ads ran, and no email has gone out since November 5; the Smile Pass Intro Offer ($79) email is still a draft. 3 more Instagram posts promoted the offer, reaching 47 accounts with 5 interactions.",
      so:
        "Send the Smile Pass intro offer email before December 31, and wire lead capture to Meta and GA4 before any new ad runs.",
    },
  ],
  /* --------------------------------------------------------- WHAT WE LEARNED */
  learned: [
    { f: "35", u: "clicks from Google", t: "up from 27, with the site appearing 2,471 times, the most of the 5 weeks shown." },
    { f: "13", u: "clicks to doctor pages from Google", t: "up from 10. Dr. Farahani’s page drew 7 from 25 appearances." },
    { f: "2.94%", u: "click rate on mobile searches", t: "21 of the 35 clicks came from phones." },
    { f: "201", u: "accounts reached on Instagram each day", t: "up from 120." },
    { f: "728", u: "views on the full-mouth reconstruction post", t: "the week’s most-viewed piece, with 260 accounts reached." },
    { f: "657", u: "Story impressions", t: "from 6 Stories, up from 261." },
  ],
  /* ------------------------------------------------------------- NEXT MOVES */
  moves: [
    {
      action: "Find out what changed for the booking links",
      why: "Booking links fell to 31 from 116, with every location down and the main website link at 3 against 47.",
      owner: "Account — Figment",
      measure: "Booking link clicks back within the range of the 4 weeks before (55 to 116).",
    },
    {
      action: "Confirm the GA4 tag fires on every page",
      why: "The October 19 fix still does not show: 1 new visitor for the week once a spam referral is removed, and 27 of 61 sessions with no source.",
      owner: "Web — Figment with Johana and Aren",
      measure: "GA4 visits in line with Search Console clicks.",
    },
    {
      action: "Send the Smile Pass intro offer email with a booking link, after removing bounced addresses",
      why: "No email has gone out since November 5. The $79 offer ends December 31, and 242 of the 3,768 Veterans Day sends bounced.",
      owner: "Email — Figment",
      measure: "Membership leads and booking link clicks from the email, and bounces under 2% of sends.",
    },
    {
      action: "Plan the next doctor-led case post",
      why: "The full-mouth reconstruction case by Dr. Farahani and Dr. El Chaar drew 728 views, the most of the week, and Dr. Farahani’s page drew 7 clicks from Google.",
      owner: "Social — Figment",
      measure: "Views and reach on the next case post, against 728 and 260.",
    },
    {
      action: "Wire membership-lead capture back to Meta and Google Analytics",
      why: "No new membership leads for 4 weeks, and the fall leads ad spent $399.88 with no leads recorded in Meta while WordPress holds 10. Any new Smile Pass ad needs lead capture in place first.",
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
      instagram: "November 30 – December 6 · account totals from Metricool",
      search: "November 30 – December 6 · Google Search Console",
      website: "November 30 – December 6 · Google Analytics",
      links: "November 30 – December 6 · Short.io",
    },
    instagram: {
      kv: [
        { k: "Views", v: "2,955" },
        { k: "Reach per day", v: "201" },
        { k: "Accounts engaged", v: "45" },
        { k: "Followers", v: "811" },
        { k: "Interactions", v: "24" },
      ],
      postsChart: {
        title: "The feed pieces from this week",
        note: "Ranked by views. Engagement is interactions divided by reach.",
      },
      posts: [
        { t: "A full-mouth reconstruction takes more than one set of hands.", f: "Post", d: "Dec 2", v: "728", r: "260", i: "8", e: "3.1%" },
        { t: "You deserve to smile without a second thought.", f: "Reel", d: "Dec 4", v: "301", r: "194", i: "12", e: "6.2%" },
        { t: "Bonding or veneers? The right answer depends on more than just how you want your smile to look.", f: "Post", d: "Dec 4", v: "133", r: "39", i: "4", e: "10.3%" },
      ],
      interactionsChart: {
        title: "The reel drew half of the interactions",
        note: "24 interactions: 12 on the reel and 12 on the 2 posts.",
      },
      interactions: [
        { label: "Feed posts", value: 12 },
        { label: "Reels", value: 12 },
      ],
      viewsChart: {
        title: "Views by format",
        note: "From Metricool’s format summaries. Stories are shown as impressions. These are not summed; the account total of 2,955 is measured separately.",
      },
      viewsByFormat: [
        { label: "Feed posts", value: 861 },
        { label: "Reels", value: 301 },
        { label: "Stories", value: 657 },
      ],
      storiesTitle: "Stories",
      stories:
        "Stories drew 657 impressions, with an average reach of 103.",
      note:
        "Account totals are Metricool’s account-level figures, both weeks read December 7; last week now reads 2,480 views, against 2,474 on November 30. Per-piece figures are each read the day after their week closed. Engagement rate is Metricool’s: interactions on posts and reels divided by 7 days of reach per day, 24 against 1,407 this week and 61 against 840 the week before (its November 30 reading). 6 Stories this week, against 11, with 657 impressions against 261. Metricool shows 5 followers acquired and none lost, while the Sunday totals differ by 4. None of the week’s Instagram pieces carried paid reach.",
      clientNote:
        "Account totals come from Metricool’s account-level figures rather than a sum of individual posts. Figures for individual posts keep growing after a week ends, so each week is read the day after it closes. Engagement rate is interactions divided by reach.",
    },
    search: {
      kv: [
        { k: "Clicks", v: "35" },
        { k: "Impressions", v: "2,471" },
        { k: "Click rate", v: "1.42%" },
      ],
      impressionsChart: {
        title: "Impressions per day",
        note: "Daily appearances in Google results across the week.",
      },
      impressionsSeries: [
        { d: "Nov 30", v: 392 }, { d: "Dec 1", v: 428 }, { d: "Dec 2", v: 371 },
        { d: "Dec 3", v: 411 }, { d: "Dec 4", v: 293 }, { d: "Dec 5", v: 237 },
        { d: "Dec 6", v: 339 },
      ],
      pagesChart: {
        title: "The homepage draws the most appearances, and doctor pages click through more often",
        note: "Clicks, appearances, click rate and average position by page. The doctor pages together drew 13 clicks from 251 appearances.",
      },
      pages: [
        { p: "Homepage", c: "19", i: "1,165", r: "1.63%", pos: "47.4" },
        { p: "Dr. Sherman Farahani", c: "7", i: "25", r: "28.00%", pos: "5.8" },
        { p: "Meet Our Dentists", c: "2", i: "400", r: "0.50%", pos: "49.0" },
        { p: "Locations", c: "2", i: "153", r: "1.31%", pos: "33.9" },
        { p: "Dr. Michael Chesner", c: "2", i: "66", r: "3.03%", pos: "8.4" },
        { p: "Dr. Maria Tamay", c: "2", i: "37", r: "5.41%", pos: "4.4" },
        { p: "Dr. Ben Elchami", c: "2", i: "28", r: "7.14%", pos: "6.4" },
        { p: "Cosmetic Dentistry", c: "0", i: "178", r: "0%", pos: "61.7" },
        { p: "Orthodontics", c: "0", i: "160", r: "0%", pos: "72.7" },
        { p: "About", c: "0", i: "133", r: "0%", pos: "25.3" },
      ],
      devicesChart: {
        title: "Mobile clicks through at a higher rate than desktop",
        note: "Clicks, appearances, click rate and average position by device. Mobile 2.94% against 0.81%.",
      },
      devices: [
        { d: "Desktop", c: "14", i: "1,736", r: "0.81%", pos: "60.2" },
        { d: "Mobile", c: "21", i: "714", r: "2.94%", pos: "27.4" },
        { d: "Tablet", c: "0", i: "21", r: "0%", pos: "61.0" },
      ],
      queriesChart: {
        title: "Searches that name the practice or a doctor bring the clicks",
        note: "From the query export, which holds 7 of the 35 clicks and 1,931 of the appearances. Useful for share; totals come from the daily export.",
      },
      queries: [
        { q: "nyc dental smiles lenox hill", c: "3", i: "9", r: "33.33%", pos: "1.0" },
        { q: "nyc dental smiles", c: "2", i: "5", r: "40.00%", pos: "1.2" },
        { q: "michael chesner", c: "1", i: "9", r: "11.11%", pos: "2.6" },
        { q: "laser dentistry near me", c: "1", i: "1", r: "100.00%", pos: "38.0" },
        { q: "dentist nyc", c: "0", i: "57", r: "0%", pos: "70.0" },
        { q: "dentist in new york", c: "0", i: "35", r: "0%", pos: "52.0" },
      ],
      brandSplit: {
        title: "Named and general searches",
        note: "Matched on the practice name, “nyc smiles”, Dr. El Chaar and the surnames of the doctors listed on the site. These are shares within the query sample; totals come from the daily export.",
        rows: [
          { k: "Names the practice or a doctor", c: "6", i: "67", r: "8.96%" },
          { k: "General searches", c: "1", i: "1,864", r: "0.05%" },
        ],
      },
      note:
        "Totals come from Search Console’s daily export for November 30 to December 6, read December 7. November 23 – 29 was re-read the same day: 27 clicks on 2,235 appearances. Average position is weighted by appearances, 50.7 this week against 48.7. Doctor-page click rate counts every doctor page address in both weeks.",
    },
    website: {
      kv: [
        { k: "Sessions", v: "61" },
        { k: "Desktop", v: "47%" },
        { k: "Mobile", v: "53%" },
      ],
      sourcesChart: {
        title: "Where visitors came from",
        note: "Sessions by source. Direct means someone typed the address or used a saved link. Source not recorded means the site did not record where the visit came from.",
      },
      sources: [
        { label: "Source not recorded", value: 27 },
        { label: "Google — organic", value: 13 },
        { label: "Direct", value: 5 },
        { label: "DuckDuckGo — organic", value: 4 },
        { label: "Bing — organic", value: 1 },
        { label: "Yahoo — organic", value: 1 },
        { label: "Postcard QR code", value: 1 },
        { label: "Facebook", value: 1 },
        { label: "Other websites", value: 8 },
      ],
      deviceChart: {
        title: "Mobile leads",
        note: "Share of visitors by device.",
      },
      deviceSplit: [
        { label: "Desktop", pct: 47 },
        { label: "Mobile", pct: 53 },
      ] as { label: string; pct: number }[],
      landingChart: {
        title: "Where visitors landed",
        note: "Views by landing page.",
      },
      landing: [
        { label: "Homepage", value: 39 },
        { label: "Meet Our Dentists", value: 19 },
        { label: "About", value: 16 },
        { label: "Locations", value: 12 },
        { label: "Implant Dentistry", value: 7 },
      ] as { label: string; value: number }[],
      note:
        "We are confirming the site’s visit tracking after the October 19 fix, so these figures are shown without a comparison. The week recorded 1 new visitor.",
    },
    links: {
      kv: [
        { k: "Booking · all locations", v: "31" },
        { k: "Homepage and website", v: "10" },
        { k: "Veterans Day nomination", v: "2" },
        { k: "Total", v: "43" },
      ],
      destsChart: {
        title: "Clicks by link",
        note: "The practice’s short links with clicks this week.",
      },
      dests: [
        { label: "Homepage", value: 7 },
        { label: "Lenox Hill — booking", value: 7 },
        { label: "Plaza District — booking", value: 7 },
        { label: "Upper East Side — booking", value: 7 },
        { label: "All locations — booking", value: 5 },
        { label: "Murray Hill — booking", value: 5 },
        { label: "Main website", value: 3 },
        { label: "Veterans Day nomination", value: 2 },
      ],
      note:
        "43 clicks this week against 173, with every week read December 7. Booking links drew 31 against 116, the website and homepage links 10 against 56, and the Veterans Day nomination links 2 against 1. Booking links include the practice’s earlier online booking links. The Smile Pass link is reported in the Smile Pass section.",
    },
    email: null as null | {
      window: string;
      note: string;
      table: { head: string[]; rows: string[][] };
      tableInternal: { head: string[]; rows: string[][] };
      tableChart: { title: string; note: string };
    },
    facebook: {
      subtitle: "November 30 – December 6 · account totals from Metricool",
      kv: [
        { k: "Followers", v: "983" },
        { k: "Views", v: "219" },
        { k: "Page visits", v: "28" },
      ],
      note:
        "Views 219 against 119 for the week before, both read December 7. Page visits 28 against 4, the most of the 5 weeks. Followers 983, from 980. At this scale the figures move on single pieces of content and are reported for completeness.",
    },
    method: [
      { q: "What the report covers", a: "November 30 to December 6, 2026, 7 full days, Monday to Sunday, compared with November 23 to 29. Both weeks are the same length, so every comparison is direct." },
      { q: "Where the Instagram totals come from", a: "Metricool’s account-level figures. Per-piece figures are used only to rank content against content." },
      { q: "How engagement rate is calculated", a: "Interactions on posts and reels divided by reach, meaning the share of people who saw something and engaged with it." },
      { q: "Why each week is read the day after it closes", a: "Figures for individual posts keep growing after a week ends. Reading each week the day after it closes means both weeks have had the same time to collect views." },
      { q: "Which reading the previous week uses", a: "Metricool account totals for November 23 to 29 were read again on December 7, so both weeks are read the same day; per-piece interactions and engagement rate keep their November 30 reading. Search figures for that week were re-read the same day, and short link figures for every week shown were read December 7.", internalOnly: true },
      { q: "Why the search figures may change", a: "Google keeps processing search data for several days, so the most recent days of any week are the least settled." },
      { q: "How the doctor page click rate is calculated", a: "Every doctor page address, counted the same way in both weeks: 13 clicks from 251 appearances this week, 10 from 142 the week before." },
      { q: "How searches by name are counted", a: "Searches that include the practice name, “nyc smiles”, Dr. El Chaar’s name or the surname of a doctor listed on the site, within Google’s query sample. The previous week is read again on the current list; earlier weeks keep the figures already reported." },
      { q: "How short link clicks are counted", a: "Clicks on the practice’s named short links, counted the same way in every week shown. Booking links include the practice’s earlier online booking links. Every week is read on the same day, so earlier weeks can shift slightly as Short.io finishes counting. The Smile Pass link is reported in the Smile Pass section." },
      { q: "Why website figures are not compared this week", a: "The way the site counts visits changed at the end of September. A fix was made on October 19 and is being confirmed; this week recorded 1 new visitor. Until it is confirmed, website figures are shown without a week-to-week comparison, and the daily chart shows clicks from Google instead." },
      { q: "Where the Social section is", a: "The social lead’s write-up arrives after first review. It is checked figure by figure against the Metricool export before it is added.", internalOnly: true },
      { q: "What is not in this report", a: "Story interactions are not in the Instagram export. The Smile Pass section is reported since launch, separate from the weekly figures." },
    ] as { q: string; a: string; internalOnly?: boolean; clientOnly?: boolean }[],
  },
  /* ------------------------------------------------------------ SMILE PASS
     A separate overview, not part of the weekly comparison. July 1 –
     December 6, 2026. Sources: GA4 property "NYC Dental Smiles Membership",
     Meta Ads (August export; fall campaigns, final export October 1 –
     November 10), Short.io,
     Metricool (organic only), Search Console, and the website's own
     membership lead list. */
  smilepass: {
    title: "NYC Smile Pass",
    dateLine: "July 1 – December 6, 2026, since launch",
    lede:
      "Smile Pass since July 1. 10 membership leads to date, none new for 4 weeks. November 30 – December 6 drew 17 visitors in all, against 15 (Site Kit), 11 of them new, against 13, with no ads running. Google search sent 5 clicks, against none; organic search brought 6 visitors and Direct 10. /nycsmilepass drew 1 click. 3 more Instagram posts promoted the $79 introductory offer, which ends December 31; the offer email is still a draft. The October 23 Dr. Tamay reel remains the strongest Smile Pass piece, now at 3,447 views.",
    ledeClient:
      "An overview of NYC Smile Pass since July 1. The site has recorded 10 membership leads and 3,445 new visitors since launch. This week it drew 17 visitors, up from 15, and 5 clicks from Google search. New posts promote the introductory membership rate, which runs through December 31. The Dr. Tamay reel remains the strongest Smile Pass post so far.",
    kv: [
      { k: "Membership leads", v: "10" },
      { k: "New website visitors", v: "3,445" },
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
      { d: "Nov 30", v: 4 }, { d: "Dec 1", v: 2 }, { d: "Dec 2", v: 0 }, { d: "Dec 3", v: 0 }, { d: "Dec 4", v: 4 }, { d: "Dec 5", v: 0 },
      { d: "Dec 6", v: 1 },
    ],
    dailyChart: {
      title: "Visits peaked with the August campaign and continued through the fall",
      /* indices into `daily`: 41 = Aug 11, 60 = Aug 30 */
      band: { from: 41, to: 60, label: "August campaign" },
      note:
        "New website visitors each day since July 1. 2,067 of the 3,445 arrived between August 11 and 30, during the launch campaign. November 30 – December 6 drew 11, against 13 the week before, with no ads running; counting returning visitors, Site Kit shows 17 against 15. The same week, /nycsmilepass drew 1 click.",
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
          ["Instagram ads", "1,698", "44.7%"],
          ["Audience Network ads", "1,024", "27.0%"],
          ["Facebook ads", "492", "13.0%"],
          ["Direct", "308", "8.1%"],
          ["Google search", "140", "3.7%"],
          ["Instagram and Facebook, unpaid", "73", "1.9%"],
        ],
      },
      note:
        "July 1 – December 6, sessions by source from GA4, 3,799 in all. Paid Instagram brought 1,698, 45% of the total; Audience Network 1,024 and Facebook ads 492, none added since the ads ended November 9. Direct rose to 308 from 297, Google search to 140 from 133, and unpaid social held at 73. Threads ads (34), Bing (8), the unassigned group (12), Yahoo (2) and 8 referral visits, 5 of them from figmentcreative.com, are not shown.",
      noteClient:
        "Sessions by source since July 1. Most visits came through the paid campaigns on Instagram, Audience Network and Facebook. Direct visits and Google search follow. Sources with fewer than 50 visits are not shown.",
    },
    social: {
      title: "Smile Pass on social",
      table: {
        head: ["", "Instagram", "Facebook"],
        rows: [
          ["Followers", "51", "40"],
          ["Average reach per post", "48", "14"],
          ["Reels", "4,381 views · 340 average reach", "1,125 video views"],
          ["Strongest piece", "Oct 23 reel · 3,447 views · 1,995 reach", "—"],
        ],
      },
      note:
        "Unpaid content only, from July 10, from Metricool, read December 7. Account-level reach and views include ad delivery and are not used. Followers 51 and 40, unchanged. Average reach per post 48 and 14, from 50 and 15. 3 new Instagram posts, December 2 to 4, promoted the $79 introductory offer: 47 accounts reached and 5 interactions in all; the 3 offer posts from November 25 to 27 now read 57 and 5. No new reels; the 8 reels have drawn 4,381 organic views, from 4,317. The strongest piece remains the October 23 reel, “No dental insurance? Dr. Tamay has some good news for you.”: 3,447 views, 1,995 reach and 170 interactions, up from 3,384, 1,895 and 169 at the November 30 reading.",
      noteClient:
        "Unpaid posts only, from July 10. Instagram has 51 followers and Facebook 40. New posts promote the introductory membership rate, which runs through December 31. The strongest post remains the October 23 reel with Dr. Tamay, now at 3,447 views and 170 interactions.",
    },
    search: {
      title: "Search",
      kv: [
        { k: "Clicks from Google", v: "50" },
        { k: "Appearances in Google", v: "651" },
        { k: "Most common search", v: "“nyc dental smiles”" },
      ],
      note:
        "July 1 – December 6, from the daily export. The query list shows 172 appearances for “nyc dental smiles” and 37 for “dental membership plan nyc”. The join page drew 3 clicks from 60 appearances. November 30 – December 6 drew 5 clicks from 59 appearances, against none from 40: 4 to the homepage and 1 to the join page, as Site Kit also shows.",
      noteClient:
        "Search presence is still early for a new site. The search that most often showed Smile Pass was the NYC Dental Smiles name, and the site has drawn 50 clicks from Google since July, 5 of them this week.",
    },
    findings: {
      title: "What we learned",
      items: [
        {
          t: "Membership leads hold at 10",
          b: "10 membership leads to date: the website’s lead list of 12 entries, less 2 repeat submissions. None new for 4 weeks; the most recent arrived November 6. The Meta leads ad spent $399.88 at a 14.09% link click rate but records no leads; GA4 has no lead event either, so neither can yet link a lead to an ad.",
          client: { t: "10 membership leads to date", b: "The website has recorded 10 membership leads since launch. Connecting leads to Meta and Google Analytics is the next step, so every future report can show where they come from." },
        },
        {
          t: "The engagement ad finished at 336 profile visits",
          b: "336 profile visits for $99.93, 30 cents each, by November 9. Smile Pass followers hold at 51 on Instagram and 40 on Facebook.",
          client: { t: "The engagement ad brought 336 profile visits", b: "The engagement ad drew 336 visits to the Smile Pass Instagram profile at 30 cents each, and the account has grown to 51 followers." },
        },
        {
          t: "Visitors rose to 17 with no ads running",
          b: "Site Kit counts 17 visitors from November 30 to December 6 against 15: Direct 10 against 9, organic search 6 against 3, unpaid social none. 11 were new, against 13. The GA4 pull reads 19 sessions against 17 and 22 page views against 17; the homepage drew 16 views and the Special Pricing page 3. Paid sources have added no visits since November 9. The 3 new offer posts reached 47 accounts.",
          client: { t: "The ads reached beyond Instagram and Facebook", b: "Audience Network, Meta’s placements across other apps and sites, brought 1,024 visits during the campaigns, 27% of all visits to the site." },
        },
        {
          t: "A Dr. Tamay reel remains the strongest Smile Pass piece",
          b: "The October 23 reel: 3,447 views, 1,995 accounts reached, 170 interactions and 17 shares, up from 3,384, 1,895 and 169 at the November 30 reading. Nothing since has surpassed it.",
          client: { t: "A reel with Dr. Tamay is still the top post", b: "The October 23 reel with Dr. Tamay has now reached 1,995 people with 170 interactions." },
        },
        {
          t: "Visits since launch reached 3,445",
          b: "2,067 of the 3,445 arrived during the August campaign; the fall campaign added through October and early November.",
          client: { t: "Visits keep building", b: "The site has drawn 3,445 new visitors since July. Most arrived during the August launch campaign and the fall campaign." },
        },
      ],
    },
    next: {
      title: "What we’d do next",
      items: [
        { t: "Wire membership-lead capture back to Meta and Google Analytics", b: "The website holds 10 leads the leads ad could not see. Recording each lead lets Meta find more people like them, and lets every report measure leads directly." },
        { t: "Make more doctor-led reels", b: "The Dr. Tamay reel drew the most views and reach of any Smile Pass post. More reels with the doctors will show whether the format repeats." },
        { t: "Compare leads by ad placement", b: "Audience Network brought 1,024 visits during the campaigns. Once leads are recorded, comparing them by placement will show where the budget works hardest." },
        { t: "Keep sharing Smile Pass from NYC Dental Smiles", b: "NYC Dental Smiles has 811 Instagram followers; Smile Pass has 51." },
      ],
    },
    method:
      "New visitor totals come from GA4’s daily series, July 1 – December 6, property NYC Dental Smiles Membership; visits by source cover the same dates. August campaign figures are Meta’s August export. Fall ad figures are Meta’s final campaign export for October 1 – November 10; both ads ended November 9. Short link clicks are Short.io, November 30 – December 6. Social figures are organic only, from July 10, from Metricool, because account totals include ad delivery. Search covers July 1 – December 6. Membership leads are the website’s own lead list, with repeat entries removed. Weekly visitors in all and by channel come from Site Kit’s weekly report for nycsmilepass.com, which reads the site’s Google Analytics.",
    methodClient:
      "Figures cover July 1 to December 6, 2026. Website figures are from Google Analytics, ad figures from Meta for October 1 to November 9, social figures from Metricool and search figures from Google Search Console. Membership leads are from the website’s own records. Social figures cover unpaid posts only.",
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
  { k: "Instagram", v: "Nov 30 – Dec 6", p: "Account-level figures from Metricool, against Nov 23 – 29." },
  { k: "Facebook", v: "Nov 30 – Dec 6", p: "Account-level figures from Metricool." },
  { k: "Search", v: "Nov 30 – Dec 6", p: "Against Nov 23 – 29. The last days of this week may still rise." },
  { k: "Website", v: "Nov 30 – Dec 6", p: "Being confirmed after the October 19 fix. Shown without a comparison." },
  { k: "Short links", v: "Nov 30 – Dec 6", p: "All named NYC Dental Smiles links, every week read the same day." },
  { k: "Smile Pass", v: "Jul 1 – Dec 6", p: "An overview since launch, separate from the weekly figures. Fall ads: Meta, Oct 1 – Nov 9." },
];
