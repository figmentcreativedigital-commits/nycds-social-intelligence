/* ==========================================================================
   REPORT DATA  ·  NYC Dental Smiles
   --------------------------------------------------------------------------
   THIS CYCLE — a single week.
     November 16 – 22 against November 9 – 15: two 7-day windows, Monday to
     Sunday, directly comparable. Built on the 4 API pulls
     (scripts/*-pull.mjs), all read November 23, 8:47 AM. Metricool account
     totals for both weeks read November 23: November 9 – 15 reads 2,596 views
     and 141 reach per day, unchanged; Facebook views 83 to 158 and page
     visits 12 to 15. Per-piece figures keep their day-after reading
     (interactions 27, engagement rate 2.74%).

   MASTHEAD — brief.lead (kicker, headline, deck, 4 figures), added
     November 16. Headline is one idea; every figure renders in both builds.
     brief.head is the internal note shown under the figures.

   READ-DATE RULE — Metricool per-piece figures are each read the day after
     their week closed.

   WEBSITE (GA4) — the October 19 fix still does not show: 67 sessions, 3
     new visitors, 30 with no source (45%). No spam referral. 2 sessions came
     from Figment’s Manhattan guide preview (nycds-manhattan-guide-…
     .vercel.app); kept in, as NYCDS has no own-traffic rule. Client copy says
     website figures are being confirmed; no comparison; period line stays
     on Search Console clicks.

   ADS — none ran November 16 – 22 (Walter, Nov 23). The October – November
     boost on the NYC Dental Smiles page was never pulled; internal only.

   SHORT LINKS — Short.io API pull, path view, unfiltered (equal to the
     dashboard’s Human clicks), every week read November 23 (Walter, Nov 9).
     Booking 75 against 102. The re-read moved 4 published weeks: November 9
     96 to 102, November 2 54 to 55, October 26 59 to 51, October 19 50 to
     45; trend 45, 51, 55, 102, 75. Upper East Side 21, Plaza District 19,
     Lenox Hill 16, Murray Hill 16, all locations 3, Dentrix Ascend links
     included. Veterans Day nomination 7 (/vdaynom26 6, /y9wdZ7 1).
     /nycsmilepass 0 (13 the week before). /* catch-all 2; November 9 – 15
     still reads 573, excluded.

   SEARCH — Search Console API pull (the Chart.csv figures). November 9 – 15
     re-read November 23: 42 clicks on 1,535 appearances (reported 1,534),
     position 38.5 (reported 38.6). Searches by name on rule v1-nov3: 9 clicks
     from 70 appearances. Doctor pages: 9 clicks from 224 appearances. Dr.
     Doris Giraldo has retired (Walter, Nov 23); her surname is still in the
     name rule. The “Privacy Policy 2” page (1 click) is left out of the
     pages table.

   EMAIL — no campaign since November 5 (Walter, Nov 23). The Thanksgiving
     and Smile Pass Intro Offer emails are drafts. detail.email is null.

   SOCIAL — hidden until the social lead’s write-up arrives after first review.

   SMILE PASS — July 1 – November 22. GA4 pull: 3,421 new visitors, 8 this
     week against 29. Organic social from the Metricool connector, read
     November 23: Instagram 50 followers, Facebook 40, unchanged; 8 reels,
     4,275 organic views, 325 average reach; no new reels.
     Membership leads 10, none new: the website’s lead list of 12 entries
     (Walter’s screenshot, November 23), less 2 repeat submissions. Names stay
     out of this file because the repo is public.
     Fall ads: Meta’s final export for October 1 – November 10, unchanged
     ($499.81 of $500). No ads ran this week.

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
    label: "November 16 – 22, 2026",
    length: "7 days",
    comparedWith: "the 7 days before it (November 9 – 15)",
    paidStatus:
      "Both weeks are 7 days, Monday to Sunday, so every comparison is direct.",
  },

  copy: {
    scoreboard: {
      title: "The week in numbers",
      lede: "Each measure this week and the week before, with its trend over the last 5 weeks. This week is the plum point.",
    },
    worked: {
      title: "Dr. Tamay’s aesthetic dentistry reel led the week",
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
    head: "Instagram reach per day 209 against 141, interactions 138 against 27, engagement rate 9.43% (the highest of the 5 weeks), views 2,924; Dr. Tamay’s November 20 reel drew 1,946 views, 1,154 reach and 127 interactions. Google appearances 1,941 against 1,535 and name searches 12.9% from 6.1%, but clicks 33 against 42 and click rate 1.70%. Booking links 75 against 102 (November 9 re-read up from 96). Smile Pass 8 new visitors with no ads running; leads hold at 10.",
    /* The masthead lead, restructured November 16 (Walter: the 3-sentence
       paragraph at display size read as a wall of text). It runs kicker,
       headline, deck, figures, as the EEC report has since November 2.
       THE HEADLINE IS ONE IDEA, under about 12 words. The deck adds what the
       figures do not show. Every figure here renders in both builds; only
       `head` above is internal (shown under the figures in the internal
       build). Each figure carries last week's value in `was`. */
    lead: {
      kicker: "Instagram",
      headline: "Dr. Tamay’s reel on aesthetic dentistry reached 1,154 people.",
      deck: "It drew 127 interactions, and engagement across the account rose to 9.43%, the highest of the 5 weeks shown.",
      figures: [
        { v: "209", l: "Instagram reach per day", was: "from 141" },
        { v: "138", l: "Instagram interactions", was: "from 27" },
        { v: "1,941", l: "Appearances in Google", was: "from 1,535" },
        { v: "12.9%", l: "Click rate on name searches", was: "from 6.1%" },
      ] as { v: string; l: string; was: string }[],
    },
    items: [
      {
        role: "The outcome",
        text: "Reach per day 141 to 209. Interactions 27 to 138; engagement rate 2.74% to 9.43%. Views 2,596 to 2,924. Dr. Tamay’s November 20 reel drew 127 of the 138 interactions: 118 likes, 5 saves, 2 comments, 2 shares. Followers 801 to 804.",
        client: {
          role: "The standout",
          text: "Dr. Tamay’s November 20 reel on aesthetic dentistry reached 1,154 people and drew 127 interactions. Instagram reach per day rose to 209 from 141, and engagement rate to 9.43%.",
        },
      },
      {
        role: "Strongest signal",
        text: "Google appearances 1,535 to 1,941, the most of the 5 weeks; name searches 6.1% to 12.9%, 7 of the 9 clicks on “nyc dental smiles”. Website short link 47 to 72. Facebook views 158 to 189.",
        client: {
          role: "The wider picture",
          text: "The site appeared in Google results 1,941 times, up from 1,535, and searches for the practice or a doctor by name clicked through 12.9% of the time, up from 6.1%. Booking links drew 75 clicks, the 2nd most of the last 5 weeks.",
        },
      },
      {
        role: "What softened",
        text: "Booking links 102 to 75 (November 9 re-read up from 96; October 26 and October 19 re-read down to 51 and 45). Google clicks 42 to 33, click rate 2.74% to 1.70%, doctor pages 5.8% to 4.0%. Facebook page visits 15 to 8. GA4 still shows the gap: 3 new visitors, 30 of 67 sessions with no source. No email since November 5.",
        client: {
          role: "What we are monitoring",
          text: "We are confirming the website’s visit tracking after last month’s fix, so website figures are shown without a comparison this week.",
        },
      },
      {
        role: "Next action",
        internalOnly: true,
        text: "Confirm the GA4 tag with Aren and Johana. Settle how the booking trend reads earlier weeks. Plan the next doctor reel on the Dr. Tamay model. Send the drafted Thanksgiving and Smile Pass emails with a booking link, after removing bounced addresses.",
        client: {
          role: "What we are doing next",
          text: "We will keep building on the doctor-led content that led this week.",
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
    weeks: ["Oct 19", "Oct 26", "Nov 2", "Nov 9", "Nov 16"],
    cols: [
      { label: "This week", sub: "Nov 16 – 22" },
      { label: "Previous week", sub: "Nov 9 – 15" },
    ],
    rows: [
      { group: "Instagram", k: "Reach per day", note: "Average accounts reached each day. Dr. Tamay’s reel reached 1,154 on its own.", cells: [{ v: "209", c: "+48%" }, { v: "141" }], trend: [138, 113, 231, 141, 209], fmt: "int" },
      { group: "Instagram", k: "Interactions", note: "Likes, comments, saves and shares on posts and reels. Dr. Tamay’s reel drew 127.", cells: [{ v: "138", c: "+111" }, { v: "27" }], trend: [63, 42, 141, 27, 138], fmt: "int" },
      { group: "Instagram", k: "Engagement rate", note: "Interactions divided by reach, the highest of the 5 weeks. Dr. Tamay’s reel drew 11.0%.", cells: [{ v: "9.43%", c: "+6.69 points" }, { v: "2.74%" }], trend: [6.52, 5.31, 8.72, 2.74, 9.43], fmt: "pct" },
      { group: "Instagram", k: "Views", note: "Account total, including views of earlier posts. Dr. Tamay’s reel drew 1,946.", cells: [{ v: "2,924", c: "+13%" }, { v: "2,596" }], trend: [2962, 2593, 3744, 2596, 2924], fmt: "int" },
      { group: "Instagram", k: "Followers", note: "Account total at the end of each week: 6 gained, 4 lost.", cells: [{ v: "804", c: "+3" }, { v: "801" }], trend: [782, 792, 798, 801, 804], fmt: "int" },
      { group: "Google search", k: "Times the site appeared", note: "The most of the 5 weeks shown, with the average position steady at 38.5.", cells: [{ v: "1,941", c: "+26%" }, { v: "1,535" }], trend: [1699, 1499, 1365, 1535, 1941], fmt: "int" },
      { group: "Google search", k: "Searches by name", note: "Click rate on searches for the practice or a doctor: 9 clicks from 70 appearances. “nyc dental smiles” drew 7.", cells: [{ v: "12.9%", c: "+6.8 points" }, { v: "6.1%" }], trend: [14.9, 15.7, 20.0, 6.1, 12.9], fmt: "pct1" },
      { group: "Google search", k: "Click rate", note: "Appearances grew faster than clicks: most of the added appearances were desktop searches far down the results.", cells: [{ v: "1.70%", c: "−1.04 points" }, { v: "2.74%" }], trend: [2.53, 2.74, 2.71, 2.74, 1.70], fmt: "pct" },
      { group: "Google search", k: "Clicks", note: "Tuesday, November 17, led with 8. Mobile searches clicked through at 3.61%.", cells: [{ v: "33", c: "−9" }, { v: "42" }], trend: [43, 41, 37, 42, 33], fmt: "int" },
      { group: "Google search", k: "Doctor page click rate", note: "All doctor pages: 9 clicks from 224 appearances. Dr. Chesner’s and Dr. Tamay’s pages drew 3 each.", cells: [{ v: "4.0%", c: "−1.8 points" }, { v: "5.8%" }], trend: [4.8, 5.0, 2.3, 5.8, 4.0], fmt: "pct1" },
      { group: "Booking links", k: "Booking link clicks", note: "Upper East Side 21, Plaza District 19, Lenox Hill 16, Murray Hill 16, all locations 3. The 2nd most of the 5 weeks. Every week is read the same day, so earlier weeks can shift slightly.", cells: [{ v: "75", c: "−26%" }, { v: "102" }], trend: [45, 51, 55, 102, 75], fmt: "int" },
      { group: "Facebook", k: "Views", note: "Account total, Metricool; a single post swings it at this scale.", cells: [{ v: "189", c: "+20%" }, { v: "158" }], trend: [202, 85, 194, 158, 189], fmt: "int" },
      { group: "Facebook", k: "Page visits", note: "Reported for completeness. At this scale the figures move on single posts.", cells: [{ v: "8", c: "−7" }, { v: "15" }], trend: [10, 8, 24, 15, 8], fmt: "int" },
    ] as { group: string; k: string; note?: string; cells: { v: string; c?: string }[]; trend: number[]; fmt: "int" | "pct" | "pct1" }[],
    after: "Website figures are being confirmed after the October 19 tracking fix and appear in Supporting detail.",
  },

  /* -------------------------------------------- THE PERIOD LINE (signature) */
  periodLine: {
    title: "Clicks from Google came in at 2 to 8 a day",
    note:
      "Clicks from Google search each day across both weeks. Shown in place of new website visitors while the website’s visit tracking is confirmed.",
    noteClient:
      "Clicks from Google search each day across both weeks.",
    /* Search Console daily clicks, both weeks read November 23. */
    series: [
      { d: "Nov 9", v: 11 }, { d: "Nov 10", v: 4 }, { d: "Nov 11", v: 7 },
      { d: "Nov 12", v: 8 }, { d: "Nov 13", v: 7 }, { d: "Nov 14", v: 3 },
      { d: "Nov 15", v: 2 }, { d: "Nov 16", v: 4 }, { d: "Nov 17", v: 8 },
      { d: "Nov 18", v: 5 }, { d: "Nov 19", v: 7 }, { d: "Nov 20", v: 5 },
      { d: "Nov 21", v: 2 }, { d: "Nov 22", v: 2 },
    ],
    /* Index of the last day of the previous week (Nov 15). */
    splitAt: 6,
    shade: null as { through: number; label: string } | null,
    markers: [] as { i: number; label: string }[],
    /* derived: 42 ÷ 7 = 6.0; 33 ÷ 7 = 4.7 */
    bands: [
      { label: "November 9 – 15", value: "6 a day", detail: "Previous week" },
      { label: "November 16 – 22", value: "5 a day", detail: "This week" },
    ],
    read: {
      title: "Reading this fairly:",
      body: "Both weeks are 7 days. Clicks went from 42 to 33, while appearances in Google rose to 1,941 from 1,535. Tuesday, November 17, was the strongest day with 8, and Thursday, November 19, drew 7. Google may still add to the last days of the week.",
    },
  },

  /* ----------------------------------------------------------- WHAT WORKED */
  worked: {
    ledeClient: "Dr. Tamay’s reel on aesthetic dentistry was the week’s strongest piece, reaching 1,154 people with 127 interactions. Instagram reach per day rose to 209 from 141.",
    /* Internal build only. */
    lede: "The November 20 Dr. Tamay reel led: 1,946 views, 1,154 accounts reached and 127 interactions (118 likes, 5 saves, 2 comments, 2 shares), 11.0%. Viewers watched 28% of the 29-second reel on average. The November 18 patient-testimonial reel drew 168 views and the November 19 Plaza District testimonial post 105. The reel drew 127 of the week’s 138 interactions.",
    lead: {
      kind: "Reel",
      title: "A beautiful smile should still feel like you",
      date: "November 20",
      url: "https://www.instagram.com/reel/Df-pZp-xpsg/",
      stats: [
        { v: "1,946", l: "views" },
        { v: "1,154", l: "accounts reached" },
        { v: "127", l: "interactions" },
        { v: "11.0%", l: "engagement rate" },
      ],
      why:
        "1,946 views and 1,154 accounts reached, with 127 interactions: 118 likes, 5 saves, 2 comments and 2 shares. Its 11.0% engagement rate was the week’s highest. Dr. Tamay explains that aesthetic dentistry should create a healthy, natural-looking smile that suits each patient’s features, and the reel invites patients to schedule a consultation with her.",
      repeatable:
        "The November 18 reel, in which patients describe what makes the practice different, reached 99 accounts at 8.1%. The November 19 post thanking patients for over 10 years of trust at the Plaza District reached 44.",
    },
    gallery: [
      {
        title: "A beautiful smile should still feel like you", format: "Reel", date: "Nov 20",
        url: "https://www.instagram.com/reel/Df-pZp-xpsg/",
        views: "1,946", reach: "1,154", er: "11.0%", lead: true,
      },
      {
        title: "What makes NYC Dental Smiles different? We think our patients say it best", format: "Reel", date: "Nov 18",
        url: "https://www.instagram.com/reel/Df5NSRGRHnk/",
        views: "168", reach: "99", er: "8.1%", lead: false,
      },
      {
        title: "Over 10 years of trust, and counting", format: "Post", date: "Nov 19",
        url: "https://www.instagram.com/p/Df5NhKnRssL/",
        views: "105", reach: "44", er: "6.8%", lead: false,
      },
    ],
    galleryNote:
      "The feed pieces from November 16 to 22, ranked by views. Engagement is interactions divided by reach.",
    channel: {
      title: "The site appeared in Google more often, and name searches clicked through more",
      body:
        "The site appeared in Google results 1,941 times, up from 1,535, and searches for the practice or a doctor by name clicked through 12.9% of the time, up from 6.1%, led by “nyc dental smiles” with 7 clicks. The main website short link drew 72 clicks, up from 47.",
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
        "3 new visitors for the week against 33 clicks from Google, and 30 of 67 sessions have no source (45%), against 3 and 34 of 77 the week before. The October 19 fix has not taken.",
      so:
        "Ask Aren and Johana to confirm the GA4 tag fires on every page; GA4’s Realtime report shows a visit within a minute. The client report says the fix is being confirmed.",
    },
    {
      tag: "limitation",
      title: "Booking links eased to 75, and Short.io moved earlier weeks both ways",
      body:
        "75 against 102: Murray Hill 16 against 29 and Lenox Hill 16 against 25, while Upper East Side held at 21. Today’s re-read moved 4 published weeks: November 9 from 96 to 102 and November 2 from 54 to 55, but October 26 from 59 to 51 and October 19 from 50 to 45. The client trend now shows October 26 at 51.",
      so:
        "Decide whether to keep reading every week the same day, or freeze each week once it is 2 weeks old so published figures stop changing.",
    },
    {
      tag: "note",
      title: "Google appearances rose while clicks fell",
      body:
        "1,941 appearances against 1,535, but 33 clicks against 42 and a 1.70% click rate. Desktop appearances rose to 1,511 from 1,001 at an average position of 44.5, too far down to draw clicks, while mobile clicked through at 3.61%. Doctor pages drew 9 clicks from 224 appearances, against 16 from 275.",
      so:
        "No action. Read it against next week.",
    },
    {
      tag: "note",
      title: "Dr. Giraldo has retired",
      body:
        "Walter confirmed on November 23 that Dr. Doris Giraldo has retired, which explains her page dropping out of Search Console 3 weeks ago. Searches for her name still appeared 5 times this week, and her surname is still in the name-search rule.",
      so:
        "Confirm her profile is off the site and out of the sitemap. Decide whether to drop her surname from the name-search rule, which would restate the trend.",
    },
    {
      tag: "note",
      title: "Smile Pass has been quiet since the ads ended, and no email has gone out since November 5",
      body:
        "8 new visitors November 16 – 22 against 29, /nycsmilepass no clicks against 13, and no new membership leads for 2 weeks; leads hold at 10. No ads ran. The Smile Pass Intro Offer ($79) and the Thanksgiving email are drafts in Constant Contact.",
      so:
        "Send the Smile Pass intro offer, and wire lead capture to Meta and GA4 before any new ad runs.",
    },
  ],
  /* --------------------------------------------------------- WHAT WE LEARNED */
  learned: [
    { f: "1,154", u: "accounts reached by Dr. Tamay’s aesthetic dentistry reel", t: "the week’s strongest piece, with 127 interactions." },
    { f: "209", u: "accounts reached per day on Instagram", t: "up from 141." },
    { f: "9.43%", u: "Instagram engagement rate", t: "the highest of the 5 weeks shown, up from 2.74%." },
    { f: "1,941", u: "appearances in Google results", t: "up from 1,535, the most of the 5 weeks shown." },
    { f: "12.9%", u: "click rate on searches by name", t: "up from 6.1%. “nyc dental smiles” drew 7 clicks from 19 appearances." },
    { f: "72", u: "clicks on the main website short link", t: "up from 47." },
  ],
  /* ------------------------------------------------------------- NEXT MOVES */
  moves: [
    {
      action: "Confirm the GA4 tag fires on every page",
      why: "The October 19 fix still does not show: 3 new visitors for the week, and 30 of 67 sessions with no source.",
      owner: "Web — Figment with Johana and Aren",
      measure: "GA4 visits in line with Search Console clicks.",
    },
    {
      action: "Settle how the booking trend reads earlier weeks",
      why: "Short.io’s re-read moved 4 published weeks, 2 of them down: October 26 from 59 to 51 and October 19 from 50 to 45.",
      owner: "Account — Figment",
      measure: "A booking trend that stops changing once a week is 2 weeks old.",
    },
    {
      action: "Make the next doctor reel on the Dr. Tamay model",
      why: "Dr. Tamay’s aesthetic dentistry reel drew 127 of the week’s 138 interactions and reached 1,154 accounts; reach per day rose to 209.",
      owner: "Social — Figment",
      measure: "Reach on the next doctor reel, against 1,154.",
    },
    {
      action: "Send the drafted emails with a booking link, after removing bounced addresses",
      why: "No email has gone out since November 5. The Thanksgiving and Smile Pass intro offer emails are drafts, and 242 of the 3,768 Veterans Day sends bounced.",
      owner: "Email — Figment",
      measure: "Booking link clicks from the next email, and bounces under 2% of sends.",
    },
    {
      action: "Wire membership-lead capture back to Meta and Google Analytics",
      why: "The fall leads ad spent $399.88 and Meta records no leads, while WordPress holds 10. Any new Smile Pass ad needs lead capture in place first.",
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
      instagram: "November 16 – 22 · account totals from Metricool",
      search: "November 16 – 22 · Google Search Console",
      website: "November 16 – 22 · Google Analytics",
      links: "November 16 – 22 · Short.io",
    },
    instagram: {
      kv: [
        { k: "Views", v: "2,924" },
        { k: "Reach per day", v: "209" },
        { k: "Accounts engaged", v: "142" },
        { k: "Followers", v: "804" },
        { k: "Interactions", v: "138" },
      ],
      postsChart: {
        title: "The feed pieces from this week",
        note: "Ranked by views. Engagement is interactions divided by reach.",
      },
      posts: [
        { t: "A beautiful smile should still feel like you", f: "Reel", d: "Nov 20", v: "1,946", r: "1,154", i: "127", e: "11.0%" },
        { t: "What makes NYC Dental Smiles different? We think our patients say it best", f: "Reel", d: "Nov 18", v: "168", r: "99", i: "8", e: "8.1%" },
        { t: "Over 10 years of trust, and counting", f: "Post", d: "Nov 19", v: "105", r: "44", i: "3", e: "6.8%" },
      ],
      interactionsChart: {
        title: "Dr. Tamay’s reel drew most of the interactions",
        note: "138 interactions: 135 on the 2 reels, 127 of them on Dr. Tamay’s, and 3 on the post.",
      },
      interactions: [
        { label: "Feed posts", value: 3 },
        { label: "Reels", value: 135 },
      ],
      viewsChart: {
        title: "Views by format",
        note: "From Metricool’s format summaries. Stories are shown as impressions. These are not summed; the account total of 2,924 is measured separately.",
      },
      viewsByFormat: [
        { label: "Feed posts", value: 105 },
        { label: "Reels", value: 2114 },
        { label: "Stories", value: 172 },
      ],
      storiesTitle: "Stories",
      stories:
        "Stories drew 172 impressions, with an average reach of 34.",
      note:
        "Account totals are Metricool’s account-level figures, both weeks read November 23; last week reads 2,596 views and 141 reach per day, unchanged from November 16. Per-piece figures are each read the day after their week closed. Engagement rate is interactions on posts and reels divided by reach: 138 against 1,466 this week and 27 against 986 the week before. 5 Stories this week, against 9, with 172 impressions against 321. Metricool shows 6 followers acquired and 4 lost. None of the week’s Instagram pieces carried paid reach.",
      clientNote:
        "Account totals come from Metricool’s account-level figures rather than a sum of individual posts. Figures for individual posts keep growing after a week ends, so each week is read the day after it closes. Engagement rate is interactions divided by reach.",
    },
    search: {
      kv: [
        { k: "Clicks", v: "33" },
        { k: "Impressions", v: "1,941" },
        { k: "Click rate", v: "1.70%" },
      ],
      impressionsChart: {
        title: "Impressions per day",
        note: "Daily appearances in Google results across the week.",
      },
      impressionsSeries: [
        { d: "Nov 16", v: 290 }, { d: "Nov 17", v: 369 }, { d: "Nov 18", v: 252 },
        { d: "Nov 19", v: 321 }, { d: "Nov 20", v: 247 }, { d: "Nov 21", v: 209 },
        { d: "Nov 22", v: 253 },
      ],
      pagesChart: {
        title: "The homepage draws most of the appearances, and doctor pages click through more often",
        note: "Clicks, appearances, click rate and average position by page. The doctor pages together drew 9 clicks from 224 appearances.",
      },
      pages: [
        { p: "Homepage", c: "15", i: "1,216", r: "1.23%", pos: "37.0" },
        { p: "Meet Our Dentists", c: "4", i: "265", r: "1.51%", pos: "34.7" },
        { p: "Services", c: "3", i: "105", r: "2.86%", pos: "9.7" },
        { p: "Dr. Michael Chesner", c: "3", i: "61", r: "4.92%", pos: "4.4" },
        { p: "Dr. Maria Tamay", c: "3", i: "31", r: "9.68%", pos: "6.4" },
        { p: "Locations", c: "2", i: "75", r: "2.67%", pos: "18.9" },
        { p: "Dr. Ben Elchami", c: "1", i: "32", r: "3.13%", pos: "5.6" },
        { p: "Dr. Sherman Farahani", c: "1", i: "26", r: "3.85%", pos: "4.4" },
        { p: "Dr. Dana Kapparova", c: "1", i: "22", r: "4.55%", pos: "3.2" },
      ],
      devicesChart: {
        title: "Mobile clicks through at 3 times the desktop rate",
        note: "Clicks, appearances, click rate and average position by device. Mobile 3.61% against 1.13%.",
      },
      devices: [
        { d: "Desktop", c: "17", i: "1,511", r: "1.13%", pos: "44.5" },
        { d: "Mobile", c: "15", i: "416", r: "3.61%", pos: "16.4" },
        { d: "Tablet", c: "1", i: "14", r: "7.14%", pos: "47.9" },
      ],
      queriesChart: {
        title: "Searches that name the practice or a doctor bring the clicks",
        note: "From the query export, which holds 11 of the 33 clicks and 1,460 of the appearances. Useful for share; totals come from the daily export.",
      },
      queries: [
        { q: "nyc dental smiles", c: "7", i: "19", r: "36.84%", pos: "1.4" },
        { q: "new dimension dentistry nyc", c: "1", i: "6", r: "16.67%", pos: "4.7" },
        { q: "maria tamay", c: "1", i: "5", r: "20.00%", pos: "3.8" },
        { q: "nyc dental smiles lenox hill", c: "1", i: "4", r: "25.00%", pos: "1.0" },
        { q: "best dental implants nyc", c: "1", i: "1", r: "100.00%", pos: "1.0" },
      ],
      brandSplit: {
        title: "Named and general searches",
        note: "Matched on the practice name, “nyc smiles”, Dr. El Chaar and doctor surnames, the same rule for every week shown. These are shares within the query sample; totals come from the daily export.",
        rows: [
          { k: "Names the practice or a doctor", c: "9", i: "70", r: "12.86%" },
          { k: "General searches", c: "2", i: "1,390", r: "0.14%" },
        ],
      },
      note:
        "Totals come from Search Console’s daily export for November 16 to 22, read November 23. November 9 – 15 was re-read the same day: 42 clicks on 1,535 appearances. Average position is weighted by appearances, 38.5 in both weeks. Doctor-page click rate counts every doctor page address in both weeks.",
    },
    website: {
      kv: [
        { k: "Sessions", v: "67" },
        { k: "Desktop", v: "57%" },
        { k: "Mobile", v: "41%" },
      ],
      sourcesChart: {
        title: "Where visitors came from",
        note: "Sessions by source. Direct means someone typed the address or used a saved link. Source not recorded means the site did not record where the visit came from.",
      },
      sources: [
        { label: "Source not recorded", value: 30 },
        { label: "Google — organic", value: 15 },
        { label: "Direct", value: 10 },
        { label: "Bing — organic", value: 1 },
        { label: "Constant Contact", value: 1 },
      ],
      deviceChart: {
        title: "Desktop leads",
        note: "Share of visitors by device.",
      },
      deviceSplit: [
        { label: "Desktop", pct: 57 },
        { label: "Mobile", pct: 41 },
      ] as { label: string; pct: number }[],
      landingChart: {
        title: "Where visitors landed",
        note: "Views by landing page.",
      },
      landing: [
        { label: "Meet Our Dentists", value: 43 },
        { label: "Homepage", value: 41 },
        { label: "About", value: 25 },
        { label: "Locations", value: 11 },
        { label: "Services", value: 6 },
      ] as { label: string; value: number }[],
      note:
        "We are confirming the site’s visit tracking after the October 19 fix, so these figures are shown without a comparison. The week recorded 3 new visitors. 10 further sessions came from referrals, 3 of them from the Smile Pass site.",
    },
    links: {
      kv: [
        { k: "Booking · all locations", v: "75" },
        { k: "Homepage and website", v: "86" },
        { k: "Veterans Day nomination", v: "7" },
        { k: "Total", v: "168" },
      ],
      destsChart: {
        title: "Clicks by link",
        note: "The practice’s short links with clicks this week.",
      },
      dests: [
        { label: "Main website", value: 72 },
        { label: "Upper East Side — booking", value: 21 },
        { label: "Plaza District — booking", value: 19 },
        { label: "Lenox Hill — booking", value: 16 },
        { label: "Murray Hill — booking", value: 16 },
        { label: "Homepage", value: 14 },
        { label: "Veterans Day nomination", value: 7 },
        { label: "All locations — booking", value: 3 },
      ],
      note:
        "168 clicks this week against 186, with every week read November 23. Booking links drew 75 against 102, the website and homepage links 86 against 75, and the Veterans Day nomination links 7 against 9. Booking links include the practice’s earlier online booking links. The Smile Pass link is reported in the Smile Pass section.",
    },
    email: null as null | {
      window: string;
      note: string;
      table: { head: string[]; rows: string[][] };
      tableInternal: { head: string[]; rows: string[][] };
      tableChart: { title: string; note: string };
    },
    facebook: {
      subtitle: "November 16 – 22 · account totals from Metricool",
      kv: [
        { k: "Followers", v: "980" },
        { k: "Views", v: "189" },
        { k: "Page visits", v: "8" },
      ],
      note:
        "Views 189 against 158 for the week before, both read November 23. Page visits 8 against 15. Followers 980, against 981. At this scale the figures move on single pieces of content and are reported for completeness.",
    },
    method: [
      { q: "What the report covers", a: "November 16 to 22, 2026, 7 full days, Monday to Sunday, compared with November 9 to 15. Both weeks are the same length, so every comparison is direct." },
      { q: "Where the Instagram totals come from", a: "Metricool’s account-level figures. Per-piece figures are used only to rank content against content." },
      { q: "How engagement rate is calculated", a: "Interactions on posts and reels divided by reach, meaning the share of people who saw something and engaged with it." },
      { q: "Why each week is read the day after it closes", a: "Figures for individual posts keep growing after a week ends. Reading each week the day after it closes means both weeks have had the same time to collect views." },
      { q: "Which reading the previous week uses", a: "Metricool account totals for November 9 to 15 were read again on November 23, so both weeks are read the same day; per-piece interactions and engagement rate keep their November 16 reading. Search figures for that week were re-read the same day, and short link figures for every week shown were read November 23.", internalOnly: true },
      { q: "Why the search figures may change", a: "Google keeps processing search data for several days, so the most recent days of any week are the least settled." },
      { q: "How the doctor page click rate is calculated", a: "Every doctor page address, counted the same way in both weeks: 9 clicks from 224 appearances this week, 16 from 275 the week before." },
      { q: "How searches by name are counted", a: "Searches that include the practice name, “nyc smiles”, Dr. El Chaar’s name or a doctor’s surname, within Google’s query sample. The same rule is applied to every week shown, so earlier weeks can read slightly differently from past reports." },
      { q: "How short link clicks are counted", a: "Clicks on the practice’s named short links, counted the same way in every week shown. Booking links include the practice’s earlier online booking links. Every week is read on the same day, so earlier weeks can shift slightly as Short.io finishes counting. The Smile Pass link is reported in the Smile Pass section." },
      { q: "Why website figures are not compared this week", a: "The way the site counts visits changed at the end of September. A fix was made on October 19 and is being confirmed; this week recorded 3 new visitors. Until it is confirmed, website figures are shown without a week-to-week comparison, and the daily chart shows clicks from Google instead." },
      { q: "Where the Social section is", a: "The social lead’s write-up arrives after first review. It is checked figure by figure against the Metricool export before it is added.", internalOnly: true },
      { q: "What is not in this report", a: "Story interactions are not in the Instagram export. The Smile Pass section is reported since launch, separate from the weekly figures." },
    ] as { q: string; a: string; internalOnly?: boolean; clientOnly?: boolean }[],
  },
  /* ------------------------------------------------------------ SMILE PASS
     A separate overview, not part of the weekly comparison. July 1 –
     November 22, 2026. Sources: GA4 property "NYC Dental Smiles Membership",
     Meta Ads (August export; fall campaigns, final export October 1 –
     November 10), Short.io,
     Metricool (organic only), Search Console, and the website's own
     membership lead list. */
  smilepass: {
    title: "NYC Smile Pass",
    dateLine: "July 1 – November 22, 2026, since launch",
    lede:
      "Smile Pass since July 1. 10 membership leads to date, none new for 2 weeks. November 16 – 22 drew 8 new visitors, against 29, with no ads running, and /nycsmilepass no clicks. The $79 intro offer email is drafted in Constant Contact but not sent. The October 23 Dr. Tamay reel remains the strongest Smile Pass piece, now at 3,345 views.",
    ledeClient:
      "An overview of NYC Smile Pass since July 1. The site has recorded 10 membership leads and 3,421 new visitors since launch. The fall ads, which ended November 9, drew 336 visits to the Smile Pass Instagram profile, and the Dr. Tamay reel remains the strongest Smile Pass post so far.",
    kv: [
      { k: "Membership leads", v: "10" },
      { k: "New website visitors", v: "3,421" },
      { k: "People reached by the August campaign", v: "62,053" },
      { k: "Profile visits from the engagement ad", v: "336" },
      { k: "Instagram followers", v: "50" },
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
      { d: "Nov 19", v: 0 }, { d: "Nov 20", v: 1 }, { d: "Nov 21", v: 0 }, { d: "Nov 22", v: 0 },
    ],
    dailyChart: {
      title: "Visits peaked with the August campaign and continued through the fall",
      /* indices into `daily`: 41 = Aug 11, 60 = Aug 30 */
      band: { from: 41, to: 60, label: "August campaign" },
      note:
        "New website visitors each day since July 1. 2,067 of the 3,421 arrived between August 11 and 30, during the launch campaign. November 16 – 22 drew 8, against 29 the week before, with no ads running; 7 of the 8 came on November 16. The same week, /nycsmilepass drew no clicks, against 13.",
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
        "Meta’s final campaign export for October 1 – November 10; both ads ended November 9, with $499.81 of $500 spent. 80% of the spend, $399.88, went to the leads ad, which optimized for membership leads; Meta records none against it, though the website’s own list holds 10. Its link click rate finished at 14.09%. The engagement ad drew 336 profile visits at 30 cents each. Against last week’s partial reading, reach finished at 7,884 and 2,666, from 7,837 and 2,662. This export carries no quality ranking. People reached is not added across the 2 ads, since the same person can see both.",
      noteClient:
        "2 ads ran this fall, from October 1 to November 9. The engagement ad brought people to the Smile Pass Instagram profile. The leads ad, which carried most of the budget, was set up to find people likely to become members; the website has recorded 10 membership leads to date. People reached is counted per ad, since the same person can see both.",
    },
    sources: {
      title: "Where visitors came from, by source",
      table: {
        head: ["Source", "Visits", "Share"],
        rows: [
          ["Instagram ads", "1,698", "45.1%"],
          ["Audience Network ads", "1,024", "27.2%"],
          ["Facebook ads", "492", "13.1%"],
          ["Direct", "287", "7.6%"],
          ["Google search", "131", "3.5%"],
          ["Instagram and Facebook, unpaid", "70", "1.9%"],
        ],
      },
      note:
        "July 1 – November 22, sessions by source from GA4, 3,763 in all. Paid Instagram brought 1,698, 45% of the total; Audience Network 1,024 and Facebook ads 492, none added since the ads ended November 9. Direct rose to 287 from 278, Google search to 131 from 126 and unpaid social to 70 from 67. Threads ads (34), Bing (7), the unassigned group (11), Yahoo (2) and 7 referral visits, 5 of them from figmentcreative.com, are not shown.",
      noteClient:
        "Sessions by source since July 1. Most visits came through the paid campaigns on Instagram, Audience Network and Facebook. Direct visits and Google search follow. Sources with fewer than 50 visits are not shown.",
    },
    social: {
      title: "Smile Pass on social",
      table: {
        head: ["", "Instagram", "Facebook"],
        rows: [
          ["Followers", "50", "40"],
          ["Average reach per post", "52", "15"],
          ["Reels", "4,275 views · 325 average reach", "1,112 video views"],
          ["Strongest piece", "Oct 23 reel · 3,345 views · 1,880 reach", "—"],
        ],
      },
      note:
        "Unpaid content only, from July 10, from Metricool, read November 23. Account-level reach and views include ad delivery and are not used. Followers 50 and 40, unchanged. Average reach per post 52 and 15. No new Smile Pass reels this week; the 8 reels have drawn 4,275 organic views, from 4,194. The strongest piece remains the October 23 reel, “No dental insurance? Dr. Tamay has some good news for you.”: 3,345 views, 1,880 reach and 167 interactions, up from 3,267, 1,825 and 166 at the November 16 reading.",
      noteClient:
        "Unpaid posts only, from July 10. Instagram has 50 followers and Facebook 40. The strongest post remains the October 23 reel with Dr. Tamay, now at 3,345 views and 167 interactions.",
    },
    search: {
      title: "Search",
      kv: [
        { k: "Clicks from Google", v: "45" },
        { k: "Appearances in Google", v: "552" },
        { k: "Most common search", v: "“nyc dental smiles”" },
      ],
      note:
        "July 1 – November 22, from the daily export. The query list shows 158 appearances for “nyc dental smiles” and 29 for “dental membership plan nyc”. The join page drew 2 clicks from 52 appearances. November 16 – 22 drew 1 click from 48 appearances, against 5 from 47.",
      noteClient:
        "Search presence is still early for a new site. Most searches that showed Smile Pass were for the NYC Dental Smiles name, and the site has drawn 45 clicks from Google since July.",
    },
    findings: {
      title: "What we learned",
      items: [
        {
          t: "Membership leads hold at 10",
          b: "10 membership leads to date: the website’s lead list of 12 entries, less 2 repeat submissions. None new for 2 weeks; the most recent arrived November 6. The Meta leads ad spent $399.88 at a 14.09% link click rate but records no leads; GA4 has no lead event either, so neither can yet link a lead to an ad.",
          client: { t: "10 membership leads to date", b: "The website has recorded 10 membership leads since launch. Connecting leads to Meta and Google Analytics is the next step, so every future report can show where they come from." },
        },
        {
          t: "The engagement ad finished at 336 profile visits",
          b: "336 profile visits for $99.93, 30 cents each, by November 9. Smile Pass followers held at 50 on Instagram and 40 on Facebook.",
          client: { t: "The engagement ad brought 336 profile visits", b: "The engagement ad drew 336 visits to the Smile Pass Instagram profile at 30 cents each, and the account has 50 followers." },
        },
        {
          t: "Visits have been quiet since the ads ended",
          b: "8 new visitors from November 16 to 22 against 29, 7 of them on November 16. Paid sources have added no visits since November 9; Direct reached 287 and Google search 131.",
          client: { t: "The ads reached beyond Instagram and Facebook", b: "Audience Network, Meta’s placements across other apps and sites, brought 1,024 visits during the campaigns, 27% of all visits to the site." },
        },
        {
          t: "A Dr. Tamay reel remains the strongest Smile Pass piece",
          b: "The October 23 reel: 3,345 views, 1,880 accounts reached, 167 interactions and 15 shares, up from 3,267, 1,825 and 166 at the November 16 reading. Nothing since has surpassed it.",
          client: { t: "A reel with Dr. Tamay is still the top post", b: "The October 23 reel with Dr. Tamay has now reached 1,880 people with 167 interactions." },
        },
        {
          t: "Visits since launch reached 3,421",
          b: "2,067 of the 3,421 arrived during the August campaign; the fall campaign added through October and early November.",
          client: { t: "Visits keep building", b: "The site has drawn 3,421 new visitors since July. Most arrived during the August launch campaign and the fall campaign." },
        },
      ],
    },
    next: {
      title: "What we’d do next",
      items: [
        { t: "Wire membership-lead capture back to Meta and Google Analytics", b: "The website holds 10 leads the leads ad could not see. Recording each lead lets Meta find more people like them, and lets every report measure leads directly." },
        { t: "Make more doctor-led reels", b: "The Dr. Tamay reel drew the most views and reach of any Smile Pass post. More reels with the doctors will show whether the format repeats." },
        { t: "Compare leads by ad placement", b: "Audience Network brought 1,024 visits during the campaigns. Once leads are recorded, comparing them by placement will show where the budget works hardest." },
        { t: "Keep sharing Smile Pass from NYC Dental Smiles", b: "NYC Dental Smiles has 804 Instagram followers; Smile Pass has 50." },
      ],
    },
    method:
      "New visitor totals come from GA4’s daily series, July 1 – November 22, property NYC Dental Smiles Membership; visits by source cover the same dates. August campaign figures are Meta’s August export. Fall ad figures are Meta’s final campaign export for October 1 – November 10; both ads ended November 9. Short link clicks are Short.io, November 16 – 22. Social figures are organic only, from July 10, from Metricool, because account totals include ad delivery. Search covers July 1 – November 22. Membership leads are the website’s own lead list, with repeat entries removed.",
    methodClient:
      "Figures cover July 1 to November 22, 2026. Website figures are from Google Analytics, ad figures from Meta for October 1 to November 9, social figures from Metricool and search figures from Google Search Console. Membership leads are from the website’s own records. Social figures cover unpaid posts only.",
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
  { k: "Instagram", v: "Nov 16 – 22", p: "Account-level figures from Metricool, against Nov 9 – 15." },
  { k: "Facebook", v: "Nov 16 – 22", p: "Account-level figures from Metricool." },
  { k: "Search", v: "Nov 16 – 22", p: "Against Nov 9 – 15. The last days of this week may still rise." },
  { k: "Website", v: "Nov 16 – 22", p: "Being confirmed after the October 19 fix. Shown without a comparison." },
  { k: "Short links", v: "Nov 16 – 22", p: "All named NYC Dental Smiles links, every week read the same day." },
  { k: "Smile Pass", v: "Jul 1 – Nov 22", p: "An overview since launch, separate from the weekly figures. Fall ads: Meta, Oct 1 – Nov 9." },
];
