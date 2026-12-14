/* ==========================================================================
   REPORT DATA  ·  NYC Dental Smiles
   --------------------------------------------------------------------------
   THIS CYCLE — a single week.
     December 7 – 13 against November 30 – December 6: two 7-day windows,
     Monday to Sunday, directly comparable. Built on the 4 API pulls
     (scripts/*-pull.mjs), all read December 14, 8:58 AM. Metricool account
     totals for both weeks read December 14: November 30 – December 6 views
     2,955 to 2,964, Facebook views 219 to 235; reach per day and page
     visits unchanged. Per-piece figures keep their day-after reading
     (interactions 24, engagement rate 1.71%).

   MASTHEAD — brief.lead (kicker, headline, deck, 4 figures). Headline is
     one idea; every figure renders in both builds. brief.head is the
     internal note shown under the figures.

   READ-DATE RULE — Metricool per-piece figures are each read the day after
     their week closed.

   WEBSITE (GA4) — the October 19 fix still does not show. The pull reads 60
     sessions and 12 new visitors (10 of them direct, 7 on December 11), 18
     with no source (30%). No spam referral this week. Device split from the
     pull: 24 desktop and 13 mobile of 37, 65% and 35%. 3 sessions came from
     Figment’s previews (2 from the booking form preview,
     nyc-dental-smiles-booking-73eb61kqm.vercel.app, 1 from the Manhattan
     guide preview), kept in as NYCDS has no own-traffic rule; 1 from the
     postcard QR code (directmail / qr); 1 from nycsmilepass.com. Client copy
     says website figures are being confirmed; no comparison.

   ADS AND EMAIL — no email December 7 – 13 (Walter, Dec 14); none since
     November 5. The Smile Pass Intro Offer ($79) email is a draft.
     detail.email is null. Metricool shows no paid reach on any NYCDS
     Instagram piece.

   SHORT LINKS — Short.io API pull, path view, unfiltered, every week read
     December 14 (Walter, Nov 9). Booking 55 against 31; trend 102, 75, 116,
     31, 55 (earlier weeks read the same as on December 7). Upper East Side
     18, Lenox Hill 15, all locations 8, Murray Hill 7, Plaza District 7,
     Dentrix Ascend links included. From December 7 the Plaza District and
     Murray Hill Google Business Profiles link to /58th-booking-weave (3)
     and /murray-hill-booking (6), so the week is not like-for-like; the
     Murray Hill pop-up on Dr. Farahani’s and Dr. El Chaar’s pages (WPCode
     #2165) opens the form without the short link. Link page 34 (from 7),
     /nycds-website 2 (from 3). Veterans Day nomination 5 (/vdaynom26 3,
     /y9wdZ7 2); the giveaway now runs through December 31. /nycsmilepass 1.
     /* catch-all 234 (from 3). New this week: /smilepasseoy26 (“Smile Pass
     Social Ads Dec 2026”, created December 11, 91 clicks), the link in the
     Smile Pass December ad (Walter, Dec 14); reported under Smile Pass.
     Left out: /thewellnessconnection (1), ignored since Nov 9.

   SEARCH — Search Console API pull (the Chart.csv figures). November 30 –
     December 6 re-read December 14: 35 clicks on 2,471 appearances,
     unchanged. Searches by name on rule v1-nov3 (7 surnames from the doctor
     pages): 15 clicks from 96 appearances, against 6 from 67. Doctor pages:
     16 clicks from 251 appearances, against 13 from 251.

   SOCIAL — hidden until the social lead’s write-up arrives after first review.

   SMILE PASS — July 1 – December 13. GA4 pull: 3,547 new visitors, 102 this
     week against 11 (23, 37 and 25 on December 11 to 13); 107 sessions
     against 19, 112 page views against 22. Site Kit weekly report for
     nycsmilepass.com (Walter, Dec 14): 104 visitors against 17 (+511.8%;
     all users, matching GA4’s 104 active users), Paid Social 72, Direct 18
     (+80%), Organic Social 9; homepage 107 page views, Join 5, Special
     Pricing 0; Search impressions 48 (−18.6%), the same as the Search
     Console pull. The $79 offer ad ran this week: Meta's ad-level export for
     November 14 – December 13 (Walter, Dec 14), ad set "Smile Pass EOY
     Offer 2026", last edited December 11, both ads active to December 31 on
     the campaign budget ($350 in the Dec 11 export). Reel 1 ($79/month)
     $41.27, 4,041 impressions, 3,030 reach, 1.81% link click rate (73 link
     clicks), 42 landing page views at $0.98; Reel 2 (2027 Wellness) $4.67,
     567, 524, 0.53% (3), 2 at $2.34. Total $45.94, 4,608 impressions, 76
     link clicks, 44 landing page views. No quality rankings yet. Paid
     sources gained 78 sessions (Facebook 59, Instagram 14, WhatsApp 4,
     Audience Network 1), the since-launch totals less last week's.
     /smilepasseoy26 is the ad's link (Walter, Dec 14). The Smile Pass
     property reports in Los Angeles time. Organic social from
     the Metricool connector, read December 14: Instagram 52 followers,
     Facebook 40; 10 reels, 4,602 organic views, 291 average reach; 2 new
     reels (Dec 10 and 11) promoting the $79 offer.
     Membership leads 10, none new (Walter, Dec 14): the lead list of 12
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
    label: "December 7 – 13, 2026",
    length: "7 days",
    comparedWith: "the 7 days before it (November 30 – December 6)",
    paidStatus:
      "Both weeks are 7 days, Monday to Sunday, so every comparison is direct.",
  },

  copy: {
    scoreboard: {
      title: "The week in numbers",
      lede: "Each measure this week and the week before, with its trend over the last 5 weeks. This week is the plum point.",
    },
    worked: {
      title: "The veterans smile makeover giveaway led the week",
      galleryTitle: "The feed pieces from this week, ranked by views",
    },
    attention: {
      title: "What needs attention",
      lede: "6 things worth a second look, each labeled so it is clear which to act on and which to note.",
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
    head: "Google clicks 49 against 35 (the most of the 5 weeks), appearances 2,791 (also the most), click rate 1.76%; searches by name 15.6% (15 of 96); doctor pages 16 clicks from 251 appearances, Dr. Chesner’s page 7. Booking links 55 against 31, with 2 Google profiles linking in from December 7. Instagram followers 817, but 2 pieces, both December 7: views 1,949, reach per day 127, interactions 13, engagement rate 1.46%. Facebook views 184, page visits 14. Smile Pass 104 visitors against 17 with the $79 offer ad ($45.94, 44 landing page views), 85 of the new visitors arriving December 11 to 13; leads hold at 10.",
    /* The masthead lead, restructured November 16 (Walter: the 3-sentence
       paragraph at display size read as a wall of text). It runs kicker,
       headline, deck, figures, as the EEC report has since November 2.
       THE HEADLINE IS ONE IDEA, under about 12 words. The deck adds what the
       figures do not show. Every figure here renders in both builds; only
       `head` above is internal (shown under the figures in the internal
       build). Each figure carries last week's value in `was`. */
    lead: {
      kicker: "Google search",
      headline: "Clicks from Google reached 49, the most of the last 5 weeks.",
      deck: "The site appeared in Google 2,791 times, also the most of the 5 weeks, and searches for the practice or a doctor clicked through at 15.6%. Doctor pages drew 16 of the clicks, led by Dr. Chesner’s page with 7.",
      figures: [
        { v: "49", l: "Clicks from Google", was: "from 35" },
        { v: "2,791", l: "Appearances in Google", was: "from 2,471" },
        { v: "15.6%", l: "Click rate on searches by name", was: "from 9.0%" },
        { v: "817", l: "Instagram followers", was: "from 811" },
      ] as { v: string; l: string; was: string }[],
    },
    items: [
      {
        role: "The outcome",
        text: "Google clicks 35 to 49 and appearances 2,471 to 2,791, both the most of the 5 weeks; click rate 1.42% to 1.76%. Searches by name 9.0% to 15.6% (15 clicks from 96 appearances). Doctor pages 13 to 16 clicks on the same 251 appearances; Dr. Chesner’s page 7 from 76. Booking links 31 to 55: Upper East Side 18, Lenox Hill 15. Instagram followers 811 to 817.",
        client: {
          role: "The standout",
          text: "Clicks from Google rose to 49, up from 35, the most of the last 5 weeks, and the site appeared in Google results 2,791 times. Searches for the practice or a doctor clicked through at 15.6%, and doctor pages drew 16 clicks, led by Dr. Chesner’s page with 7.",
        },
      },
      {
        role: "Strongest signal",
        text: "The December 7 post extending the veterans smile makeover giveaway through December 31: 605 views, 287 reach, 7 interactions (4 likes, 3 shares), 2.4%. Dr. Elchami’s December 7 reel 186 views, 130 reach, 6 interactions, 4.6%, 19% of its 34 seconds watched. The nomination links drew 5 clicks. Smile Pass drew 104 visitors against 17 with the $79 offer ad, 72 of them from paid social.",
        client: {
          role: "The wider picture",
          text: "On Instagram, a post extending the veterans smile makeover giveaway through December 31 drew 605 views, the most of the week, and followers reached 817. Booking link clicks rose to 55 from 31, led by Upper East Side and Lenox Hill.",
        },
      },
      {
        role: "What softened",
        text: "Instagram ran 2 pieces, both December 7: views 2,964 to 1,949, reach per day 201 to 127, interactions 24 to 13, engagement rate 1.71% to 1.46% (the lowest of the 5 weeks), accounts engaged 45 to 23; Stories 6 to 4, 657 to 158 impressions. Facebook views 235 to 184, page visits 28 to 14. Search position 50.7 to 55.1. GA4 still shows the gap: 18 of 60 sessions with no source. Short.io’s catch-all drew 234. No email since November 5. Smile Pass: no new leads for 5 weeks.",
        client: {
          role: "What we are monitoring",
          text: "We are confirming the website’s visit tracking after the October 19 fix, so website figures are shown without a comparison this week.",
        },
      },
      {
        role: "Next action",
        internalOnly: true,
        text: "Keep Instagram posting through December; no feed post or reel went out after December 7. Confirm the GA4 tag with Aren and Johana. Send the Smile Pass intro offer email before the offer ends December 31, after removing bounced addresses, and check that leads from the $79 ad reach WordPress. Check booking referrers in Short.io.",
        client: {
          role: "What we are doing next",
          text: "We will keep building on doctor-led content.",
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
    weeks: ["Nov 9", "Nov 16", "Nov 23", "Nov 30", "Dec 7"],
    cols: [
      { label: "This week", sub: "Dec 7 – 13" },
      { label: "Previous week", sub: "Nov 30 – Dec 6" },
    ],
    rows: [
      { group: "Google search", k: "Clicks", note: "The most of the 5 weeks shown. Tuesday, December 8, led with 13.", cells: [{ v: "49", c: "+14" }, { v: "35" }], trend: [42, 33, 27, 35, 49], fmt: "int" },
      { group: "Google search", k: "Times the site appeared", note: "The most of the 5 weeks shown.", cells: [{ v: "2,791", c: "+13%" }, { v: "2,471" }], trend: [1535, 1942, 2235, 2471, 2791], fmt: "int" },
      { group: "Google search", k: "Click rate", note: "Clicks rose faster than appearances. Mobile searches clicked through at 2.04%.", cells: [{ v: "1.76%", c: "+0.34 points" }, { v: "1.42%" }], trend: [2.74, 1.70, 1.21, 1.42, 1.76], fmt: "pct" },
      { group: "Google search", k: "Searches by name", note: "Click rate on searches for the practice or a doctor: 15 clicks from 96 appearances, against 6 from 67 the week before. The most of the 5 weeks shown. “nyc dental smiles” drew 6 and “nyc dental smiles lenox hill” 5.", cells: [{ v: "15.6%", c: "+6.6 points" }, { v: "9.0%" }], trend: [6.1, 12.9, 10.9, 9.0, 15.6], fmt: "pct1" },
      { group: "Google search", k: "Doctor page click rate", note: "All doctor pages: 16 clicks from 251 appearances, up from 13 from 251. Dr. Chesner’s page led with 7.", cells: [{ v: "6.4%", c: "+1.2 points" }, { v: "5.2%" }], trend: [5.8, 4.0, 7.0, 5.2, 6.4], fmt: "pct1" },
      { group: "Booking links", k: "Booking link clicks", note: "Upper East Side 18, Lenox Hill 15, all locations 8, Murray Hill 7, Plaza District 7. From December 7, the Google Business Profiles for Plaza District and Murray Hill also link to their booking links; most of the rise came from Lenox Hill and Upper East Side.", cells: [{ v: "55", c: "+77%" }, { v: "31" }], trend: [102, 75, 116, 31, 55], fmt: "int" },
      { group: "Instagram", k: "Followers", note: "Account total at the end of each week.", cells: [{ v: "817", c: "+6" }, { v: "811" }], trend: [801, 804, 807, 811, 817], fmt: "int" },
      { group: "Instagram", k: "Views", note: "Account total, including views of earlier posts. 2 pieces went out this week, both on December 7, against 3 the week before; the veterans giveaway post drew 605.", cells: [{ v: "1,949", c: "−34%" }, { v: "2,964" }], trend: [2596, 2926, 2480, 2964, 1949], fmt: "int" },
      { group: "Instagram", k: "Reach per day", note: "Average accounts reached each day, with 2 pieces this week against 3. The veterans giveaway post reached 287 accounts.", cells: [{ v: "127", c: "−37%" }, { v: "201" }], trend: [141, 210, 120, 201, 127], fmt: "int" },
      { group: "Instagram", k: "Interactions", note: "Likes, comments, saves and shares on posts and reels: 7 on the veterans giveaway post and 6 on Dr. Elchami’s reel; 5 of the 13 were shares.", cells: [{ v: "13", c: "−11" }, { v: "24" }], trend: [27, 138, 61, 24, 13], fmt: "int" },
      { group: "Instagram", k: "Engagement rate", note: "Interactions divided by reach. Dr. Elchami’s reel drew 4.6%.", cells: [{ v: "1.46%", c: "−0.25 points" }, { v: "1.71%" }], trend: [2.74, 9.43, 7.26, 1.71, 1.46], fmt: "pct" },
      { group: "Facebook", k: "Views", note: "Account total, Metricool; a single post swings it at this scale.", cells: [{ v: "184", c: "−22%" }, { v: "235" }], trend: [158, 191, 119, 235, 184], fmt: "int" },
      { group: "Facebook", k: "Page visits", note: "The week before was the most of the 5 weeks. Reported for completeness; at this scale the figures move on single posts.", cells: [{ v: "14", c: "−14" }, { v: "28" }], trend: [15, 8, 4, 28, 14], fmt: "int" },
    ] as { group: string; k: string; note?: string; cells: { v: string; c?: string }[]; trend: number[]; fmt: "int" | "pct" | "pct1" }[],
    after: "Website figures are being confirmed after the October 19 tracking fix and appear in Supporting detail.",
  },

  /* -------------------------------------------- THE PERIOD LINE (signature) */
  periodLine: {
    title: "Clicks from Google rose to 7 a day, with 13 on December 8",
    note:
      "Clicks from Google search each day across both weeks. Shown in place of new website visitors while the website’s visit tracking is confirmed.",
    noteClient:
      "Clicks from Google search each day across both weeks.",
    /* Search Console daily clicks, both weeks read December 14. */
    series: [
      { d: "Nov 30", v: 7 }, { d: "Dec 1", v: 9 }, { d: "Dec 2", v: 6 },
      { d: "Dec 3", v: 6 }, { d: "Dec 4", v: 3 }, { d: "Dec 5", v: 2 },
      { d: "Dec 6", v: 2 }, { d: "Dec 7", v: 8 }, { d: "Dec 8", v: 13 },
      { d: "Dec 9", v: 9 }, { d: "Dec 10", v: 6 }, { d: "Dec 11", v: 5 },
      { d: "Dec 12", v: 7 }, { d: "Dec 13", v: 1 },
    ],
    /* Index of the last day of the previous week (Dec 6). */
    splitAt: 6,
    shade: null as { through: number; label: string } | null,
    markers: [] as { i: number; label: string }[],
    /* derived: 35 ÷ 7 = 5.0; 49 ÷ 7 = 7.0 */
    bands: [
      { label: "November 30 – December 6", value: "5 a day", detail: "Previous week" },
      { label: "December 7 – 13", value: "7 a day", detail: "This week" },
    ],
    read: {
      title: "Reading this fairly:",
      body: "Both weeks are 7 days. Clicks rose to 49 from 35, and appearances in Google rose to 2,791 from 2,471. Tuesday, December 8, was the strongest day with 13. Google may still add to the last days of the week.",
    },
  },

  /* ----------------------------------------------------------- WHAT WORKED */
  worked: {
    ledeClient: "A post extending the veterans smile makeover giveaway through December 31 was the week’s most-viewed piece, with 605 views and 287 accounts reached. Dr. Elchami’s reel on trust drew 186 views and 6 interactions.",
    /* Internal build only. */
    lede: "The December 7 veterans giveaway post led: 605 views, 287 accounts reached and 7 interactions (4 likes, 3 shares), 2.4%. Dr. Elchami’s December 7 reel drew 186 views, 130 reach and 6 interactions (4 likes, 2 shares), 4.6%, with 19% of its 34 seconds watched on average. Nothing else went out on the feed this week. Reach per day fell to 127 from 201, and interactions to 13 from 24.",
    lead: {
      kind: "Post",
      title: "Our gratitude for those who have served extends far beyond Veterans Day.",
      date: "December 7",
      url: "https://www.instagram.com/p/DgqSmvYJGhl/",
      stats: [
        { v: "605", l: "views" },
        { v: "287", l: "accounts reached" },
        { v: "7", l: "interactions" },
        { v: "2.4%", l: "engagement rate" },
      ],
      why:
        "605 views and 287 accounts reached, the most of the week, with 7 interactions: 4 likes and 3 shares. NYC Dental Smiles and DDS PC extended the veterans smile makeover giveaway: 1 veteran will receive a complimentary smile restoration, including a full upper-arch reconstruction with dental implants. Nominations are open through December 31, and the recipient will be announced January 6, 2027. The nomination links drew 5 clicks this week.",
      repeatable:
        "Dr. Elchami’s December 7 reel on trust and patient-centered care drew 186 views and 6 interactions, 2 of them shares, a 4.6% engagement rate on 130 accounts reached.",
    },
    gallery: [
      {
        title: "Our gratitude for those who have served extends far beyond Veterans Day.", format: "Post", date: "Dec 7",
        url: "https://www.instagram.com/p/DgqSmvYJGhl/",
        views: "605", reach: "287", er: "2.4%", lead: true,
      },
      {
        title: "Great dentistry begins with trust.", format: "Reel", date: "Dec 7",
        url: "https://www.instagram.com/reel/Dgp7PAOTLt5/",
        views: "186", reach: "130", er: "4.6%", lead: false,
      },
    ],
    galleryNote:
      "The feed pieces from December 7 to 13, ranked by views. Engagement is interactions divided by reach.",
    channel: {
      title: "Clicks from Google reached 49, and searches by name clicked through more often",
      body:
        "Clicks from Google rose to 49 from 35, the most of the 5 weeks shown, and the site appeared 2,791 times. Searches for the practice or a doctor clicked through at 15.6%, against 9.0%. Doctor pages drew 16 clicks, up from 13, led by Dr. Chesner’s page with 7 from 76 appearances.",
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
      title: "Instagram ran 2 pieces, both on December 7",
      body:
        "The veterans giveaway post and Dr. Elchami’s reel went out on Monday, and no feed post or reel followed for the rest of the week. Reach per day fell to 127 from 201, views to 1,949 from 2,964, interactions to 13 from 24 and engagement rate to 1.46%, the lowest of the 5 weeks. Accounts engaged 23 against 45. 4 Stories drew 158 impressions against 657 from 6, average reach 40 against 103.",
      so:
        "Check the December calendar with the social lead so posts run through the week, and read it against next Monday.",
    },
    {
      tag: "note",
      title: "Booking links rose to 55 from 31, with 2 Google profiles now linking in",
      body:
        "Upper East Side 18 from 7, Lenox Hill 15 from 7, all locations 8 from 5, Murray Hill 7 from 5, Plaza District 7 from 7. The 2 links added to the Google Business Profiles on December 7 drew 9: /murray-hill-booking 6 (from 2) and /58th-booking-weave 3 (from 3). So most of the rise came from Lenox Hill and Upper East Side, which have no Google booking link. From December 7, the Murray Hill pop-up on Dr. Farahani’s and Dr. El Chaar’s pages opens the form without the short link, so those clicks no longer count. Still below the 3 weeks before November 30, which ran 75 to 116. The link page drew 34 against 7.",
      so:
        "Check per-link referrers in Short.io to see how many booking clicks come from Google, and re-read next Monday.",
    },
    {
      tag: "issue",
      title: "Short.io’s catch-all drew 234 clicks against 3",
      body:
        "Clicks on the domain that match no link (/*) rose to 234, like the 573 of November 9 – 15, which did not repeat. They are excluded from every count.",
      so:
        "Check referrers and codes in the Short.io dashboard for a mistyped link in circulation, or automated traffic.",
    },
    {
      tag: "issue",
      title: "The GA4 fix still does not show in the data",
      body:
        "12 new visitors for the week, 10 of them direct and 7 on December 11, against 49 clicks from Google, and 18 of 60 sessions have no source (30%), against 1 and 27 of 61 the week before. No spam referral this week. The October 19 fix has not taken.",
      so:
        "Ask Aren and Johana to confirm the GA4 tag fires on every page; GA4’s Realtime report shows a visit within a minute. The client report says the fix is being confirmed.",
    },
    {
      tag: "issue",
      title: "Smile Pass drew 104 visitors as the $79 ad ran, and no new lead",
      body:
        "Smile Pass drew 104 visitors December 7 – 13 against 17 (Site Kit): Paid Social 72, Direct 18, Organic Social 9. GA4 shows 102 new visitors against 11, 85 of them December 11 to 13, and 78 paid sessions. Meta: $45.94 spent, 4,608 impressions, 76 link clicks and 44 landing page views, 42 of them from the $79/month reel; the ad set optimizes for landing page views, so Meta counts no leads. The ad’s short link, /smilepasseoy26 (created December 11), drew 91 clicks. No new membership leads for 5 weeks; leads hold at 10. No email has gone out since November 5; the Smile Pass Intro Offer ($79) email is still a draft, and the offer ends December 31.",
      so:
        "Check that the ad’s visitors can reach the lead form and that leads land in WordPress, wire lead capture to Meta and GA4, and send the offer email before December 31.",
    },
    {
      tag: "note",
      title: "3 sessions came from Figment’s previews",
      body:
        "nyc-dental-smiles-booking-73eb61kqm.vercel.app sent 2 of the 60 sessions and the Manhattan guide preview 1, kept in because NYC Dental Smiles has no own-traffic rule. The EEC report removes Figment’s own visits.",
      so:
        "Decide whether NYC Dental Smiles should remove Figment’s own visits too.",
    },
  ],
  /* --------------------------------------------------------- WHAT WE LEARNED */
  learned: [
    { f: "49", u: "clicks from Google", t: "up from 35, the most of the 5 weeks shown, with the site appearing 2,791 times." },
    { f: "15.6%", u: "click rate on searches by name", t: "15 clicks from 96 appearances on searches for the practice or a doctor, against 6 from 67." },
    { f: "16", u: "clicks to doctor pages from Google", t: "up from 13 on the same 251 appearances. Dr. Chesner’s page drew 7." },
    { f: "55", u: "booking link clicks", t: "up from 31. Upper East Side drew 18 and Lenox Hill 15." },
    { f: "605", u: "views on the veterans giveaway post", t: "the week’s most-viewed piece, with 287 accounts reached." },
    { f: "817", u: "Instagram followers", t: "up 6 this week." },
  ],
  /* ------------------------------------------------------------- NEXT MOVES */
  moves: [
    {
      action: "Keep Instagram posting through the week",
      why: "2 pieces went out, both on December 7, and reach per day fell to 127 from 201, with interactions at 13.",
      owner: "Social — Figment",
      measure: "Reach per day and interactions next week, against 127 and 13.",
    },
    {
      action: "Confirm the GA4 tag fires on every page",
      why: "The October 19 fix still does not show: 12 new visitors for the week against 49 clicks from Google, and 18 of 60 sessions with no source.",
      owner: "Web — Figment with Johana and Aren",
      measure: "GA4 visits in line with Search Console clicks.",
    },
    {
      action: "Check the Smile Pass lead path for the $79 ad",
      why: "The ad brought 44 landing page views for $45.94 (Meta) and Site Kit counts 72 paid-social visitors, but no new lead arrived. The ad set optimizes for landing page views and GA4 records no lead event, so neither can see a lead; the website holds 10, none new for 5 weeks.",
      owner: "Web — Figment",
      measure: "New leads in WordPress during the ad, and leads attributed to the ad in Meta.",
    },
    {
      action: "Send the Smile Pass intro offer email with a booking link, after removing bounced addresses",
      why: "No email has gone out since November 5. The $79 offer ends December 31, and 242 of the 3,768 Veterans Day sends bounced.",
      owner: "Email — Figment",
      measure: "Membership leads and booking link clicks from the email, and bounces under 2% of sends.",
    },
    {
      action: "Separate the Google profile clicks in the booking count",
      why: "From December 7 the Plaza District and Murray Hill Google profiles link to the booking short links, which drew 9 of the week’s 55.",
      owner: "Account — Figment",
      measure: "Booking clicks from Google profiles and from the website, by location, in next week’s report.",
    },
    {
      action: "Pull the October and November boost figures for the record",
      why: "The boosted post behind most of /nycds-website’s Facebook clicks in October and early November was never pulled from Ads Manager.",
      owner: "Account — Figment",
      measure: "Boost reach, spend and dates in the cycle ledger.",
    },
  ],
  /* ---------------------------------------------------------------- DETAIL */
  detail: {
    subtitles: {
      instagram: "December 7 – 13 · account totals from Metricool",
      search: "December 7 – 13 · Google Search Console",
      website: "December 7 – 13 · Google Analytics",
      links: "December 7 – 13 · Short.io",
    },
    instagram: {
      kv: [
        { k: "Views", v: "1,949" },
        { k: "Reach per day", v: "127" },
        { k: "Accounts engaged", v: "23" },
        { k: "Followers", v: "817" },
        { k: "Interactions", v: "13" },
      ],
      postsChart: {
        title: "The feed pieces from this week",
        note: "Ranked by views. Engagement is interactions divided by reach.",
      },
      posts: [
        { t: "Our gratitude for those who have served extends far beyond Veterans Day.", f: "Post", d: "Dec 7", v: "605", r: "287", i: "7", e: "2.4%" },
        { t: "Great dentistry begins with trust.", f: "Reel", d: "Dec 7", v: "186", r: "130", i: "6", e: "4.6%" },
      ],
      interactionsChart: {
        title: "The giveaway post drew 7 of the 13 interactions",
        note: "13 interactions: 7 on the post and 6 on the reel.",
      },
      interactions: [
        { label: "Feed posts", value: 7 },
        { label: "Reels", value: 6 },
      ],
      viewsChart: {
        title: "Views by format",
        note: "From Metricool’s format summaries. Stories are shown as impressions. These are not summed; the account total of 1,949 is measured separately.",
      },
      viewsByFormat: [
        { label: "Feed posts", value: 605 },
        { label: "Reels", value: 186 },
        { label: "Stories", value: 158 },
      ],
      storiesTitle: "Stories",
      stories:
        "Stories drew 158 impressions, with an average reach of 40.",
      note:
        "Account totals are Metricool’s account-level figures, both weeks read December 14; last week now reads 2,964 views, against 2,955 on December 7. Per-piece figures are each read the day after their week closed. Engagement rate is Metricool’s: interactions on posts and reels divided by 7 days of reach per day, 13 against 889 this week and 24 against 1,407 the week before (its December 7 reading). 4 Stories this week, against 6, with 158 impressions against 657. Metricool shows 6 followers gained and 2 lost, while the Sunday totals differ by 6. None of the week’s Instagram pieces carried paid reach.",
      clientNote:
        "Account totals come from Metricool’s account-level figures rather than a sum of individual posts. Figures for individual posts keep growing after a week ends, so each week is read the day after it closes. Engagement rate is interactions divided by reach.",
    },
    search: {
      kv: [
        { k: "Clicks", v: "49" },
        { k: "Impressions", v: "2,791" },
        { k: "Click rate", v: "1.76%" },
      ],
      impressionsChart: {
        title: "Impressions per day",
        note: "Daily appearances in Google results across the week.",
      },
      impressionsSeries: [
        { d: "Dec 7", v: 329 }, { d: "Dec 8", v: 318 }, { d: "Dec 9", v: 420 },
        { d: "Dec 10", v: 502 }, { d: "Dec 11", v: 450 }, { d: "Dec 12", v: 358 },
        { d: "Dec 13", v: 414 },
      ],
      pagesChart: {
        title: "The homepage draws the most appearances, and doctor pages click through more often",
        note: "Clicks, appearances, click rate and average position by page. The doctor pages together drew 16 clicks from 251 appearances.",
      },
      pages: [
        { p: "Homepage", c: "25", i: "1,398", r: "1.79%", pos: "53.8" },
        { p: "Dr. Michael Chesner", c: "7", i: "76", r: "9.21%", pos: "4.7" },
        { p: "Locations", c: "4", i: "200", r: "2.00%", pos: "33.1" },
        { p: "Dr. Maria Tamay", c: "3", i: "54", r: "5.56%", pos: "4.4" },
        { p: "Meet Our Dentists", c: "2", i: "489", r: "0.41%", pos: "62.7" },
        { p: "Services", c: "2", i: "146", r: "1.37%", pos: "8.7" },
        { p: "Dr. Ben Elchami", c: "2", i: "25", r: "8.00%", pos: "14.6" },
        { p: "Dr. Sherman Farahani", c: "2", i: "22", r: "9.09%", pos: "10.6" },
        { p: "Dr. Laura Koo Min Chee", c: "2", i: "14", r: "14.29%", pos: "4.1" },
        { p: "Cosmetic Dentistry", c: "0", i: "182", r: "0%", pos: "66.6" },
      ],
      devicesChart: {
        title: "Mobile clicks through at a higher rate than desktop",
        note: "Clicks, appearances, click rate and average position by device. Mobile 2.04% against 1.68%.",
      },
      devices: [
        { d: "Desktop", c: "34", i: "2,029", r: "1.68%", pos: "60.9" },
        { d: "Mobile", c: "15", i: "734", r: "2.04%", pos: "39.5" },
        { d: "Tablet", c: "0", i: "28", r: "0%", pos: "48.5" },
      ],
      queriesChart: {
        title: "Searches that name the practice or a doctor bring the clicks",
        note: "From the query export, which holds 16 of the 49 clicks and 2,148 of the appearances. Useful for share; totals come from the daily export.",
      },
      queries: [
        { q: "nyc dental smiles", c: "6", i: "12", r: "50.00%", pos: "1.2" },
        { q: "nyc dental smiles lenox hill", c: "5", i: "14", r: "35.71%", pos: "25.8" },
        { q: "michael chesner", c: "3", i: "10", r: "30.00%", pos: "3.2" },
        { q: "dr ben elchami", c: "1", i: "13", r: "7.69%", pos: "10.6" },
        { q: "sedation dentistry nyc", c: "1", i: "1", r: "100.00%", pos: "1.0" },
        { q: "dentist in new york", c: "0", i: "35", r: "0%", pos: "60.2" },
      ],
      brandSplit: {
        title: "Named and general searches",
        note: "Matched on the practice name, “nyc smiles”, Dr. El Chaar and the surnames of the doctors listed on the site. These are shares within the query sample; totals come from the daily export.",
        rows: [
          { k: "Names the practice or a doctor", c: "15", i: "96", r: "15.63%" },
          { k: "General searches", c: "1", i: "2,052", r: "0.05%" },
        ],
      },
      note:
        "Totals come from Search Console’s daily export for December 7 to 13, read December 14. November 30 – December 6 was re-read the same day: 35 clicks on 2,471 appearances. Average position is weighted by appearances, 55.1 this week against 50.7. Doctor-page click rate counts every doctor page address in both weeks.",
    },
    website: {
      kv: [
        { k: "Sessions", v: "60" },
        { k: "Desktop", v: "65%" },
        { k: "Mobile", v: "35%" },
      ],
      sourcesChart: {
        title: "Where visitors came from",
        note: "Sessions by source. Direct means someone typed the address or used a saved link. Source not recorded means the site did not record where the visit came from.",
      },
      sources: [
        { label: "Google — organic", value: 21 },
        { label: "Source not recorded", value: 18 },
        { label: "Direct", value: 14 },
        { label: "DuckDuckGo — organic", value: 1 },
        { label: "Yahoo — organic", value: 1 },
        { label: "Postcard QR code", value: 1 },
        { label: "NYC Smile Pass website", value: 1 },
        { label: "Other websites", value: 3 },
      ],
      deviceChart: {
        title: "Desktop leads",
        note: "Share of visitors by device.",
      },
      deviceSplit: [
        { label: "Desktop", pct: 65 },
        { label: "Mobile", pct: 35 },
      ] as { label: string; pct: number }[],
      landingChart: {
        title: "Where visitors landed",
        note: "Views by landing page.",
      },
      landing: [
        { label: "Homepage", value: 52 },
        { label: "Meet Our Dentists", value: 20 },
        { label: "Locations", value: 18 },
        { label: "Murray Hill booking", value: 18 },
        { label: "About", value: 11 },
      ] as { label: string; value: number }[],
      note:
        "We are confirming the site’s visit tracking after the October 19 fix, so these figures are shown without a comparison. The week recorded 12 new visitors.",
    },
    links: {
      kv: [
        { k: "Booking · all locations", v: "55" },
        { k: "Homepage and website", v: "36" },
        { k: "Veterans Day nomination", v: "5" },
        { k: "Total", v: "96" },
      ],
      destsChart: {
        title: "Clicks by link",
        note: "The practice’s short links with clicks this week.",
      },
      dests: [
        { label: "Homepage", value: 34 },
        { label: "Upper East Side — booking", value: 18 },
        { label: "Lenox Hill — booking", value: 15 },
        { label: "All locations — booking", value: 8 },
        { label: "Murray Hill — booking", value: 7 },
        { label: "Plaza District — booking", value: 7 },
        { label: "Veterans Day nomination", value: 5 },
        { label: "Main website", value: 2 },
      ],
      note:
        "96 clicks this week against 43, with every week read December 14. Booking links drew 55 against 31, the website and homepage links 36 against 10, and the Veterans Day nomination links 5 against 2. Booking links include the practice’s earlier online booking links and, from December 7, the booking links on the Plaza District and Murray Hill Google Business Profiles. The Smile Pass link is reported in the Smile Pass section.",
    },
    email: null as null | {
      window: string;
      note: string;
      table: { head: string[]; rows: string[][] };
      tableInternal: { head: string[]; rows: string[][] };
      tableChart: { title: string; note: string };
    },
    facebook: {
      subtitle: "December 7 – 13 · account totals from Metricool",
      kv: [
        { k: "Followers", v: "983" },
        { k: "Views", v: "184" },
        { k: "Page visits", v: "14" },
      ],
      note:
        "Views 184 against 235 for the week before, both read December 14. Page visits 14 against 28, which was the most of the 5 weeks. Followers 983, unchanged. At this scale the figures move on single pieces of content and are reported for completeness.",
    },
    method: [
      { q: "What the report covers", a: "December 7 to 13, 2026, 7 full days, Monday to Sunday, compared with November 30 to December 6. Both weeks are the same length, so every comparison is direct." },
      { q: "Where the Instagram totals come from", a: "Metricool’s account-level figures. Per-piece figures are used only to rank content against content." },
      { q: "How engagement rate is calculated", a: "Interactions on posts and reels divided by reach, meaning the share of people who saw something and engaged with it." },
      { q: "Why each week is read the day after it closes", a: "Figures for individual posts keep growing after a week ends. Reading each week the day after it closes means both weeks have had the same time to collect views." },
      { q: "Which reading the previous week uses", a: "Metricool account totals for November 30 to December 6 were read again on December 14, so both weeks are read the same day; per-piece interactions and engagement rate keep their December 7 reading. Search figures for that week were re-read the same day, and short link figures for every week shown were read December 14.", internalOnly: true },
      { q: "Why the search figures may change", a: "Google keeps processing search data for several days, so the most recent days of any week are the least settled." },
      { q: "How the doctor page click rate is calculated", a: "Every doctor page address, counted the same way in both weeks: 16 clicks from 251 appearances this week, 13 from 251 the week before." },
      { q: "How searches by name are counted", a: "Searches that include the practice name, “nyc smiles”, Dr. El Chaar’s name or the surname of a doctor listed on the site, within Google’s query sample. The previous week is read again on the current list; earlier weeks keep the figures already reported." },
      { q: "How short link clicks are counted", a: "Clicks on the practice’s named short links, counted the same way in every week shown. Booking links include the practice’s earlier online booking links and, from December 7, the booking links on the Plaza District and Murray Hill Google Business Profiles. Every week is read on the same day, so earlier weeks can shift slightly as Short.io finishes counting. The Smile Pass link is reported in the Smile Pass section." },
      { q: "Why website figures are not compared this week", a: "The way the site counts visits changed at the end of September. A fix was made on October 19 and is being confirmed; this week recorded 12 new visitors. Until it is confirmed, website figures are shown without a week-to-week comparison, and the daily chart shows clicks from Google instead." },
      { q: "Where the Social section is", a: "The social lead’s write-up arrives after first review. It is checked figure by figure against the Metricool export before it is added.", internalOnly: true },
      { q: "What is not in this report", a: "Story interactions are not in the Instagram export. The Smile Pass section is reported since launch, separate from the weekly figures." },
    ] as { q: string; a: string; internalOnly?: boolean; clientOnly?: boolean }[],
  },
  /* ------------------------------------------------------------ SMILE PASS
     A separate overview, not part of the weekly comparison. July 1 –
     December 13, 2026. Sources: GA4 property "NYC Dental Smiles Membership",
     Meta Ads (August export; fall campaigns, final export October 1 –
     November 10; December ad-level export, November 14 – December 13),
     Short.io,
     Metricool (organic only), Search Console, and the website's own
     membership lead list. */
  smilepass: {
    title: "NYC Smile Pass",
    dateLine: "July 1 – December 13, 2026, since launch",
    lede:
      "Smile Pass since July 1. 10 membership leads to date, none new for 5 weeks. The $79 offer ad ran this week, from December 11: $45.94 spent, 4,608 impressions, 76 link clicks and 44 landing page views (Meta). December 7 – 13 drew 104 visitors in all, against 17 (Site Kit), 102 of them new, against 11, and 85 of those arrived December 11 to 13. Paid Social brought 72, Direct 18 and Organic Social 9. The ad’s short link, /smilepasseoy26, drew 91 clicks from December 11; /nycsmilepass drew 1. Google search sent none, against 5. 2 new reels promoted the $79 introductory offer, which ends December 31; the offer email is still a draft. The October 23 Dr. Tamay reel remains the strongest Smile Pass piece, now at 3,505 views.",
    ledeClient:
      "An overview of NYC Smile Pass since July 1. The site has recorded 10 membership leads and 3,547 new visitors since launch. This week it drew 104 visitors, up from 17, as the December ad for the introductory membership rate began. The ad runs through December 31 and has brought 44 visits to the site’s landing page so far. 2 new reels promote the introductory rate, which runs through December 31. The Dr. Tamay reel remains the strongest Smile Pass post so far.",
    kv: [
      { k: "Membership leads", v: "10" },
      { k: "New website visitors", v: "3,547" },
      { k: "People reached by the August campaign", v: "62,053" },
      { k: "Profile visits from the engagement ad", v: "336" },
      { k: "Instagram followers", v: "52" },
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
      { d: "Dec 6", v: 1 }, { d: "Dec 7", v: 8 }, { d: "Dec 8", v: 2 }, { d: "Dec 9", v: 6 }, { d: "Dec 10", v: 1 }, { d: "Dec 11", v: 23 },
      { d: "Dec 12", v: 37 }, { d: "Dec 13", v: 25 },
    ],
    dailyChart: {
      title: "Visits peaked with the August campaign and rose with each campaign since",
      /* indices into `daily`: 41 = Aug 11, 60 = Aug 30 */
      band: { from: 41, to: 60, label: "August campaign" },
      note:
        "New website visitors each day since July 1. 2,067 of the 3,547 arrived between August 11 and 30, during the launch campaign. December 7 – 13 drew 102, against 11 the week before, 85 of them December 11 to 13 as the $79 offer ad ran; counting returning visitors, Site Kit shows 104 against 17. The same week, the ad’s short link drew 91 clicks and /nycsmilepass 1.",
      noteClient:
        "New website visitors each day since July 1. Most arrived during the August launch campaign and the fall campaign, which ran from October to November 9. Visits rose from December 11, while the December ad ran.",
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
      title: "The December ad, and the fall ads that ended November 9",
      table: {
        head: ["Ad", "Goal", "Spend of budget", "People reached", "Impressions", "Link click rate", "Result"],
        rows: [
          ["Smile Pass Reel 1 · $79/month (December)", "Landing page views", "$41.27", "3,030", "4,041", "1.81%", "42 landing page views, $0.98 each"],
          ["Smile Pass Reel 2 · 2027 Wellness (December)", "Landing page views", "$4.67", "524", "567", "0.53%", "2 landing page views, $2.34 each"],
          ["December total, to December 13", "", "$45.94 of $350", "", "4,608", "", "44 landing page views, $1.04 each"],
          ["Reel Engagement/Follows Fall 2026", "Instagram profile visits", "$99.93 of $100", "2,666", "4,216", "6.21%", "336 profile visits, $0.30 each"],
          ["Reel Leads Fall 2026", "Membership leads", "$399.88 of $400", "7,884", "12,198", "14.09%", "0 in Meta; 10 on the website"],
          ["Fall total", "", "$499.81 of $500", "", "16,414", "", ""],
        ],
      },
      tableClient: {
        head: ["Ad", "Goal", "People reached", "Impressions", "Link click rate", "Result"],
        rows: [
          ["December ad · first reel", "Visits to the Smile Pass website", "3,030", "4,041", "1.81%", "42 landing page views"],
          ["December ad · second reel", "Visits to the Smile Pass website", "524", "567", "0.53%", "2 landing page views"],
          ["Fall engagement ad", "Visits to the Smile Pass Instagram profile", "2,666", "4,216", "6.21%", "336 profile visits, 30 cents each"],
          ["Fall leads ad", "Membership leads", "7,884", "12,198", "14.09%", "10 membership leads to date on the website"],
        ],
      },
      note:
        "December: Meta’s ad-level export for November 14 – December 13, ad set “Smile Pass EOY Offer 2026”, both ads last edited December 11 and active to December 31 on the campaign budget ($350 in the December 11 export). $45.94 spent so far, 90% of it on Reel 1 ($79/month), which drew 42 of the 44 landing page views and 73 of the 76 link clicks (link click rate × impressions). The ad set optimizes for landing page views, so Meta counts no leads; the website recorded none this week. No quality ranking yet. The ads promote the 2 reels posted December 10 and 11. Fall: Meta’s final campaign export for October 1 – November 10; both ads ended November 9, with $499.81 of $500 spent. 80% of the spend, $399.88, went to the leads ad, which optimized for membership leads; Meta records none against it, though the website’s own list holds 10. The engagement ad drew 336 profile visits at 30 cents each. People reached is not added across ads, since the same person can see more than one.",
      noteClient:
        "The December ad promotes the introductory membership rate through December 31, using the 2 new Smile Pass reels. It is set up to bring people to the Smile Pass website, and by December 13 it had brought 44 visits to the site’s landing page, 42 of them from the first reel. 2 ads ran this fall, from October 1 to November 9: the engagement ad brought people to the Smile Pass Instagram profile, and the leads ad, which carried most of the budget, was set up to find people likely to become members; the website has recorded 10 membership leads to date. People reached is counted per ad, since the same person can see more than one.",
    },
    sources: {
      title: "Where visitors came from, by source",
      table: {
        head: ["Source", "Visits", "Share"],
        rows: [
          ["Instagram ads", "1,712", "43.8%"],
          ["Audience Network ads", "1,025", "26.2%"],
          ["Facebook ads", "551", "14.1%"],
          ["Direct", "328", "8.4%"],
          ["Google search", "140", "3.6%"],
          ["Instagram and Facebook, unpaid", "82", "2.1%"],
        ],
      },
      note:
        "July 1 – December 13, sessions by source from GA4, 3,906 in all. Paid Instagram brought 1,712, 44% of the total; Audience Network 1,025 and Facebook ads 551. Paid sources gained 78 sessions this week while the $79 ad ran: Facebook 59, Instagram 14, WhatsApp 4 and Audience Network 1. Direct rose to 328 from 308 and unpaid social to 82 from 73; Google search held at 140. Threads ads (34), Bing (8), the unassigned group (12), WhatsApp ads (4), Yahoo (2) and 8 referral visits, 5 of them from figmentcreative.com, are not shown.",
      noteClient:
        "Sessions by source since July 1. Most visits came through the paid campaigns on Instagram, Audience Network and Facebook. Direct visits and Google search follow. Sources with fewer than 50 visits are not shown.",
    },
    social: {
      title: "Smile Pass on social",
      table: {
        head: ["", "Instagram", "Facebook"],
        rows: [
          ["Followers", "52", "40"],
          ["Average reach per post", "48", "14"],
          ["Reels", "4,602 views · 291 average reach", "1,183 video views"],
          ["Strongest piece", "Oct 23 reel · 3,505 views · 2,082 reach", "—"],
        ],
      },
      note:
        "Unpaid content only, from July 10, from Metricool, read December 14. Account-level reach and views include ad delivery and are not used. Followers 52 and 40, from 51 and 40. Average reach per post 48 and 14, unchanged. 2 new reels promoted the $79 introductory offer: “NYC dental care for $79/month? Yes, really.” on December 10, 106 views, 67 reach and 7 interactions, 17% of its 47 seconds watched; “2027 is calling…” on December 11, 38 views, 24 reach and 1 interaction. No new feed posts. The 10 reels have drawn 4,602 organic views, from 4,381 for 8. The strongest piece remains the October 23 reel, “No dental insurance? Dr. Tamay has some good news for you.”: 3,505 views, 2,082 reach and 173 interactions, up from 3,447, 1,995 and 170 at the December 7 reading. Both new captions say “$79/month for your first 12 months”.",
      noteClient:
        "Unpaid posts only, from July 10. Instagram has 52 followers and Facebook 40. 2 new reels promote the introductory membership rate, which runs through December 31. The strongest post remains the October 23 reel with Dr. Tamay, now at 3,505 views and 173 interactions.",
    },
    search: {
      title: "Search",
      kv: [
        { k: "Clicks from Google", v: "50" },
        { k: "Appearances in Google", v: "699" },
        { k: "Most common search", v: "“nyc dental smiles”" },
      ],
      note:
        "July 1 – December 13, from the daily export. The query list shows 177 appearances for “nyc dental smiles” and 37 for “dental membership plan nyc”. The join page drew 3 clicks from 60 appearances. December 7 – 13 drew no clicks from 48 appearances, against 5 from 59; Site Kit shows the same 48.",
      noteClient:
        "Search presence is still early for a new site. The search that most often showed Smile Pass was the NYC Dental Smiles name, and the site has drawn 50 clicks from Google since July.",
    },
    findings: {
      title: "What we learned",
      items: [
        {
          t: "Membership leads hold at 10",
          b: "10 membership leads to date: the website’s lead list of 12 entries, less 2 repeat submissions. None new for 5 weeks; the most recent arrived November 6. The December ad brought 44 landing page views for $45.94 and Site Kit counts 72 paid-social visitors this week, but no new lead arrived; the ad set optimizes for landing page views, not leads. The fall leads ad spent $399.88 at a 14.09% link click rate but records no leads; GA4 has no lead event either, so neither can yet link a lead to an ad.",
          client: { t: "10 membership leads to date", b: "The website has recorded 10 membership leads since launch. Connecting leads to Meta and Google Analytics is the next step, so every future report can show where they come from." },
        },
        {
          t: "The engagement ad finished at 336 profile visits",
          b: "336 profile visits for $99.93, 30 cents each, by November 9. Smile Pass followers reach 52 on Instagram and hold at 40 on Facebook.",
          client: { t: "The engagement ad brought 336 profile visits", b: "The engagement ad drew 336 visits to the Smile Pass Instagram profile at 30 cents each, and the account has grown to 52 followers." },
        },
        {
          t: "Visitors rose to 104 with the December ad",
          b: "Site Kit counts 104 visitors from December 7 to 13 against 17: Paid Social 72, Direct 18 against 10, Organic Social 9. 102 were new, against 11, 85 of them December 11 to 13. The GA4 pull reads 107 sessions against 19 and 112 page views against 22; Site Kit shows the homepage at 107 page views and the join page at 5, with Special Pricing at 0. The ad’s short link, /smilepasseoy26, drew 91 clicks.",
          client: { t: "The ads reached beyond Instagram and Facebook", b: "Audience Network, Meta’s placements across other apps and sites, brought 1,025 visits during the campaigns, 26% of all visits to the site." },
        },
        {
          t: "A Dr. Tamay reel remains the strongest Smile Pass piece",
          b: "The October 23 reel: 3,505 views, 2,082 accounts reached, 173 interactions and 17 shares, up from 3,447, 1,995 and 170 at the December 7 reading. Nothing since has surpassed it.",
          client: { t: "A reel with Dr. Tamay is still the top post", b: "The October 23 reel with Dr. Tamay has now reached 2,082 people with 173 interactions." },
        },
        {
          t: "Visits since launch reached 3,547",
          b: "2,067 of the 3,547 arrived during the August campaign; the fall campaign added through October and early November, and 85 arrived December 11 to 13 as the December ad ran.",
          client: { t: "Visits keep building", b: "The site has drawn 3,547 new visitors since July. Most arrived during the August launch campaign and the fall campaign." },
        },
      ],
    },
    next: {
      title: "What we’d do next",
      items: [
        { t: "Wire membership-lead capture back to Meta and Google Analytics", b: "The website holds 10 leads the leads ad could not see. Recording each lead lets Meta find more people like them, and lets every report measure leads directly." },
        { t: "Make more doctor-led reels", b: "The Dr. Tamay reel drew the most views and reach of any Smile Pass post. More reels with the doctors will show whether the format repeats." },
        { t: "Compare leads by ad placement", b: "Audience Network brought 1,025 visits during the campaigns. Once leads are recorded, comparing them by placement will show where the budget works hardest." },
        { t: "Keep sharing Smile Pass from NYC Dental Smiles", b: "NYC Dental Smiles has 817 Instagram followers; Smile Pass has 52." },
      ],
    },
    method:
      "New visitor totals come from GA4’s daily series, July 1 – December 13, property NYC Dental Smiles Membership; visits by source cover the same dates. August campaign figures are Meta’s August export. Fall ad figures are Meta’s final campaign export for October 1 – November 10; both ads ended November 9. December ad figures are Meta’s ad-level export for November 14 – December 13; the ads were last edited December 11 and run to December 31. Short link clicks are Short.io, December 7 – 13: /nycsmilepass and the December ad’s link, /smilepasseoy26. Social figures are organic only, from July 10, from Metricool, because account totals include ad delivery. Search covers July 1 – December 13. Membership leads are the website’s own lead list, with repeat entries removed. Weekly visitors in all and by channel come from Site Kit’s weekly report for nycsmilepass.com, which reads the site’s Google Analytics.",
    methodClient:
      "Figures cover July 1 to December 13, 2026. Website figures are from Google Analytics, ad figures from Meta for October 1 to November 9 and for the December ad through December 13, social figures from Metricool and search figures from Google Search Console. Membership leads are from the website’s own records. Social figures cover unpaid posts only.",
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
  { k: "Instagram", v: "Dec 7 – 13", p: "Account-level figures from Metricool, against Nov 30 – Dec 6." },
  { k: "Facebook", v: "Dec 7 – 13", p: "Account-level figures from Metricool." },
  { k: "Search", v: "Dec 7 – 13", p: "Against Nov 30 – Dec 6. The last days of this week may still rise." },
  { k: "Website", v: "Dec 7 – 13", p: "Being confirmed after the October 19 fix. Shown without a comparison." },
  { k: "Short links", v: "Dec 7 – 13", p: "All named NYC Dental Smiles links, every week read the same day." },
  { k: "Smile Pass", v: "Jul 1 – Dec 13", p: "An overview since launch, separate from the weekly figures. Ads: Meta, Oct 1 – Nov 9 and the December ad to Dec 13." },
];
