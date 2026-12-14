import type { Metadata } from "next";
import { AI, FIG, SITE, CITED, IS_INTERNAL, NAV, has, fmt, pct, longDate, shortDate, QUESTION_LABEL, MODEL_LABEL } from "./ai-data";
import { MONO } from "../review/brand";

/* ==========================================================================
   NYC DENTAL SMILES IN CHATGPT  ·  /chatgpt
   --------------------------------------------------------------------------
   Structure and styling only. The words are in ai-data.ts, the numbers in
   ai-figures.ts (generated from the 58 weekly ChatGPT readings).

   THE FLOW follows how ChatGPT builds an answer, and the hero's path row is
   the map: the questions, what it looks up, what it reads, who it names and
   why. Then NYC Dental Smiles against what the answers reward, the patterns
   that get a practice named, and how the report is built.

   SERVER-RENDERED, NO SCRIPT, the same way as /review: no "use client", no
   hooks. Charts are HTML and CSS so their text stays full size on a phone.
   Every mark shows its figure on hover (printed values, or a tooltip where a
   value can't be printed), and every chart has a table view.

   COLOR. One series is one color: brand plum #6F5060. Where a chart singles
   out one kind (practice websites among the sites ChatGPT cites), that kind
   is plum and everything else is neutral gray, with a legend and text labels,
   so color never carries meaning alone. The "who leads" grid is a sequential
   plum ramp, #C6AEB8 / #A48797 / #7F6272 / #563E4A (dataviz validator,
   ordinal: monotone, visible steps, light end 2.07:1 on white); its numbers
   switch to white on the 2 dark steps (5.4:1 and 9.6:1). Charts sit on white
   panels. Text never takes a series color. Brand: Marcellus for titles,
   Area Normal (Figtree until the Adobe Fonts project is set) for text.
   ========================================================================== */

export const metadata: Metadata = {
  title: "NYC Dental Smiles in ChatGPT",
  description: "How ChatGPT chooses the Manhattan dentists it recommends. Prepared by Figment Creative.",
  robots: { index: false, follow: false },
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Marcellus&family=Figtree:wght@400;600;800&display=swap');

:root {
  --plum: #6F5060;
  --plum-deep: #563E4A;
  --steel: #8FA1A6;
  --ink: #1F1E21;
  --body: #3A3A3E;
  --muted: #5F6267;
  --paper: #FFFFFF;
  --wash: #F7F2F1;
  --rule: #CFD0D1;
  --rule-soft: #E7E7E8;
  --other: #C9CACC;
  --track: #EFEAEC;
  --s1: #C6AEB8;
  --s2: #A48797;
  --s3: #7F6272;
  --s4: #563E4A;
  --display: 'Marcellus', 'Iowan Old Style', Georgia, serif;
  --text: 'area-normal', 'Figtree', 'Helvetica Neue', Arial, sans-serif;
  --max: 1200px;
  --gut: clamp(20px, 5vw, 64px);
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
body { font-family: var(--text); font-size: 17px; line-height: 1.6; color: var(--body); background: var(--paper); -webkit-font-smoothing: antialiased; }
h1, h2, h3, h4 { font-family: var(--text); font-weight: 800; color: var(--ink); line-height: 1.2; text-wrap: balance; }
a { color: inherit; }
:focus-visible { outline: 2px solid var(--plum); outline-offset: 3px; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.wrap { max-width: var(--max); margin: 0 auto; padding-left: var(--gut); padding-right: var(--gut); }

/* ---------- top bar ---------- */
.top { position: sticky; top: 0; z-index: 40; background: var(--plum); color: #fff; border-bottom: 1px solid rgba(255,255,255,.16); }
.top .wrap { max-width: 1440px; padding-left: clamp(16px, 3vw, 40px); padding-right: clamp(16px, 3vw, 40px); }
.top-in { display: flex; align-items: center; gap: 20px; min-height: 68px; }
.brand { display: grid; grid-template-columns: auto auto; grid-template-rows: auto auto; column-gap: 12px; align-items: center; flex: none; color: #fff; }
.brand-a { display: contents; color: #fff; text-decoration: none; }
.brand-a img { grid-row: 1 / 3; width: 40px; height: 40px; display: block; }
.brand-a b { font-size: 11px; font-weight: 400; letter-spacing: .16em; text-transform: uppercase; white-space: nowrap; align-self: end; }
.brand-s { display: flex; gap: 12px; align-items: baseline; font-size: 13px; color: rgba(255,255,255,.9); white-space: nowrap; align-self: start; margin-top: 2px; }
.brand-s a { color: #fff; text-decoration: underline; text-decoration-color: rgba(255,255,255,.5); text-underline-offset: 3px; }
.brand-s a:hover { text-decoration-color: #fff; }
.badge { font-style: normal; padding: 0 8px; border: 1px solid rgba(255,255,255,.6); border-radius: 20px; font-size: 11px; }
.links { display: flex; align-items: center; gap: 2px; flex: 1; min-width: 0; overflow-x: auto; scrollbar-width: none; }
.links > :first-child { margin-left: auto; }
.links::-webkit-scrollbar { display: none; }
.links a { color: rgba(255,255,255,.92); text-decoration: none; font-size: 13.5px; white-space: nowrap; padding: 8px 7px; border-radius: 6px; }
.links a:hover, .links a:focus-visible { background: rgba(255,255,255,.12); color: #fff; }
.links a:focus-visible { outline: 2px solid #fff; outline-offset: 1px; }
/* the client nav has 12 links (Dec 14): one row from 1401px, its own row up to 1400px, so none is cut off.
   The internal build adds 2 more, so its nav always takes its own row. */
@media (max-width: 1440px) { .top-in { gap: 12px; } }
@media (max-width: 1400px) {
  .top-in { flex-wrap: wrap; gap: 0 16px; padding-top: 10px; }
  .links { flex-basis: 100%; justify-content: flex-start; margin: 6px 0 4px; padding-bottom: 4px; }
  .links a:first-child { padding-left: 0; margin-left: 0; }
  .links { mask-image: linear-gradient(90deg, #000 88%, transparent); -webkit-mask-image: linear-gradient(90deg, #000 88%, transparent); }
}
.top-in.nav-row { flex-wrap: wrap; gap: 0 16px; padding-top: 10px; }
.nav-row .links { flex-basis: 100%; justify-content: flex-start; margin: 6px 0 4px; padding-bottom: 4px; }
.nav-row .links a:first-child { padding-left: 0; margin-left: 0; }
@media (max-width: 560px) { .brand-a b { display: none; } }

/* ---------- hero: the headline, then the path ---------- */
.hero { position: relative; overflow: hidden; background: var(--plum); color: #fff; padding: 56px 0 60px; }
.hero-wm { position: absolute; right: -6%; top: -8%; width: min(46vw, 620px); opacity: .06; pointer-events: none; }
.hero .wrap { position: relative; }
.hero-k { font-size: 16px; font-weight: 600; color: rgba(255,255,255,.88); margin-bottom: 18px; }
.hero-h { font-family: var(--display); font-weight: 400; font-size: clamp(30px, 3.7vw, 50px); line-height: 1.18; color: #fff; max-width: 24ch; }
.hero-d { font-size: 18px; line-height: 1.6; color: rgba(255,255,255,.9); max-width: 62ch; margin-top: 20px; }
.hero-m { font-size: 14px; color: rgba(255,255,255,.8); margin-top: 14px; }
.hero-go { display: inline-block; margin-top: 16px; font-size: 15px; font-weight: 600; color: #fff; text-decoration: underline; text-decoration-color: rgba(255,255,255,.5); text-underline-offset: 4px; }
.hero-go:hover { text-decoration-color: #fff; }
.hero-gos { display: flex; gap: 8px 28px; flex-wrap: wrap; }
.hero-note { font-size: 14px; line-height: 1.6; color: rgba(255,255,255,.92); margin-top: 18px; padding: 12px 14px; border-left: 2px solid rgba(255,255,255,.5); background: rgba(0,0,0,.14); max-width: 76ch; }
.path-t { font-size: 16px; font-weight: 600; color: rgba(255,255,255,.88); margin-top: 52px; }
.path { list-style: none; position: relative; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); margin-top: 20px; }
.path::before { content: ""; position: absolute; left: 7px; right: 0; top: 7px; border-top: 1px solid rgba(255,255,255,.42); }
.path li { position: relative; padding: 32px 24px 0 0; }
.path li::before { content: ""; position: absolute; left: 0; top: 0; width: 15px; height: 15px; border-radius: 50%; background: var(--plum); border: 2px solid #fff; }
.path a { display: block; color: #fff; text-decoration: none; border-radius: 6px; }
.path a:hover .p-l { text-decoration: underline; text-decoration-color: rgba(255,255,255,.6); text-underline-offset: 3px; }
.path a:focus-visible { outline: 2px solid #fff; outline-offset: 6px; }
.p-step { display: block; font-family: var(--display); font-size: 20px; line-height: 1.2; color: #fff; }
.p-v { display: block; font-size: clamp(32px, 3.4vw, 48px); font-weight: 800; line-height: 1.04; letter-spacing: -.015em; margin-top: 10px; font-variant-numeric: proportional-nums lining-nums; }
.p-l { display: block; font-size: 15px; font-weight: 600; margin-top: 6px; max-width: 22ch; }
.p-s { display: block; font-size: 13.5px; line-height: 1.45; color: rgba(255,255,255,.82); margin-top: 4px; max-width: 24ch; }
@media (max-width: 900px) {
  .hero { padding: 36px 0 40px; }
  .path-t { margin-top: 34px; }
  .path { grid-template-columns: 1fr; gap: 22px; margin-top: 18px; }
  .path::before { left: 7px; top: 8px; bottom: 8px; right: auto; border-top: none; border-left: 1px solid rgba(255,255,255,.42); }
  .path li { padding: 0 0 0 34px; }
  .path li::before { top: 4px; }
  .p-v { margin-top: 4px; font-size: 32px; }
}

/* ---------- chapters ---------- */
.ch { padding: 88px 0; scroll-margin-top: 84px; }
.ch-wash { background: var(--wash); }
.ch-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 64px; align-items: start; }
.ch-text { position: sticky; top: 104px; }
.ch-k { display: flex; align-items: baseline; gap: 14px; font-family: var(--display); font-weight: 400; font-size: 22px; color: var(--plum); margin-bottom: 18px; }
.ch-n { font-size: 15px; font-family: var(--text); font-weight: 600; color: var(--plum); border: 1px solid #9B7D8B; border-radius: 30px; padding: 1px 10px; position: relative; top: -2px; }
.ch-t { font-family: var(--display); font-weight: 400; font-size: clamp(26px, 2.5vw, 34px); line-height: 1.24; color: var(--ink); max-width: 22ch; }
.ch-b { font-size: 17px; line-height: 1.7; margin-top: 16px; max-width: 54ch; }
.ch-pts { list-style: none; display: grid; gap: 8px; margin-top: 16px; max-width: 54ch; }
.ch-pts li { position: relative; padding-left: 20px; font-size: 16px; line-height: 1.55; color: var(--body); }
.ch-pts li::before { content: ""; position: absolute; left: 3px; top: .62em; width: 6px; height: 6px; border-radius: 50%; background: var(--plum); }
.ch-int { padding: 18px 20px; border-left: 3px solid var(--plum); background: rgba(111,80,96,.06); }
.ch-int h4 { font-family: var(--display); font-weight: 400; font-size: 18px; color: var(--plum); margin-bottom: 6px; }
.ch-int p { font-size: 14.5px; line-height: 1.65; padding: 5px 0; }
.ch-figs { display: grid; gap: 22px; min-width: 0; }
.ch-wide { margin-top: 56px; }
@media (max-width: 980px) {
  .ch { padding: 60px 0; scroll-margin-top: 124px; }
  .ch-grid { grid-template-columns: 1fr; gap: 36px; }
  .ch-text { position: static; }
  .ch-wide { margin-top: 36px; }
}

/* figures beside the takeaway: plain rows, no boxes */
.st { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 28px; margin-top: 30px; max-width: 520px; }
.st-i { padding: 14px 0 16px; border-top: 1px solid var(--rule); }
.st dt { font-size: 14px; color: var(--muted); line-height: 1.4; }
.st-v { font-size: 30px; font-weight: 800; line-height: 1.12; color: var(--ink); font-variant-numeric: proportional-nums lining-nums; letter-spacing: -.01em; margin-top: 4px; }
.st-c { font-size: 14px; color: var(--body); margin-top: 2px; line-height: 1.4; }

/* ---------- shared chart frame ---------- */
.card { background: var(--paper); border: 1px solid var(--rule-soft); border-radius: 10px; padding: 24px 24px 16px; min-width: 0; }
.fh { display: flex; justify-content: space-between; align-items: baseline; gap: 6px 16px; flex-wrap: wrap; margin-bottom: 18px; }
.fh b { font-size: 17px; font-weight: 800; color: var(--ink); }
.fh span { font-size: 14px; color: var(--muted); }
.fn { font-size: 14px; color: var(--muted); margin-top: 14px; line-height: 1.55; }
.key { display: flex; gap: 6px 22px; flex-wrap: wrap; font-size: 14px; color: var(--body); margin: -6px 0 16px; }
.key span { display: inline-flex; align-items: center; gap: 8px; }
.key i { width: 12px; height: 12px; border-radius: 3px; display: inline-block; }
.key i.o { box-shadow: inset 0 0 0 1px var(--rule); }
@media (max-width: 560px) { .card { padding: 18px 14px 14px; } }

/* hover tooltips for marks whose value isn't printed */
[data-t] { position: relative; }
[data-t]:hover::after, [data-t]:focus-visible::after { content: attr(data-t); position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%); z-index: 6; pointer-events: none; background: var(--ink); color: #fff; font-family: var(--text); font-size: 12.5px; font-weight: 400; line-height: 1.3; padding: 6px 9px; border-radius: 6px; white-space: nowrap; }
[data-t].tl:hover::after { left: 0; transform: none; }
[data-t].tr:hover::after { left: auto; right: 0; transform: none; }

/* table views */
.tv { margin-top: 12px; font-size: 14px; }
.tv summary { cursor: pointer; color: var(--plum); }
.tv-w { overflow-x: auto; }
.tv table { margin-top: 10px; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.tv td, .tv th { padding: 5px 16px 5px 0; border-bottom: 1px solid var(--rule-soft); text-align: right; font-weight: 400; white-space: nowrap; }
.tv td:first-child, .tv th:first-child { text-align: left; }
.tv th { color: var(--muted); }

/* ---------- ranked bars ---------- */
.rb-r { display: grid; grid-template-columns: 180px minmax(0, 1fr) 96px; gap: 14px; align-items: center; padding: 6px 0; }
.rb-k { font-size: 15px; color: var(--ink); line-height: 1.3; overflow-wrap: anywhere; }
.rb-k small { display: block; font-size: 12.5px; color: var(--muted); }
.rb-t { height: 18px; }
.rb-t i { display: block; height: 100%; min-width: 3px; background: var(--plum); border-radius: 0 4px 4px 0; }
.rb-r.o .rb-t i { background: var(--other); }
.rb-r:hover .rb-t i { box-shadow: 0 0 0 2px var(--paper), 0 0 0 3px var(--ink); }
.rb-v { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.rb-v b { font-size: 16px; font-weight: 800; color: var(--ink); }
.rb-v small { font-size: 13px; color: var(--muted); margin-left: 6px; }
.rb-wide .rb-r { grid-template-columns: minmax(150px, 230px) minmax(0, 1fr) 80px; }
@media (max-width: 560px) { .rb-r, .rb-wide .rb-r { grid-template-columns: 1fr auto; gap: 4px 12px; } .rb-t { grid-column: 1 / -1; grid-row: 2; height: 14px; } }

/* ---------- 01 what each question brings back ---------- */
.qp-hd, .qp-r { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) 76px 76px; gap: 16px; align-items: center; }
.qp-hd { font-size: 13px; color: var(--muted); line-height: 1.3; padding-bottom: 10px; border-bottom: 1px solid var(--rule); align-items: end; }
.qp-hd span:nth-child(n+3) { text-align: right; }
.qp-r { padding: 14px 0; border-bottom: 1px solid var(--rule-soft); }
.qp-r:last-of-type { border-bottom: 0; }
.qp-q b { display: block; font-size: 15px; font-weight: 800; color: var(--ink); line-height: 1.3; }
.qp-q small { display: block; font-size: 13px; color: var(--muted); line-height: 1.4; margin-top: 2px; }
.qp-b { display: grid; grid-template-columns: minmax(0, 1fr) 58px; gap: 10px; align-items: center; }
.qp-t { height: 14px; background: var(--track); border-radius: 0 4px 4px 0; }
.qp-t i { display: block; height: 100%; background: var(--plum); border-radius: 0 4px 4px 0; }
.qp-b:hover .qp-t i { box-shadow: 0 0 0 2px var(--paper), 0 0 0 3px var(--ink); }
.qp-v { font-size: 14px; color: var(--muted); text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
.qp-v b { font-size: 16px; color: var(--ink); font-weight: 800; }
.qp-n { text-align: right; font-size: 17px; font-weight: 800; color: var(--ink); font-variant-numeric: tabular-nums; }
.qp-l { display: none; }
/* sources per answer: hover or focus the figure for the sites behind it */
.qp-src { position: relative; }
.qp-pop { font: inherit; color: inherit; cursor: help; border-bottom: 2px dotted var(--plum); padding-bottom: 1px; }
.qp-pop:focus-visible { outline: 2px solid var(--plum); outline-offset: 3px; border-radius: 2px; }
.qp-card { display: none; position: absolute; right: 0; top: calc(100% + 10px); z-index: 20; width: min(320px, 84vw); text-align: left; background: var(--paper); border: 1px solid var(--rule); border-radius: 10px; box-shadow: 0 12px 32px rgba(31,30,33,.16); padding: 14px 16px 12px; font-weight: 400; }
.qp-card::before { content: ""; position: absolute; right: 22px; top: -7px; width: 12px; height: 12px; background: var(--paper); border-left: 1px solid var(--rule); border-top: 1px solid var(--rule); transform: rotate(45deg); }
.qp-card::after { content: ""; position: absolute; left: 0; right: 0; top: -12px; height: 12px; }
.qp-src:hover .qp-card, .qp-src:focus-within .qp-card { display: block; }
.qp-card > b { display: block; font-size: 14px; font-weight: 800; color: var(--ink); line-height: 1.3; }
.qp-card > span { display: block; font-size: 12.5px; color: var(--muted); line-height: 1.4; margin-top: 2px; }
.qp-card ol { list-style: none; margin-top: 10px; }
.qp-card li { display: grid; grid-template-columns: 10px minmax(0, 1fr) auto; gap: 2px 8px; align-items: baseline; padding: 6px 0; border-top: 1px solid var(--rule-soft); }
.qp-card li i { width: 10px; height: 10px; border-radius: 3px; background: var(--other); align-self: center; }
.qp-card li i.pr { background: var(--plum); }
.qp-card li b { font-size: 14px; font-weight: 600; color: var(--ink); overflow-wrap: anywhere; }
.qp-card li em { font-style: normal; font-size: 13px; color: var(--body); white-space: nowrap; font-variant-numeric: tabular-nums; }
.qp-card li small { grid-column: 2 / -1; font-size: 12px; color: var(--muted); line-height: 1.3; }
.qp-card p { font-size: 12.5px; color: var(--muted); line-height: 1.4; margin-top: 8px; }
@media (max-width: 640px) {
  .qp-hd { display: none; }
  .qp-r { grid-template-columns: 1fr 1fr; gap: 8px 16px; }
  .qp-q, .qp-b { grid-column: 1 / -1; }
  .qp-n { text-align: left; font-size: 15px; }
  .qp-l { display: block; font-size: 12.5px; font-weight: 400; color: var(--muted); }
  .qp-card::before { display: none; }
}

/* 2 answers, side by side */
.ex-h { font-size: 17px; font-weight: 800; color: var(--ink); margin: 8px 0 -8px; }
.ex { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.ex-c { background: var(--paper); border: 1px solid var(--rule-soft); border-radius: 10px; padding: 22px 22px 18px; }
.ex-tag { display: inline-block; font-size: 12px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--plum); border: 1px solid #9B7D8B; border-radius: 20px; padding: 1px 9px; }
.ex-q { font-family: var(--display); font-weight: 400; font-size: 19px; line-height: 1.3; color: var(--ink); margin-top: 12px; }
.ex-i { font-size: 13.5px; color: var(--muted); margin-top: 6px; }
.ex-l { list-style: none; margin-top: 12px; }
.ex-l li { padding: 10px 0; border-top: 1px solid var(--rule-soft); }
.ex-l b { font-size: 15px; color: var(--ink); }
.ex-l span { font-size: 13.5px; color: var(--muted); }
.ex-l p { font-size: 14.5px; line-height: 1.5; margin-top: 2px; }
.ex-o { list-style: none; margin-top: 12px; counter-reset: ex; }
.ex-o li { counter-increment: ex; display: grid; grid-template-columns: 26px 1fr; gap: 10px; padding: 9px 0; border-top: 1px solid var(--rule-soft); font-size: 14.5px; line-height: 1.5; color: var(--ink); }
.ex-o li::before { content: counter(ex); width: 22px; height: 22px; border-radius: 50%; background: var(--wash); color: var(--plum); font-size: 12.5px; font-weight: 800; display: grid; place-items: center; margin-top: 1px; }
@media (max-width: 700px) { .ex { grid-template-columns: 1fr; } }

/* ---------- 02 the searches it repeated ---------- */
.sq { list-style: none; }
.sq li { display: grid; grid-template-columns: minmax(0, 1fr) 120px 34px; gap: 14px; align-items: center; padding: 8px 0; border-top: 1px solid var(--rule-soft); }
.sq li:first-child { border-top: 0; }
.sq q { font-size: 14.5px; color: var(--ink); line-height: 1.4; quotes: "\\201C" "\\201D"; }
.sq i { display: block; height: 12px; background: var(--plum); border-radius: 0 4px 4px 0; }
.sq b { text-align: right; font-size: 15px; color: var(--ink); font-variant-numeric: tabular-nums; }
@media (max-width: 560px) { .sq li { grid-template-columns: minmax(0, 1fr) 34px; } .sq li span { grid-column: 1 / -1; grid-row: 2; } }

/* ---------- 04 who leads each question: a sequential grid ---------- */
.hm table { width: 100%; border-collapse: separate; border-spacing: 3px; table-layout: fixed; }
.hm th { font-size: 12.5px; color: var(--muted); font-weight: 400; text-align: center; line-height: 1.25; padding: 0 2px 6px; vertical-align: bottom; }
.hm th.hm-n { text-align: left; width: 36%; }
.hm th.hm-a { text-align: right; width: 13%; }
.hm td { height: 34px; }
.hm .hm-k { font-size: 14px; color: var(--ink); line-height: 1.25; padding-right: 6px; }
.hm td.hm-c { text-align: center; font-size: 14px; font-weight: 600; font-variant-numeric: tabular-nums; border-radius: 4px; cursor: default; }
.hm td.hm-c:hover { box-shadow: 0 0 0 2px var(--paper), 0 0 0 3px var(--ink); }
.hm td.hm-t { text-align: right; font-size: 15px; font-weight: 800; color: var(--ink); font-variant-numeric: tabular-nums; }
.s0 { background: var(--paper); box-shadow: inset 0 0 0 1px var(--rule-soft); color: var(--muted); font-weight: 400 !important; }
.s1 { background: var(--s1); color: var(--ink); }
.s2 { background: var(--s2); color: var(--ink); }
.s3 { background: var(--s3); color: #fff; }
.s4 { background: var(--s4); color: #fff; }
.hm .sh { display: none; }
@media (max-width: 640px) { .hm .lo { display: none; } .hm .sh { display: inline; } .hm th { font-size: 11.5px; padding: 0 0 6px; } .hm th.hm-n { width: 34%; } .hm .hm-k { font-size: 13px; } }

/* ---------- 04 week by week: presence strips ---------- */
.ps-w { overflow-x: auto; padding-top: 34px; margin-top: -34px; }
.ps { min-width: 760px; }
.ps-r, .ps-x { display: grid; grid-template-columns: 210px minmax(0, 1fr) 84px; gap: 16px; align-items: center; }
.ps-r { padding: 4px 0; }
.ps-k { font-size: 14.5px; color: var(--ink); line-height: 1.25; }
.ps-k small { display: block; font-size: 12px; color: var(--muted); }
.ps-c { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 2px; }
.ps-c i { display: block; height: 20px; border-radius: 2px; background: var(--track); }
.ps-c i.on { background: var(--plum); }
.ps-c i:hover { box-shadow: 0 0 0 1px var(--paper), 0 0 0 2px var(--ink); z-index: 2; }
.ps-v { text-align: right; font-size: 13px; color: var(--muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ps-v b { font-size: 16px; color: var(--ink); font-weight: 800; }
.ps-x { margin-top: 4px; }
.ps-x div { position: relative; height: 20px; }
@media (max-width: 640px) {
  .ps-w { overflow: visible; }
  .ps { min-width: 0; }
  .ps-r { grid-template-columns: minmax(0, 1fr) auto; gap: 4px 12px; padding: 6px 0; }
  .ps-c { grid-column: 1 / -1; grid-row: 2; gap: 1px; }
  .ps-c i { height: 14px; border-radius: 1px; }
  .ps-x { grid-template-columns: 1fr; }
  .ps-x > span { display: none; }
}
.ps-x div span { position: absolute; top: 0; font-size: 12px; color: var(--muted); white-space: nowrap; border-left: 1px solid var(--rule); padding: 4px 0 0 5px; line-height: 1; }

/* ---------- 04 how often practices are named: columns ---------- */
.cc-p { position: relative; height: 200px; margin: 30px 0 0 40px; }
.cc-g { position: absolute; left: 0; right: 0; border-top: 1px solid var(--rule-soft); }
.cc-g.base { border-top-color: var(--rule); }
.cc-g i { position: absolute; right: calc(100% + 8px); top: 0; transform: translateY(-50%); font-style: normal; font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }
.cc-cols { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); }
.cc-c { position: relative; height: 100%; display: flex; align-items: flex-end; justify-content: center; }
.cc-c b { display: block; width: min(56px, 56%); height: var(--h); background: var(--plum); border-radius: 4px 4px 0 0; }
.cc-c:hover b { box-shadow: 0 0 0 2px var(--paper), 0 0 0 3px var(--ink); }
.cc-c span { position: absolute; bottom: calc(var(--h) + 6px); font-size: 15px; font-weight: 800; color: var(--ink); font-variant-numeric: tabular-nums; white-space: nowrap; }
.cc-x { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); margin: 8px 0 0 40px; font-size: 13px; color: var(--muted); text-align: center; }
.cc-xt { margin: 6px 0 0 40px; font-size: 13px; color: var(--muted); text-align: center; }
.gv-p { height: 150px; margin-left: 28px; }
.gv-p .cc-c b { width: min(26px, 62%); }
.gv-p .cc-c.z span { color: var(--muted); font-weight: 600; }
.gv-p .cc-c:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; border-radius: 4px; }
.gv-p .cc-c.gl:hover::after, .gv-p .cc-c.gl:focus-visible::after { left: 0; transform: none; }
.gv-p .cc-c.gr:hover::after, .gv-p .cc-c.gr:focus-visible::after { left: auto; right: 0; transform: none; }
.gv-x { margin-left: 28px; font-size: 12px; }
.gv-n { margin: 12px 0 0; font-size: 13.5px; line-height: 1.5; color: var(--muted); }
.gv-h { font-size: 15px; font-weight: 800; color: var(--ink); margin: 26px 0 8px; padding-top: 18px; border-top: 1px solid var(--rule-soft); }
@media (max-width: 560px) { .gv-x span { font-size: 0; } .gv-x span::first-letter { font-size: 12px; } }

/* ---------- 05 in its words ---------- */
.qt { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.qt-g { background: var(--paper); border: 1px solid var(--rule-soft); border-radius: 10px; padding: 22px; }
.qt-w { font-size: 15px; font-weight: 800; color: var(--ink); }
.qt-c { font-size: 13.5px; color: var(--muted); }
.qt-g blockquote { font-family: var(--display); font-size: 20px; line-height: 1.35; color: var(--ink); margin-top: 14px; padding-left: 16px; border-left: 2px solid var(--plum); }
@media (max-width: 700px) { .qt { grid-template-columns: 1fr; } }

/* ---------- 06 what ChatGPT rewards, and what NYC Dental Smiles has ---------- */
.al { background: var(--paper); border: 1px solid var(--rule-soft); border-radius: 10px; }
.al-h { padding: 22px 24px 14px; font-size: 17px; font-weight: 800; color: var(--ink); }
.al-hd { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; padding: 0 24px 10px; border-bottom: 1px solid var(--rule); font-size: 13px; color: var(--muted); }
.al-r { padding: 18px 24px; border-bottom: 1px solid var(--rule-soft); }
.al-t { font-family: var(--display); font-weight: 400; font-size: 20px; color: var(--ink); line-height: 1.25; margin-bottom: 10px; }
.al-g { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.al-s { font-size: 14.5px; line-height: 1.6; color: var(--body); }
.al-y { font-size: 14.5px; line-height: 1.6; color: var(--ink); padding-left: 14px; border-left: 3px solid var(--plum); }
.al-l { display: none; font-size: 12.5px; color: var(--muted); margin-bottom: 2px; }
.al-src { padding: 14px 24px 18px; font-size: 13.5px; color: var(--muted); }
@media (max-width: 640px) { .al-hd { display: none; } .al-g { grid-template-columns: 1fr; gap: 10px; } .al-l { display: block; } .al-r, .al-h, .al-src { padding-left: 16px; padding-right: 16px; } }

/* ---------- breakout: the work on the site ---------- */
.bk { scroll-margin-top: 84px; }
.bk-top { position: relative; overflow: hidden; background: var(--plum-deep); color: #fff; padding: 64px 0 56px; }
.bk-top .hero-wm { opacity: .05; }
.bk-top .wrap { position: relative; }
.bk-k { display: inline-block; font-size: 12px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; border: 1px solid rgba(255,255,255,.55); border-radius: 20px; padding: 2px 12px; }
.bk-t { font-family: var(--display); font-weight: 400; font-size: clamp(30px, 3.4vw, 46px); line-height: 1.18; color: #fff; margin-top: 18px; max-width: 22ch; }
.bk-l { font-size: 18px; line-height: 1.6; color: rgba(255,255,255,.88); max-width: 62ch; margin-top: 14px; }
.bk-f { list-style: none; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0 28px; margin-top: 40px; }
.bk-f li { border-top: 1px solid rgba(255,255,255,.35); padding-top: 14px; }
.bk-f b { display: block; font-size: clamp(30px, 3vw, 42px); font-weight: 800; line-height: 1.05; letter-spacing: -.015em; font-variant-numeric: proportional-nums lining-nums; }
.bk-f span { display: block; font-size: 15px; font-weight: 600; margin-top: 6px; }
.bk-f small { display: block; font-size: 13.5px; line-height: 1.4; color: rgba(255,255,255,.8); margin-top: 3px; }
.bk-body { background: var(--wash); padding: 56px 0 80px; }
.bk-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 32px; align-items: start; }
.bk-col { display: grid; gap: 22px; min-width: 0; }
.bk-int { margin-top: 32px; }
.bk-int ol { padding-left: 20px; }
.bk-int li { font-size: 14.5px; line-height: 1.65; padding: 5px 0; }
.bk-int li b { color: var(--ink); }
.au { border-collapse: collapse; margin-top: 14px; width: 100%; font-size: 14px; }
.au th, .au td { text-align: left; vertical-align: top; padding: 8px 14px 8px 0; border-bottom: 1px solid var(--rule-soft); line-height: 1.5; }
.au th { font-weight: 400; color: var(--muted); font-size: 13px; }
.au td:nth-child(2) { font-weight: 800; color: var(--ink); white-space: nowrap; }
@media (max-width: 980px) { .bk-grid { grid-template-columns: 1fr; } }
@media (max-width: 900px) { .bk-top { padding: 44px 0 40px; } .bk-f { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 20px; } }

/* ---------- breakout: the practice websites ChatGPT cites ---------- */
.cb-stack { display: grid; gap: 22px; }
.cp-q { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0 20px; margin-top: 18px; }
.cp-q h4 { grid-column: 1 / -1; font-size: 15px; font-weight: 800; color: var(--ink); margin-bottom: 8px; }
.cp-q div { border-top: 2px solid var(--plum); padding-top: 8px; }
.cp-q small { display: block; font-size: 13px; color: var(--muted); line-height: 1.35; }
.cp-q b { display: block; font-size: 26px; font-weight: 800; color: var(--ink); line-height: 1.15; margin-top: 4px; font-variant-numeric: proportional-nums lining-nums; }
.cp-q span { display: block; font-size: 13.5px; color: var(--body); line-height: 1.35; }
@media (max-width: 700px) { .cp-q { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 16px; } }
.cl-hd, .cl-r { display: grid; grid-template-columns: minmax(0, 1.15fr) 96px minmax(0, 1fr) minmax(0, 1.7fr) 58px 92px; gap: 16px; align-items: start; }
.cl-hd { font-size: 13px; color: var(--muted); line-height: 1.3; padding-bottom: 10px; border-bottom: 1px solid var(--rule); align-items: end; }
.cl-r { padding: 13px 0; border-bottom: 1px solid var(--rule-soft); }
.cl-r:last-of-type { border-bottom: 0; }
.cl-s b { display: block; font-size: 15px; font-weight: 800; color: var(--ink); line-height: 1.3; }
.cl-s small { display: block; font-size: 12.5px; color: var(--muted); overflow-wrap: anywhere; }
.cl-w { display: grid; grid-template-columns: 30px minmax(0, 1fr); gap: 8px; align-items: center; padding-top: 2px; }
.cl-w b { font-size: 16px; font-weight: 800; color: var(--ink); text-align: right; font-variant-numeric: tabular-nums; }
.cl-w span { height: 10px; background: var(--track); border-radius: 0 3px 3px 0; }
.cl-w i { display: block; height: 100%; background: var(--plum); border-radius: 0 3px 3px 0; }
.cl-p code { font-family: var(--text); font-size: 13.5px; color: var(--ink); overflow-wrap: anywhere; }
.cl-p small { display: block; font-size: 12.5px; color: var(--muted); margin-top: 2px; }
.cl-f { font-size: 13.5px; line-height: 1.5; color: var(--body); }
.cl-y { font-size: 13.5px; font-weight: 600; color: var(--ink); }
.cl-y.no { font-weight: 400; color: var(--muted); }
.cl-l { display: none; font-size: 12.5px; color: var(--muted); font-weight: 400; margin-right: 6px; }
@media (max-width: 900px) {
  .cl-hd { display: none; }
  .cl-r { grid-template-columns: minmax(0, 1fr) 120px; gap: 6px 14px; }
  .cl-p, .cl-f { grid-column: 1 / -1; }
  .cl-y { grid-column: auto; }
  .cl-l { display: inline; }
}
.cm { list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 4px 28px; }
.cm li { border-top: 2px solid var(--plum); padding: 14px 0 16px; }
.cm-v { display: block; font-size: 26px; font-weight: 800; color: var(--ink); line-height: 1.1; font-variant-numeric: proportional-nums lining-nums; }
.cm-vl { display: block; font-size: 13.5px; color: var(--muted); line-height: 1.4; margin-top: 2px; }
.cm h4, .cn h4 { font-size: 16px; font-weight: 800; color: var(--ink); margin-top: 10px; line-height: 1.3; }
.cm p, .cn p { font-size: 14.5px; line-height: 1.6; margin-top: 4px; }
.cn { list-style: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 28px; }
@media (max-width: 700px) { .cn { grid-template-columns: 1fr; } }
.cn li { border-top: 1px solid var(--rule); padding: 12px 0 14px; }
.cn h4 { margin-top: 0; }
.cc-r { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr) 120px; gap: 16px; align-items: start; padding: 12px 0; border-bottom: 1px solid var(--rule-soft); }
.cc-r.hd { font-size: 13px; color: var(--muted); padding-top: 0; border-bottom-color: var(--rule); }
.cc-r:last-of-type { border-bottom: 0; }
.cc-t { font-size: 14.5px; font-weight: 600; color: var(--ink); line-height: 1.4; }
.cc-h { font-size: 14px; line-height: 1.5; color: var(--body); }
.pill { display: inline-block; font-size: 12.5px; font-weight: 600; line-height: 1.2; padding: 4px 10px; border-radius: 20px; border: 1px solid var(--plum); white-space: nowrap; }
.pill.on { background: var(--plum); color: #fff; }
.pill.next { background: var(--paper); color: var(--plum); }
.cc-key { display: flex; gap: 8px 20px; flex-wrap: wrap; font-size: 13.5px; color: var(--muted); margin-top: 14px; align-items: center; }
@media (max-width: 700px) { .cc-r { grid-template-columns: minmax(0, 1fr) auto; gap: 4px 12px; } .cc-r.hd { display: none; } .cc-h { grid-column: 1 / -1; grid-row: 2; } }
.bl { list-style: none; counter-reset: bl; }
.bl li { counter-increment: bl; display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 4px 14px; padding: 16px 0; border-top: 1px solid var(--rule-soft); }
.bl li:first-child { border-top: 0; padding-top: 4px; }
.bl li::before { content: counter(bl, decimal-leading-zero); grid-row: 1 / span 4; font-size: 15px; font-weight: 600; color: var(--plum); border: 1px solid #9B7D8B; border-radius: 30px; height: 28px; display: grid; place-items: center; margin-top: 1px; }
.bl h4 { font-size: 17px; font-weight: 800; color: var(--ink); line-height: 1.3; }
.bl p { font-size: 15px; line-height: 1.6; }
.bl .why { font-size: 14px; color: var(--muted); }
.bl .why b, .bl .needs b { font-weight: 600; color: var(--ink); }
.bl .needs { font-size: 14px; color: var(--body); padding: 6px 10px; border-left: 2px solid var(--plum); background: rgba(111,80,96,.06); margin-top: 4px; }
.cb-lede { font-size: 15.5px; line-height: 1.6; color: var(--body); margin: -6px 0 10px; max-width: 70ch; }

/* the record */
.tl-m { font-family: var(--display); font-weight: 400; font-size: 20px; color: var(--plum); margin: 22px 0 4px; }
.tl-m:first-of-type { margin-top: 0; }
.tl { list-style: none; border-left: 2px solid var(--rule); margin-left: 6px; }
.tl li { position: relative; padding: 9px 0 11px 22px; }
.tl li::before { content: ""; position: absolute; left: -7px; top: 15px; width: 12px; height: 12px; border-radius: 50%; background: var(--paper); border: 2px solid var(--plum); }
.tl li.int::before { border-style: dashed; border-color: var(--muted); }
.tl-h { display: flex; gap: 6px 10px; align-items: baseline; flex-wrap: wrap; }
.tl-d { font-size: 13px; font-weight: 600; color: var(--muted); min-width: 46px; font-variant-numeric: tabular-nums; }
.tl-t { font-size: 15.5px; font-weight: 800; color: var(--ink); line-height: 1.35; }
.tl-g { font-size: 11px; letter-spacing: .05em; text-transform: uppercase; color: var(--plum); border: 1px solid #9B7D8B; border-radius: 20px; padding: 0 8px; white-space: nowrap; }
.tl-x { font-size: 11px; letter-spacing: .05em; text-transform: uppercase; color: var(--muted); border: 1px dashed var(--muted); border-radius: 20px; padding: 0 8px; }
.tl-b { font-size: 14.5px; line-height: 1.55; margin-top: 3px; }

/* what the site can do, and what it can't: practice websites against every other kind of site */
.rc { margin-bottom: 32px; }
.rc-l { font-size: 16px; line-height: 1.6; max-width: 70ch; margin: 4px 0 20px; }
.rc-bar { display: flex; gap: 2px; height: 22px; }
.rc-bar i { display: block; height: 100%; background: var(--other); }
.rc-bar i:first-child { background: var(--plum); border-radius: 4px 0 0 4px; }
.rc-bar i:last-child { border-radius: 0 4px 4px 0; }
.rc-cap { display: flex; gap: 2px; margin-top: 10px; }
.rc-cap div { min-width: 0; font-size: 13.5px; line-height: 1.4; color: var(--muted); }
.rc-cap b { display: block; font-size: 15px; color: var(--ink); }
.rc-cap b span { font-weight: 800; margin-right: 6px; font-variant-numeric: proportional-nums lining-nums; }
.rc-p { list-style: none; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 28px; padding: 0; }
.rc-p li { border-top: 2px solid var(--plum); padding-top: 12px; }
.rc-p b { display: block; font-size: 30px; font-weight: 800; line-height: 1.1; color: var(--ink); font-variant-numeric: proportional-nums lining-nums; }
.rc-p strong { display: block; font-size: 15px; font-weight: 600; margin-top: 4px; }
.rc-p p { font-size: 14.5px; line-height: 1.55; margin-top: 6px; }
.rc-n { font-size: 16px; line-height: 1.6; max-width: 75ch; margin-top: 24px; padding: 14px 18px; background: var(--wash); border-left: 3px solid var(--plum); border-radius: 0 8px 8px 0; }
@media (max-width: 900px) { .rc-p { grid-template-columns: 1fr; gap: 16px; } }

/* where the site stands */
.sg { list-style: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.sg li { background: var(--paper); border: 1px solid var(--rule-soft); border-radius: 10px; padding: 14px 16px 14px 48px; position: relative; }
.sg li::before { content: ""; position: absolute; left: 16px; top: 17px; width: 20px; height: 20px; border-radius: 50%; background: var(--plum) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.6 6.3l2.2 2.2 4.6-5' fill='none' stroke='white' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 12px no-repeat; }
.sg-t { display: block; font-size: 13.5px; color: var(--muted); line-height: 1.35; }
.sg-v { display: block; font-size: 26px; font-weight: 800; color: var(--ink); line-height: 1.15; font-variant-numeric: proportional-nums lining-nums; margin-top: 2px; }
.sg-b { display: block; font-size: 14px; line-height: 1.5; margin-top: 4px; }
@media (max-width: 560px) { .sg { grid-template-columns: 1fr; } }

/* service pages, then and now */
.sw .rb-t { position: relative; }
.sw-ref { position: absolute; top: -5px; bottom: -5px; width: 0; border-left: 2px dashed var(--ink); }
.sw-key { display: flex; gap: 10px; align-items: center; font-size: 13.5px; color: var(--muted); margin-top: 12px; line-height: 1.4; }
.sw-key i { flex: none; width: 0; height: 16px; border-left: 2px dashed var(--ink); }

/* ---------- the flow chart ---------- */
.sec.fl-sec { padding-bottom: 64px; border-bottom: 1px solid var(--rule-soft); }
.fl-fig { margin: 0; }
.fl-svg { display: block; width: 100%; height: auto; max-width: 1120px; font-family: var(--text); overflow: visible; }
.fl-n rect, .fl-n polygon { stroke-width: 1.5; }
.fl-ask rect { fill: var(--wash); stroke: var(--s1); }
.fl-gpt rect { fill: var(--plum); stroke: var(--plum); }
.fl-dec polygon { fill: var(--plum-deep); stroke: var(--plum-deep); }
.fl-out rect { fill: var(--ink); stroke: var(--ink); }
.fl-tx { height: 100%; display: flex; flex-direction: column; justify-content: center; gap: 4px; font-size: 13px; line-height: 1.35; color: #fff; }
.fl-tx b { font-size: 15px; font-weight: 600; line-height: 1.25; }
.fl-tx span { color: rgba(255,255,255,.86); }
.fl-ask .fl-tx { color: var(--ink); text-align: center; }
.fl-ask .fl-tx span { color: var(--muted); }
.fl-out .fl-tx { text-align: center; }
.fl-dtx { text-align: center; align-items: center; }
.fl-dtx b { font-size: 14px; }
.fl-web > rect:first-child { fill: var(--paper); stroke: var(--rule); stroke-width: 1; }
.fl-wt { font-size: 13.5px; font-weight: 600; fill: var(--ink); }
.fl-at { font-size: 12.5px; font-weight: 600; fill: var(--plum); }
.fl-act { fill: none; stroke: var(--plum); stroke-width: 1.5; stroke-dasharray: 5 4; }
.fl-site rect { fill: var(--paper); stroke: var(--other); stroke-width: 1.5; }
.fl-pr rect { stroke: var(--plum); stroke-width: 2.5; }
.fl-stx { height: 100%; display: flex; flex-direction: column; justify-content: space-between; font-size: 12.5px; line-height: 1.3; color: var(--body); }
.fl-stx b { font-size: 20px; font-weight: 800; color: var(--ink); }
.fl-pr .fl-stx b { color: var(--plum); }
.fl-e path { fill: none; stroke: #8E8A90; stroke-width: 1.5; }
.fl-ah { fill: #8E8A90; }
.fl-el text { font-size: 12.5px; fill: var(--muted); }
.fl-el .fl-b { font-weight: 600; fill: var(--ink); }
.fl-lt { font-size: 13px; font-weight: 600; fill: var(--ink); }
.fl-k text { font-size: 12.5px; fill: var(--body); }
.fl-r-ask rect { fill: var(--wash); stroke: var(--s1); stroke-width: 1.5; }
.fl-r-gpt rect { fill: var(--plum); }
.fl-r-dec polygon { fill: var(--plum-deep); }
.fl-r-web rect { fill: var(--paper); stroke: var(--other); stroke-width: 1.5; }
.fl-r-out rect { fill: var(--ink); }
.fl-r-act rect { fill: none; stroke: var(--plum); stroke-width: 1.5; stroke-dasharray: 4 3; }
.fl-tv { margin-top: 18px; }
.fl-l { list-style: none; display: grid; gap: 10px; margin-top: 12px; max-width: 72ch; }
.fl-li { display: grid; gap: 4px; padding: 12px 14px 13px 16px; border-left: 5px solid var(--other); background: var(--paper); border-radius: 0 8px 8px 0; font-size: 15px; line-height: 1.55; color: var(--body); box-shadow: inset 0 0 0 1px var(--rule-soft); }
.fl-li b { color: var(--ink); font-weight: 600; font-size: 16px; }
.fl-tag { font-size: 12.5px; font-weight: 600; letter-spacing: .02em; color: var(--muted); }
.fl-li.fl-r-ask { border-left-color: var(--s1); background: var(--wash); }
.fl-li.fl-r-gpt { border-left-color: var(--plum); }
.fl-li.fl-r-dec { border-left-color: var(--plum-deep); }
.fl-li.fl-r-out { border-left-color: var(--ink); }
.fl-li.fl-r-web { border-left-color: var(--other); }
.fl-m { display: none; }
/* motion and hover cards */
.fl-stage { position: relative; }
.fl-h { cursor: help; outline: none; }
.fl-svg .fl-ring { fill: none; stroke: var(--ink); stroke-width: 2; opacity: 0; }
.fl-svg .fl-pg { fill: none; stroke: var(--plum); stroke-width: 2; opacity: 0; transform-box: fill-box; transform-origin: center; }
.fl-h:is(:hover, :focus-visible) .fl-ring { opacity: 1; }
.fl-svg .fl-tr { fill: none; stroke: var(--plum); stroke-width: 3; stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; }
.fl-tok { opacity: 0; }
.fl-tok-h { fill: var(--plum); opacity: .2; }
.fl-tok-c { fill: #fff; stroke: var(--plum); stroke-width: 3; }
.fl-card { display: none; position: absolute; z-index: 20; width: 320px; pointer-events: none; text-align: left; background: var(--paper); border: 1px solid var(--rule); border-radius: 10px; box-shadow: 0 12px 32px rgba(31,30,33,.16); padding: 14px 16px 12px; }
.fl-ct { transform: translateX(-50%); }
.fl-rt { transform: translateX(-100%); }
.fl-rb { transform: translate(-100%, -100%); }
.fl-lm { transform: translateY(-50%); }
.fl-rm { transform: translate(-100%, -50%); }
.fl-wide { width: 360px; }
.fl-card > b { display: block; font-size: 14.5px; font-weight: 800; color: var(--ink); line-height: 1.3; }
.fl-card > span { display: block; font-size: 12.5px; color: var(--muted); line-height: 1.4; margin-top: 2px; }
.fl-cg { margin-top: 10px; }
.fl-gh { display: block; font-size: 12px; font-weight: 600; color: var(--plum); margin-bottom: 2px; }
.fl-card ol { list-style: none; }
.fl-card li { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 5px 0; border-top: 1px solid var(--rule-soft); font-size: 13.5px; line-height: 1.35; color: var(--ink); }
.fl-card li span { overflow-wrap: break-word; min-width: 0; }
.fl-card li em { font-style: normal; font-size: 12.5px; color: var(--muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
.fl-card > p { margin-top: 8px; font-size: 12.5px; color: var(--muted); line-height: 1.4; }
.fl-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin-top: 12px; min-height: 32px; }
.fl-cb { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
.fl-pp { display: inline-flex; align-items: center; gap: 8px; flex: none; height: 32px; padding: 0 13px 0 11px; border: 1px solid var(--rule); border-radius: 16px; font-size: 13px; font-weight: 600; color: var(--ink); cursor: pointer; user-select: none; }
.fl-pp:hover { border-color: var(--plum); }
.fl-cb:focus-visible + .fl-pp { outline: 2px solid var(--plum); outline-offset: 2px; }
.fl-pp i { width: 10px; height: 11px; border-left: 3.5px solid var(--plum); border-right: 3.5px solid var(--plum); box-sizing: border-box; }
.fl-cb:checked + .fl-pp i { width: 0; height: 0; border: 0; border-left: 10px solid var(--plum); border-top: 6px solid transparent; border-bottom: 6px solid transparent; }
.fl-pp-b, .fl-cb:checked + .fl-pp .fl-pp-a { display: none; }
.fl-cb:checked + .fl-pp .fl-pp-b { display: inline; }
.fl-modes { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.fl-ml { font-size: 13px; color: var(--muted); margin: 0 2px 0 6px; }
.fl-pb { position: relative; display: inline-flex; align-items: center; gap: 7px; height: 32px; padding: 0 13px; border: 1px solid #CFD0D1; border-radius: 16px; font-size: 13px; font-weight: 600; color: #3A3A3E; cursor: pointer; user-select: none; }
.fl-pb:hover { border-color: var(--plum); }
.fl-pb b { display: inline-grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: var(--wash); color: var(--plum); font-size: 11.5px; font-weight: 700; }
.fl-mr { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
.fl-pb:has(.fl-mr:checked) { background: var(--plum); border-color: var(--plum); color: #fff; }
.fl-pb:has(.fl-mr:checked) b { background: rgba(255,255,255,.2); color: #fff; }
.fl-pb:has(.fl-mr:focus-visible) { outline: 2px solid var(--plum); outline-offset: 2px; }
.fl-tip { display: none; position: absolute; left: 0; bottom: calc(100% + 10px); z-index: 25; width: 320px; pointer-events: none; text-align: left; white-space: normal; background: var(--paper); border: 1px solid var(--rule); border-radius: 10px; box-shadow: 0 12px 32px rgba(31,30,33,.16); padding: 14px 16px 12px; font-weight: 400; color: var(--body); }
.fl-tip-r { left: auto; right: 0; }
.fl-pb:hover .fl-tip, .fl-pb:has(.fl-mr:focus-visible) .fl-tip { display: block; }
.fl-tip strong { display: block; font-size: 14.5px; font-weight: 800; color: var(--ink); line-height: 1.3; }
.fl-tip > span { display: block; margin-top: 4px; font-size: 13.5px; line-height: 1.45; color: var(--body); }
.fl-tip em { display: block; margin: 10px 0 2px; font-style: normal; font-size: 12px; font-weight: 600; color: var(--plum); }
.fl-tip i { display: block; font-style: normal; padding: 5px 0; border-top: 1px solid var(--rule-soft); font-size: 13.5px; line-height: 1.35; color: var(--ink); }
.fl-tip small { display: block; margin-top: 8px; font-size: 12.5px; line-height: 1.4; color: var(--muted); }
.fl-caps { display: grid; margin-top: 10px; min-height: 20px; }
.fl-cap { grid-area: 1 / 1; font-size: 14px; line-height: 1.4; color: var(--muted); opacity: 0; }
.fl-cap b { font-weight: 600; color: var(--ink); margin-right: 4px; }
.fl-cap0 { opacity: 1; }
@media (max-width: 900px) {
  .fl-desk, .fl-tv { display: none; }
  .fl-m { display: block; }
  .fl-l { margin-top: 0; }
}

/* ---------- full-width sections ---------- */
.sec { padding: 80px 0; scroll-margin-top: 84px; }
.sec-wash { background: var(--wash); }
.sec-head { max-width: 62ch; margin-bottom: 36px; }
.sec-t { font-family: var(--display); font-weight: 400; font-size: clamp(28px, 3vw, 40px); color: var(--ink); margin-bottom: 12px; }
.sec-lede { font-size: 18px; line-height: 1.6; color: var(--body); }
@media (max-width: 980px) { .sec { padding: 60px 0; scroll-margin-top: 124px; } }

/* what gets a practice named */
.lr { list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 8px 28px; }
.lr li { border-top: 2px solid var(--plum); padding: 16px 0 20px; }
.lr-n { font-size: 14px; font-weight: 600; color: var(--plum); }
.lr-t { font-family: var(--display); font-weight: 400; font-size: 21px; line-height: 1.25; color: var(--ink); margin-top: 10px; }
.lr-v { font-size: 30px; font-weight: 800; line-height: 1.1; color: var(--ink); margin-top: 16px; font-variant-numeric: proportional-nums lining-nums; letter-spacing: -.01em; }
.lr-vl { font-size: 13.5px; color: var(--muted); line-height: 1.4; }
.lr-pts { list-style: none; display: grid; gap: 7px; margin-top: 14px; }
.lr .lr-pts li { border-top: 0; padding: 0 0 0 16px; position: relative; font-size: 15px; line-height: 1.5; }
.lr-pts li::before { content: ""; position: absolute; left: 1px; top: .6em; width: 6px; height: 6px; border-radius: 50%; background: var(--plum); }
@media (min-width: 901px) { .lr-t { min-height: 2.5em; } .lr-vl { min-height: 2.8em; } }

/* notes lists */
.att { max-width: 80ch; }
.att-i { padding: 22px 0; border-bottom: 1px solid var(--rule); }
.att-t { font-size: 19px; margin-bottom: 6px; }
.att-b { font-size: 15.5px; line-height: 1.7; }

/* about */
.dt { border-top: 1px solid var(--rule); max-width: 960px; }
.dt details { border-bottom: 1px solid var(--rule); }
.dt summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 20px 0; font-family: var(--display); font-size: 22px; color: var(--plum); }
.dt summary::-webkit-details-marker { display: none; }
.dt summary::after { content: "+"; font-family: var(--text); font-size: 24px; color: var(--steel); line-height: 1; }
.dt details[open] summary::after { content: "\\2013"; }
.dt-p { padding: 4px 0 34px; }
.kvt { border-collapse: collapse; max-width: 820px; }
.kvt td { padding: 10px 24px 10px 0; border-bottom: 1px solid var(--rule-soft); vertical-align: top; font-size: 15px; line-height: 1.6; }
.kvt td:first-child { color: var(--ink); font-weight: 600; white-space: nowrap; }
.faq { padding: 14px 0; border-bottom: 1px solid var(--rule-soft); max-width: 70ch; }
.faq h3 { font-size: 16px; color: var(--ink); margin-bottom: 4px; }
.faq p { font-size: 15px; line-height: 1.65; color: var(--muted); }
.wt-w { overflow-x: auto; max-height: 560px; overflow-y: auto; border-bottom: 1px solid var(--rule-soft); }
.wt { border-collapse: collapse; font-variant-numeric: tabular-nums; min-width: 100%; }
.wt th { position: sticky; top: 0; background: var(--paper); font-weight: 400; font-size: 13px; color: var(--muted); text-align: right; padding: 8px 0 8px 18px; border-bottom: 1px solid var(--rule); white-space: nowrap; }
.wt td { padding: 6px 0 6px 18px; border-bottom: 1px solid var(--rule-soft); text-align: right; font-size: 14px; color: var(--ink); white-space: nowrap; }
.wt th:first-child, .wt td:first-child, .wt th:nth-child(2), .wt td:nth-child(2) { text-align: left; }
.wt th:first-child, .wt td:first-child { padding-left: 0; }
@media (max-width: 640px) { .kvt td:first-child { white-space: normal; } }

.foot { background: var(--plum); color: rgba(255,255,255,.88); padding: 36px 0; font-size: 14px; }
.foot-in { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
.foot img { width: 44px; height: 44px; display: block; opacity: .9; }

@media print {
  .qp-card, .fl-card, .fl-bar, .fl-caps, .fl-tip { display: none !important; }
  .fl-a { animation: none !important; }
  .qp-pop { border-bottom: 0; }
  .top, .links, .tv, .hero-wm, .hero-go { display: none; }
  .bk-top { background: #fff; color: var(--ink); } .bk-t, .bk-f b { color: var(--plum); } .bk-l, .bk-f small { color: var(--muted); } .bk-k { border-color: var(--plum); color: var(--plum); }
  .tl li, .sg li, .rc-p li, .cl-r, .cm li, .cn li, .cc-r, .bl li { break-inside: avoid; }
  .cl-w span, .cl-w i, .pill { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .rc-bar i, .key i { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  details::details-content { content-visibility: visible; }
  [data-t]::after { display: none !important; }
  .hero, .foot { background: #fff; color: var(--ink); }
  .hero-h, .p-step, .p-v, .p-l { color: var(--plum); }
  .hero-k, .hero-d, .hero-m, .path-t, .p-s, .foot { color: var(--muted); }
  .path::before, .path li::before { border-color: var(--plum); }
  .ch-text { position: static; }
  .rb-t i, .qp-t, .qp-t i, .hm td, .ps-c i, .cc-c b, .key i, .sq i { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .ch, .sec { padding: 32px 0; }
  .card, .ex-c, .qt-g, .al-r, .lr li { break-inside: avoid; }
  .dt details > *:not(summary) { display: block; }
  .wt-w { max-height: none; overflow: visible; }
  .foot img { filter: brightness(0) saturate(100%) invert(33%) sepia(12%) saturate(900%) hue-rotate(275deg); }
}
`;

/* ---------- pieces ---------- */
type Card = { k: string; v: string; c: string };

function Figures({ cards }: { cards: readonly Card[] }) {
  if (!cards.length) return null;
  return (
    <dl className="st">
      {cards.map((c) => (
        <div className="st-i" key={c.k}>
          <dt>{c.k}</dt>
          <dd className="st-v">{c.v}</dd>
          <dd className="st-c">{c.c}</dd>
        </div>
      ))}
    </dl>
  );
}

function Head({ title, sub }: { title: string; sub: string }) {
  return <div className="fh"><b>{title}</b><span>{sub}</span></div>;
}

function Key({ items }: { items: { label: string; color: string; outline?: boolean }[] }) {
  return (
    <div className="key" aria-hidden="true">
      {items.map((k) => <span key={k.label}><i className={k.outline ? "o" : undefined} style={{ background: k.color }} />{k.label}</span>)}
    </div>
  );
}

function TableView({ label, head, rows }: { label: string; head: string[]; rows: (string | number)[][] }) {
  return (
    <details className="tv">
      <summary>Show as a table</summary>
      <div className="tv-w">
        <table>
          <caption className="sr">{label}</caption>
          <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{typeof c === "number" ? fmt(c) : c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </details>
  );
}

type Bar = { k: string; sub?: string; v: number; main: string; small?: string; other?: boolean };

function RankBars({ rows, max, wide }: { rows: Bar[]; max: number; wide?: boolean }) {
  return (
    <div className={wide ? "rb-wide" : undefined}>
      {rows.map((r) => (
        <div className={`rb-r${r.other ? " o" : ""}`} key={r.k}>
          <span className="rb-k">{r.k}{r.sub ? <small>{r.sub}</small> : null}</span>
          <span className="rb-t" aria-hidden="true"><i style={{ width: `${((r.v / max) * 100).toFixed(2)}%` }} /></span>
          <span className="rb-v"><b>{r.main}</b>{r.small ? <small>{r.small}</small> : null}</span>
        </div>
      ))}
    </div>
  );
}

function Chapter({ id, n, title, h, b, pts, cards, wash, figs, wide }: { id: string; n: string; title: string; h?: string; b: string; pts?: readonly string[]; cards: readonly Card[]; wash?: boolean; figs: React.ReactNode; wide?: React.ReactNode }) {
  return (
    <section id={id} className={`ch${wash ? " ch-wash" : ""}`} aria-labelledby={`${id}-t`}>
      <div className="wrap ch-grid">
        <div className="ch-text">
          <h2 className="ch-k" id={`${id}-t`}><span className="ch-n">{n}</span> {title}</h2>
          {h ? <h3 className="ch-t">{h}</h3> : null}
          <p className="ch-b">{b}</p>
          {pts ? <ul className="ch-pts" role="list">{pts.map((x, i) => <li key={i}>{x}</li>)}</ul> : null}
          <Figures cards={cards} />
        </div>
        <div className="ch-figs">{figs}</div>
      </div>
      {wide ? <div className="wrap ch-wide">{wide}</div> : null}
    </section>
  );
}

/* ---------- the flow chart under the hero ---------- */
/* A CRM-style flow chart (Walter, Dec 11): boxes colored by who acts, diamonds for ChatGPT's
   decisions, labeled arrows with how often each path was taken. SVG on wide screens, with the
   text in foreignObject so it wraps; an HTML list of the same steps on phones and as the
   "Show as a list" view. Words and figures come from AI.flow.
   MOTION (Dec 11), CSS only: the chart plays 3 paths in turn. A token runs along the arrows,
   each arrow draws in plum behind it, and each step lights as the token reaches it. The
   timeline is computed below from the same coordinates the chart is drawn with, so the token,
   the trails and the lit steps stay together. Hovering or focusing a step stops the motion and
   opens that step's card; Pause is a checkbox; reduced motion and print get the still chart. */
type Pt = [number, number];
const FW = 1120, FH = 600;
const FL = {
  ask: { x: 0, y: 285, w: 200, h: 90 },
  d1: { cx: 300, cy: 330, hw: 88, hh: 62 },
  search: { x: 470, y: 280, w: 180, h: 100 },
  d2: { cx: 780, cy: 330, hw: 88, hh: 62 },
  names: { x: 940, y: 236, w: 180, h: 188 },
  check: { x: 690, y: 472, w: 180, h: 120 },
  answer: { x: 940, y: 480, w: 180, h: 104 },
  web: { x: 440, y: 16, w: 680, h: 134 },
};
const SITE_W = (FL.web.w - 24 - 4 * 8) / 5, SITE_Y = FL.web.y + 30, SITE_H = FL.web.h - 38;
const siteX = (i: number) => FL.web.x + 12 + i * (SITE_W + 8);
const SITE_IDS = AI.flow.sites.map((s) => s.id);

/* where each hover card opens: a point in chart units, and which corner of the card sits on it */
const CARD_AT: Record<string, { x: number; y: number; a: "lt" | "ct" | "rt" | "rb" | "lm" | "rm" }> = {
  ask: { x: 214, y: 330, a: "lm" },
  d1: { x: 394, y: 330, a: "lm" },
  search: { x: 656, y: 330, a: "lm" },
  ...Object.fromEntries(SITE_IDS.map((id, i) => [id, i === SITE_IDS.length - 1 ? { x: FW, y: 158, a: "rt" as const } : { x: siteX(i) + SITE_W / 2, y: 158, a: "ct" as const }])),
  d2: { x: 686, y: 330, a: "rm" },
  names: { x: 930, y: 330, a: "rm" },
  check: { x: 676, y: 592, a: "rb" },
  answer: { x: FW, y: 468, a: "rb" },
};

/* the timeline: the runs asked for, then a rest. The token is hidden while a step works, and
   runs each arrow as a leg; the trail on that arrow draws over exactly the same time. Built 4
   times: all 3 paths in turn (the default), and each path on its own for the Play buttons. */
const motionFor = (runs: number[]) => {
  const V = 260; /* chart units per second, before the slow-down below */
  const S = 1.7; /* Walter, Dec 11: slower, so each step can be read. Stretches every time below. */
  const T: Record<string, [number, string][]> = {};
  const add = (id: string, t: number, css: string) => { (T[id] ||= []).push([t * S, css]); };
  const len = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const at = (p: Pt) => `transform:translate(${p[0]}px,${p[1]}px)`;
  const leg = (tok: string, t0: number, pts: Pt[]) => {
    const total = pts.slice(1).reduce((n, p, i) => n + len(pts[i], p), 0);
    const dur = Math.min(Math.max(total / V, 0.3), 1.4);
    let acc = 0;
    add(tok, t0, at(pts[0]));
    pts.slice(1).forEach((p, i) => { acc += len(pts[i], p); add(tok, t0 + (dur * acc) / total, at(p)); });
    add(`${tok}-o`, t0, "opacity:0");
    add(`${tok}-o`, t0 + 0.07, "opacity:1");
    add(`${tok}-o`, t0 + dur - 0.07, "opacity:1");
    add(`${tok}-o`, t0 + dur, "opacity:0");
    return t0 + dur;
  };
  const trail = (id: string, a: number, b: number, end: number) => {
    add(`tr-${id}`, a, "stroke-dashoffset:1;opacity:1");
    add(`tr-${id}`, b, "stroke-dashoffset:0;opacity:1");
    add(`tr-${id}`, end, "stroke-dashoffset:0;opacity:1");
    add(`tr-${id}`, end + 0.5, "stroke-dashoffset:0;opacity:0");
    add(`tr-${id}`, end + 0.52, "stroke-dashoffset:1;opacity:0");
  };
  let lit = new Set<string>();
  const light = (id: string, t: number, end: number) => {
    add(`pg-${id}`, t - 0.01, "opacity:0;transform:scale(1)");
    add(`pg-${id}`, t, "opacity:.9;transform:scale(1)");
    add(`pg-${id}`, t + 0.7, "opacity:0;transform:scale(1.14)");
    add(`pg-${id}`, t + 0.72, "opacity:0;transform:scale(1)");
    if (lit.has(id)) return;
    lit.add(id);
    add(`rg-${id}`, t, "opacity:0");
    add(`rg-${id}`, t + 0.15, "opacity:1");
    add(`rg-${id}`, t + 0.6, "opacity:.7");
    add(`rg-${id}`, end, "opacity:.7");
    add(`rg-${id}`, end + 0.5, "opacity:0");
  };
  const LB_BASE: Record<string, string> = { yes1: "#1F1E21", yes2: "#1F1E21", no2: "#1F1E21" };
  const label = (id: string, t: number, end: number) => {
    const base = LB_BASE[id] ?? "#5F6267";
    add(`lb-${id}`, t, `fill:${base}`);
    add(`lb-${id}`, t + 0.25, "fill:#6F5060");
    add(`lb-${id}`, end, "fill:#6F5060");
    add(`lb-${id}`, end + 0.5, `fill:${base}`);
  };
  const caption = (n: number, a: number, b: number) => {
    add(`cap${n}`, a, "opacity:0;transform:translateY(4px)");
    add(`cap${n}`, a + 0.35, "opacity:1;transform:translateY(0)");
    add(`cap${n}`, b, "opacity:1;transform:translateY(0)");
    add(`cap${n}`, b + 0.35, "opacity:0;transform:translateY(-4px)");
    add(`btn${n}`, a, "border-color:#CFD0D1;color:#3A3A3E");
    add(`btn${n}`, a + 0.35, "border-color:#6F5060;color:#6F5060");
    add(`btn${n}`, b, "border-color:#6F5060;color:#6F5060");
    add(`btn${n}`, b + 0.35, "border-color:#CFD0D1;color:#3A3A3E");
  };
  const sweep = (t: number, end: number, step: number) => SITE_IDS.forEach((id, i) => light(`site-${id}`, t + i * step, end));
  const E: Record<string, Pt[]> = {
    a: [[200, 330], [212, 330]], y1: [[388, 330], [470, 330]], rd: [[560, 280], [560, 150]], up: [[560, 150], [560, 280]],
    sd: [[650, 330], [692, 330]], y2: [[868, 330], [940, 330]], pr: [[1030, 150], [1030, 236]], la: [[1030, 424], [1030, 480]],
    n2: [[780, 392], [780, 472]], ca: [[870, 532], [940, 532]], n1: [[300, 392], [300, 440], [671, 440], [671, 330], [692, 330]],
  };

  /* run 1: a list question. It searches, reads, decides yes, names practices. */
  const run1 = (r: number) => {
  const a0 = r + 0.3, a1 = leg("tokA", a0, E.a);
  const y1s = a1 + 0.45, y1e = leg("tokA", y1s, E.y1);
  const rds = y1e + 0.35, rde = leg("tokA", rds, E.rd);
  const sw = rde + 0.05;
  const ups = sw + 5 * 0.16 + 0.3, upe = leg("tokA", ups, E.up);
  const sds = upe + 0.2, sde = leg("tokA", sds, E.sd);
  const y2s = sde + 0.45, y2e = leg("tokA", y2s, E.y2), pre = leg("tokC", y2s, E.pr);
  const nm = Math.max(y2e, pre);
  const las = nm + 0.5, lae = leg("tokA", las, E.la);
  const e1 = lae + 1.4;
  light("ask", r, e1); trail("a", a0, a1, e1); light("d1", a1, e1);
  label("yes1", y1s, e1); trail("y1", y1s, y1e, e1); light("search", y1e, e1);
  label("reads", rds, e1); trail("rd", rds, rde, e1); sweep(sw, e1, 0.16);
  light("search", upe, e1);
  trail("sd", sds, sde, e1); light("d2", sde, e1);
  label("yes2", y2s, e1); trail("y2", y2s, y2e, e1);
  label("desc", y2s, e1); trail("pr", y2s, pre, e1); light("site-practices", y2s, e1);
  light("names", nm, e1);
  label("toList", las, e1); trail("la", las, lae, e1); light("answer", lae, e1);
  caption(1, r - 0.3, e1);
  return e1;
  };

  /* run 2: the cosmetic and high-tech questions. Same start, then no: a checklist. */
  const run2 = (r: number) => {
  const b0 = r + 0.3, b1 = leg("tokA", b0, E.a);
  const by1s = b1 + 0.4, by1e = leg("tokA", by1s, E.y1);
  const brds = by1e + 0.3, brde = leg("tokA", brds, E.rd);
  const bsw = brde + 0.05;
  const bups = bsw + 5 * 0.09 + 0.25, bupe = leg("tokA", bups, E.up);
  const bsds = bupe + 0.2, bsde = leg("tokA", bsds, E.sd);
  const bn2s = bsde + 0.45, bn2e = leg("tokA", bn2s, E.n2);
  const bcas = bn2e + 0.5, bcae = leg("tokA", bcas, E.ca);
  const e2 = bcae + 1.4;
  light("ask", r, e2); trail("a", b0, b1, e2); light("d1", b1, e2);
  label("yes1", by1s, e2); trail("y1", by1s, by1e, e2); light("search", by1e, e2);
  label("reads", brds, e2); trail("rd", brds, brde, e2); sweep(bsw, e2, 0.09);
  light("search", bupe, e2);
  trail("sd", bsds, bsde, e2); light("d2", bsde, e2);
  label("no2", bn2s, e2); trail("n2", bn2s, bn2e, e2); light("check", bn2e, e2);
  label("toCheck", bcas, e2); trail("ca", bcas, bcae, e2); light("answer", bcae, e2);
  caption(2, r - 0.3, e2);
  return e2;
  };

  /* run 3: no search. It answers from what it knows and goes straight to the second choice. */
  const run3 = (r: number) => {
  const c0 = r + 0.3, c1 = leg("tokA", c0, E.a);
  const n1s = c1 + 0.5, n1e = leg("tokA", n1s, E.n1);
  const e3 = n1e + 1.5;
  light("ask", r, e3); trail("a", c0, c1, e3); light("d1", c1, e3);
  label("no1", n1s, e3); trail("n1", n1s, n1e, e3); light("d2", n1e, e3);
  caption(3, r - 0.3, e3);
  return e3;
  };

  const RUN: Record<number, (r: number) => number> = { 1: run1, 2: run2, 3: run3 };
  let r = 0.8, e3 = 0;
  for (const k of runs) { lit = new Set(); e3 = RUN[k](r); r = e3 + 0.9; }

  /* the hint shows at rest */
  const L = e3 + (runs.length > 1 ? 3 : 2);
  add("cap0", 0.15, "opacity:1;transform:translateY(0)");
  add("cap0", 0.45, "opacity:0;transform:translateY(-4px)");
  add("cap0", e3 + 0.4, "opacity:0;transform:translateY(4px)");
  add("cap0", e3 + 0.75, "opacity:1;transform:translateY(0)");

  const rest = (id: string) =>
    id.endsWith("-o") ? "opacity:0" : id === "tokA" ? at(E.a[0]) : id === "tokC" ? at(E.pr[0])
    : id.startsWith("tr-") ? "stroke-dashoffset:1;opacity:0"
    : id.startsWith("pg-") ? "opacity:0;transform:scale(1)"
    : id.startsWith("rg-") ? "opacity:0"
    : id.startsWith("lb-") ? `fill:${LB_BASE[id.slice(3)] ?? "#5F6267"}`
    : id === "cap0" ? "opacity:1;transform:translateY(0)"
    : id.startsWith("cap") ? "opacity:0;transform:translateY(4px)"
    : "border-color:#CFD0D1;color:#3A3A3E";
  return { T, L: L * S, rest };
};

/* mode 0 plays all 3 paths and is the default; modes 1 to 3 play one path, chosen with the Play
   buttons (radio inputs, so no script). Modes 1 to 3 also run for visitors who turn motion off,
   since they asked for them; mode 0 doesn't. Hovering a step stops whichever is playing. */
const FLOW_MOTION = (() => {
  let css = "";
  const L: number[] = [];
  [[1, 2, 3], [1], [2], [3]].forEach((runs, m) => {
    const M = motionFor(runs);
    L.push(M.L);
    if (m) css += `.fl-fig:has(.fl-m${m}:checked) .fl-a{animation-name:none}\n`;
    for (const [id, frames] of Object.entries(M.T)) {
      if (m && id.startsWith("btn")) continue; /* a chosen path's button stays filled */
      frames.sort((x, y) => x[0] - y[0]);
      let last = 0, body = `0%{${M.rest(id)}}`;
      for (const [t, d] of frames) {
        let p = Math.max(0.001, Math.min(99.999, (t / M.L) * 100));
        if (p <= last) p = last + 0.001;
        last = p;
        body += `${p.toFixed(3)}%{${d}}`;
      }
      body += `100%{${M.rest(id)}}`;
      const name = `fl${m || ""}-${id}`;
      css += `@keyframes ${name}{${body}}${m ? `.fl-fig:has(.fl-m${m}:checked) ` : ""}.fl-x-${id}{animation-name:${name}}\n`;
    }
  });
  const cards = Object.keys(CARD_AT).map((k) => `.fl-stage:has(.fl-h-${k}:is(:hover,:focus-visible)) #fl-c-${k}{display:block}`).join("\n");
  css += `${cards}
.fl-fig .fl-a { animation-timing-function: linear; animation-iteration-count: infinite; }
@media (prefers-reduced-motion: no-preference) {
  .fl-fig:has(.fl-m0:checked) .fl-a { animation-duration: ${L[0].toFixed(2)}s; }
}
${[1, 2, 3].map((m) => `.fl-fig:has(.fl-m${m}:checked) .fl-a { animation-duration: ${L[m].toFixed(2)}s; }`).join("\n")}
.fl-fig:has(.fl-h:hover, .fl-h:focus-visible) .fl-a { animation-duration: 0s; }
.fl-fig:has(.fl-cb:checked) .fl-a { animation-play-state: paused; }`;
  return { css, L };
})();

function Ring({ k, d }: { k: string; d: React.ReactElement<{ className?: string }> }) {
  /* the outline that marks a lit or hovered step, and the ping that spreads from it */
  return (
    <>
      {cloneShape(d, `fl-ring fl-a fl-x-rg-${k}`)}
      {cloneShape(d, `fl-pg fl-a fl-x-pg-${k}`)}
    </>
  );
}
function cloneShape(d: React.ReactElement<{ className?: string }>, className: string) {
  const { type: Tag, props } = d as React.ReactElement<Record<string, unknown>>;
  const El = Tag as React.ElementType;
  return <El {...props} className={className} />;
}
function hoverProps(k: string, label: string) {
  return { className: `fl-h fl-h-${k}`, tabIndex: 0, role: "img", "aria-label": label, "aria-describedby": `fl-c-${k}` };
}
function FlowBox({ k, x, y, w, h, role, t, s, pill }: { k: string; x: number; y: number; w: number; h: number; role: string; t: string; s?: string; pill?: boolean }) {
  const o = 5;
  return (
    <g {...hoverProps(k, t)}>
      <g className={`fl-n fl-${role}`}>
        <rect x={x} y={y} width={w} height={h} rx={pill ? h / 2 : 8} />
      </g>
      <Ring k={k} d={<rect x={x - o} y={y - o} width={w + 2 * o} height={h + 2 * o} rx={pill ? h / 2 + o : 12} />} />
      <g className={`fl-n fl-${role}`}>
        <foreignObject x={x + (pill ? 18 : 10)} y={y + 6} width={w - (pill ? 36 : 20)} height={h - 12}>
          <div className="fl-tx"><b>{t}</b>{s ? <span>{s}</span> : null}</div>
        </foreignObject>
      </g>
    </g>
  );
}
function FlowDiamond({ k, cx, cy, hw, hh, t }: { k: string; cx: number; cy: number; hw: number; hh: number; t: string }) {
  const pts = (a: number, b: number) => `${cx},${cy - b} ${cx + a},${cy} ${cx},${cy + b} ${cx - a},${cy}`;
  return (
    <g {...hoverProps(k, t)}>
      <g className="fl-n fl-dec">
        <polygon points={pts(hw, hh)} />
      </g>
      <Ring k={k} d={<polygon points={pts(hw + 10, hh + 7)} />} />
      <g className="fl-n fl-dec">
        <foreignObject x={cx - hw / 2 - 6} y={cy - hh / 2 - 4} width={hw + 12} height={hh + 8}>
          <div className="fl-tx fl-dtx"><b>{t}</b></div>
        </foreignObject>
      </g>
    </g>
  );
}
function FlowCard({ k }: { k: string }) {
  const c = AI.flow.cards[k], p = CARD_AT[k];
  return (
    <div className={`fl-card fl-${p.a}${k === "ask" ? " fl-wide" : ""}`} id={`fl-c-${k}`} role="tooltip" style={{ left: `${((p.x / FW) * 100).toFixed(3)}%`, top: `${((p.y / FH) * 100).toFixed(3)}%` }}>
      <b>{c.t}</b>
      {c.s ? <span>{c.s}</span> : null}
      {c.groups.map((g, i) => (
        <div className="fl-cg" key={i}>
          {g.h ? <span className="fl-gh">{g.h}</span> : null}
          <ol role="list">
            {g.rows.map((r, j) => <li key={j}><span>{r.l}</span>{r.v ? <em>{r.v}</em> : null}</li>)}
          </ol>
        </div>
      ))}
      {c.f ? <p>{c.f}</p> : null}
    </div>
  );
}
function FlowList() {
  const F = AI.flow;
  return (
    <ol className="fl-l" role="list">
      {F.steps.map((x, i) => (
        <li key={i} className={`fl-li fl-r-${x.role}`}>
          <span className="fl-tag">{x.tag}</span>
          <b>{x.t}</b>
          <span>{x.b}</span>
        </li>
      ))}
    </ol>
  );
}
function Flow() {
  const F = AI.flow, M = F.motion;
  const { ask, d1, search: srch, d2, names: nm, check: chk, answer: ans, web } = FL;
  const actX = siteX(3) - 5, actW = web.x + web.w - 7 - actX;
  const trails: [string, string][] = [
    ["a", "M200,330 H212"], ["y1", "M388,330 H470"], ["n1", "M300,392 V440 H671 V330 H692"], ["sd", "M650,330 H692"], ["rd", "M560,280 V150"],
    ["pr", "M1030,150 V236"], ["y2", "M868,330 H940"], ["n2", "M780,392 V472"], ["la", "M1030,424 V480"], ["ca", "M870,532 H940"],
  ];
  return (
    <section id="flow" className="sec fl-sec" aria-labelledby="flow-t">
      <style dangerouslySetInnerHTML={{ __html: FLOW_MOTION.css }} />
      <div className="wrap">
        <div className="sec-head">
          <h2 className="sec-t" id="flow-t">{F.title}</h2>
          <p className="sec-lede">{F.lede}</p>
        </div>
        <figure className="fl-fig">
          <div className="fl-desk">
            <div className="fl-stage">
              <svg className="fl-svg" viewBox={`0 0 ${FW} ${FH}`} role="group" aria-labelledby="flow-t">
                <defs>
                  <marker id="fl-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0,0 L10,5 L0,10 z" className="fl-ah" />
                  </marker>
                </defs>
                {/* arrows, and the plum trail that draws over each one as the token passes */}
                <g className="fl-e">
                  <path d={`M${ask.x + ask.w},330 H${d1.cx - d1.hw}`} markerEnd="url(#fl-arr)" />
                  <path d={`M${d1.cx + d1.hw},330 H${srch.x}`} markerEnd="url(#fl-arr)" />
                  <path d={`M${d1.cx},${d1.cy + d1.hh} V440 H671 V330`} />
                  <path d={`M${srch.x + srch.w},330 H${d2.cx - d2.hw}`} markerEnd="url(#fl-arr)" />
                  <path d={`M560,${srch.y} V${web.y + web.h}`} markerEnd="url(#fl-arr)" />
                  <path d={`M1030,${web.y + web.h} V${nm.y}`} markerEnd="url(#fl-arr)" />
                  <path d={`M${d2.cx + d2.hw},330 H${nm.x}`} markerEnd="url(#fl-arr)" />
                  <path d={`M${d2.cx},${d2.cy + d2.hh} V${chk.y}`} markerEnd="url(#fl-arr)" />
                  <path d={`M1030,${nm.y + nm.h} V${ans.y}`} markerEnd="url(#fl-arr)" />
                  <path d={`M${chk.x + chk.w},532 H${ans.x}`} markerEnd="url(#fl-arr)" />
                </g>
                <g className="fl-trs" aria-hidden="true">
                  {trails.map(([id, d]) => <path key={id} d={d} pathLength={1} className={`fl-tr fl-a fl-x-tr-${id}`} />)}
                </g>
                <g className="fl-el" aria-hidden="true">
                  <text x={429} y={320} textAnchor="middle" className="fl-b fl-a fl-x-lb-yes1">{F.yes1}</text>
                  <text x={318} y={432} className="fl-a fl-x-lb-no1">{F.no1}</text>
                  <text x={572} y={218} className="fl-a fl-x-lb-reads">{F.reads}</text>
                  <text x={1020} y={186} textAnchor="end" className="fl-a fl-x-lb-desc">{F.describes[0]}</text>
                  <text x={1020} y={204} textAnchor="end" className="fl-a fl-x-lb-desc">{F.describes[1]}</text>
                  <text x={904} y={320} textAnchor="middle" className="fl-b fl-a fl-x-lb-yes2">{F.yes2}</text>
                  <text x={792} y={452} className="fl-b fl-a fl-x-lb-no2">{F.no2}</text>
                  <text x={1020} y={458} textAnchor="end" className="fl-a fl-x-lb-toList">{F.toList}</text>
                  <text x={905} y={550} textAnchor="middle" className="fl-a fl-x-lb-toCheck">{F.toCheck}</text>
                </g>
                {/* the steps, in reading order so the keyboard follows the flow */}
                <FlowBox k="ask" {...ask} role="ask" t={F.ask.t} s={F.ask.s} pill />
                <FlowDiamond k="d1" {...d1} t={F.d1} />
                <FlowBox k="search" {...srch} role="gpt" t={F.search.t} s={F.search.s} />
                <g className="fl-web">
                  <rect x={web.x} y={web.y} width={web.w} height={web.h} rx={10} />
                  <text x={web.x + 12} y={web.y + 21} className="fl-wt">{F.web.t}</text>
                  <rect className="fl-act" x={actX} y={SITE_Y - 5} width={actW} height={SITE_H + 10} rx={10} />
                  <text x={web.x + web.w - 12} y={web.y + 21} className="fl-at" textAnchor="end">{F.web.act}</text>
                  {F.sites.map((x, i) => (
                    <g key={x.id} {...hoverProps(x.id, `${x.label}: ${x.v}`)}>
                      <g className={`fl-site${x.id === "practices" ? " fl-pr" : ""}`}>
                        <rect x={siteX(i)} y={SITE_Y} width={SITE_W} height={SITE_H} rx={7} />
                      </g>
                      <Ring k={`site-${x.id}`} d={<rect x={siteX(i) - 4} y={SITE_Y - 4} width={SITE_W + 8} height={SITE_H + 8} rx={10} />} />
                      <g className={`fl-site${x.id === "practices" ? " fl-pr" : ""}`}>
                        <foreignObject x={siteX(i) + 8} y={SITE_Y + 6} width={SITE_W - 16} height={SITE_H - 12}>
                          <div className="fl-stx"><span>{x.label}</span><b>{x.v}</b></div>
                        </foreignObject>
                      </g>
                    </g>
                  ))}
                </g>
                <FlowDiamond k="d2" {...d2} t={F.d2} />
                <FlowBox k="names" {...nm} role="gpt" t={F.names.t} s={F.names.s} />
                <FlowBox k="check" {...chk} role="gpt" t={F.checklist.t} s={F.checklist.s} />
                <FlowBox k="answer" {...ans} role="out" t={F.answer.t} s={F.answer.s} pill />
                <g className="fl-lg">
                  <text x={0} y={30} className="fl-lt">{F.legendTitle}</text>
                  {F.legend.map((x, i) => (
                    <g key={x.role} className={`fl-k fl-r-${x.role}`} transform={`translate(0 ${44 + i * 23})`}>
                      {x.role === "dec" ? <polygon points="9,0 18,8 9,16 0,8" /> : <rect width={18} height={16} rx={x.role === "ask" || x.role === "out" ? 8 : 3} />}
                      <text x={28} y={12.5}>{x.label}</text>
                    </g>
                  ))}
                </g>
                {/* the tokens that run the paths */}
                <g aria-hidden="true">
                  {["tokA", "tokC"].map((id) => (
                    <g key={id} className={`fl-a fl-x-${id}`}>
                      <g className={`fl-tok fl-a fl-x-${id}-o`}>
                        <circle r={13} className="fl-tok-h" />
                        <circle r={6} className="fl-tok-c" />
                      </g>
                    </g>
                  ))}
                </g>
              </svg>
              {Object.keys(CARD_AT).map((k) => <FlowCard key={k} k={k} />)}
            </div>
            <div className="fl-bar">
              <input type="checkbox" id="fl-cb" className="fl-cb" aria-label={M.pause} />
              <label htmlFor="fl-cb" className="fl-pp" aria-hidden="true"><i /><span className="fl-pp-a">{M.pause}</span><span className="fl-pp-b">{M.play}</span></label>
              <div className="fl-modes" role="radiogroup" aria-label={M.modesLabel}>
                <span className="fl-ml" aria-hidden="true">{M.modesLabel}</span>
                {M.modes.map((x, m) => (
                  <label key={m} className={`fl-pb${m ? ` fl-a fl-x-btn${m}` : ""}`}>
                    <input type="radio" name="fl-mode" className={`fl-mr fl-m${m}`} defaultChecked={m === 0} aria-describedby={`fl-t-${m}`} />
                    {m ? <b>{m}</b> : null}{x}
                    <span className={`fl-tip${m >= 2 ? " fl-tip-r" : ""}`} id={`fl-t-${m}`} aria-hidden="true">
                      <strong>{M.tips[m].t}</strong>
                      <span>{M.tips[m].b}</span>
                      {M.tips[m].ex ? <><em>{M.tips[m].h}</em>{M.tips[m].ex!.map((e) => <i key={e}>{e}</i>)}</> : null}
                      {M.tips[m].f ? <small>{M.tips[m].f}</small> : null}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <div className="fl-caps">
              <span className="fl-cap fl-cap0 fl-a fl-x-cap0">{M.hint}</span>
              {M.runs.map((r, i) => <span key={i} className={`fl-cap fl-a fl-x-cap${i + 1}`} aria-hidden="true"><b>{r.n}</b> {r.t}</span>)}
            </div>
          </div>
          <details className="tv fl-tv">
            <summary>{F.listLabel}</summary>
            <FlowList />
          </details>
          <div className="fl-m"><FlowList /></div>
        </figure>
      </div>
    </section>
  );
}

/* ---------- 01 the questions ---------- */
function QuestionProfile() {
  const P = AI.questions.profile;
  const W = FIG.weeks;
  return (
    <div className="card">
      <Head title={P.title} sub={P.sub} />
      <div className="qp-hd" aria-hidden="true"><span>Question</span><span>{P.cols[0]}</span><span>{P.cols[1]}</span><span>{P.cols[2]}</span></div>
      {[...FIG.questions].sort((a, b) => b.withPractices - a.withPractices).map((x) => (
        <div className="qp-r" key={x.id}>
          <span className="qp-q"><b>{QUESTION_LABEL[x.id]}</b><small>{x.q}</small></span>
          <span className="qp-b" data-t={`${x.withPractices} of ${W} weeks named at least 1 practice`}>
            <span className="qp-t" aria-hidden="true"><i style={{ width: `${((x.withPractices / W) * 100).toFixed(2)}%` }} /></span>
            <span className="qp-v"><b>{x.withPractices}</b> of {W}</span>
          </span>
          <span className="qp-n"><small className="qp-l">{P.cols[1]}</small>{Math.round(x.practicesPerAnswer)}</span>
          <span className="qp-n qp-src">
            <small className="qp-l">{P.cols[2]}</small>
            <span className="qp-pop" tabIndex={0} aria-describedby={`src-${x.id}`}>{Math.round(x.sourcesPerAnswer)}</span>
            <span className="qp-card" role="tooltip" id={`src-${x.id}`}>
              <b>{P.pop.title}</b>
              <span>{P.pop.sub(x.citations, x.sites)}</span>
              <ol role="list">
                {x.topSources.map((s) => (
                  <li key={s.domain}>
                    <i className={s.kind === "practices" ? "pr" : undefined} aria-hidden="true" />
                    <b>{s.domain}</b>
                    <em>{s.weeks} weeks</em>
                    <small>{s.kindLabel}</small>
                  </li>
                ))}
              </ol>
              <p>{P.pop.foot(x.practiceShare)}</p>
            </span>
          </span>
        </div>
      ))}
      <p className="fn">{P.note}</p>
      <TableView label={P.title} head={["Question", P.cols[0], P.cols[1], P.cols[2], P.pop.tableCol, `Weeks it searched first, since ${shortDate(FIG.totals.searchStart)}`]}
        rows={FIG.questions.map((x) => [x.q, `${x.withPractices} of ${W}`, x.practicesPerAnswer.toFixed(1), x.sourcesPerAnswer.toFixed(1), x.topSources.slice(0, 3).map((s) => s.domain).join(", "), `${x.searched} of ${x.searchWeeks}`])} />
    </div>
  );
}

function Excerpts() {
  const E = AI.questions.excerpt;
  return (
    <>
      <p className="ex-h">{E.title}</p>
      <div className="ex">
        <div className="ex-c">
          <span className="ex-tag">{E.list.tag}</span>
          <h4 className="ex-q">{E.list.q}</h4>
          <p className="ex-i">{E.list.intro}</p>
          <ol className="ex-l" role="list">
            {FIG.excerpt.best.map((r) => (
              <li key={r.name}><b>{r.name}</b> <span>{r.where}</span><p>{r.bestFor}</p></li>
            ))}
          </ol>
        </div>
        <div className="ex-c">
          <span className="ex-tag">{E.check.tag}</span>
          <h4 className="ex-q">{E.check.q}</h4>
          <p className="ex-i">{E.check.intro}</p>
          <ol className="ex-o" role="list">
            {FIG.excerpt.cosmetic.map((s) => <li key={s}>{s.replace(/experience-not/, "experience, not")}</li>)}
          </ol>
        </div>
      </div>
    </>
  );
}

/* ---------- 02 searches ---------- */
function SearchKinds() {
  const S = AI.searches.kinds;
  const T = FIG.totals;
  return (
    <div className="card">
      <Head title={S.title} sub={S.sub} />
      <RankBars max={1} rows={FIG.searchKinds.map((k) => ({ k: k.label, v: k.share, main: pct(k.share), small: String(k.answers) }))} />
      <TableView label={S.title} head={["What it searched for", `Answers, of ${T.searched}`, "Share"]} rows={FIG.searchKinds.map((k) => [k.label, k.answers, pct(k.share)])} />
    </div>
  );
}

function SearchTerms() {
  const S = AI.searches.terms;
  const top = FIG.topTerms[0].times;
  return (
    <div className="card">
      <Head title={S.title} sub={S.sub} />
      <ol className="sq" role="list">
        {FIG.topTerms.map((t) => (
          <li key={t.term}>
            <q>{t.term}</q>
            <span aria-hidden="true"><i style={{ width: `${((t.times / top) * 100).toFixed(2)}%` }} /></span>
            <b>{t.times}</b>
          </li>
        ))}
      </ol>
      <TableView label={S.title} head={["Search", "Times run"]} rows={FIG.topTerms.map((t) => [t.term, t.times])} />
    </div>
  );
}

/* ---------- 03 sources ---------- */
function SourceKinds() {
  const S = AI.sources;
  return (
    <div className="card">
      <Head title={S.kinds.title} sub={S.kinds.sub} />
      <Key items={[{ label: S.sites.key[0], color: "var(--plum)" }, { label: S.sites.key[1], color: "var(--other)" }]} />
      <RankBars max={FIG.sourceKinds[0].share} wide rows={FIG.sourceKinds.map((k) => ({ k: k.label, v: k.share, main: pct(k.share), small: fmt(k.citations), other: k.id !== "practices" }))} />
      <TableView label={S.kinds.title} head={["Kind of site", "Citations", "Share"]} rows={FIG.sourceKinds.map((k) => [k.label, k.citations, pct(k.share, 1)])} />
    </div>
  );
}

function TopSites() {
  const S = AI.sources.sites;
  return (
    <div className="card">
      <Head title={S.title} sub={S.sub} />
      <Key items={[{ label: S.key[0], color: "var(--plum)" }, { label: S.key[1], color: "var(--other)" }]} />
      <RankBars max={FIG.weeks} wide rows={FIG.topSites.map((s) => ({ k: s.domain, sub: s.kindLabel, v: s.weeks, main: String(s.weeks), small: `of ${FIG.weeks}`, other: s.kind !== "practices" }))} />
      <TableView label={S.title} head={["Site", "Kind", `Weeks cited, of ${FIG.weeks}`, "Citations"]} rows={FIG.topSites.map((s) => [s.domain, s.kindLabel, s.weeks, s.citations])} />
    </div>
  );
}

/* ---------- 04 who it names ---------- */
const step = (v: number) => (v === 0 ? 0 : v < 5 ? 1 : v < 10 ? 2 : v < 20 ? 3 : 4);
const SHORT: Record<string, string> = { best: "Best", rated: "Top-rated", modern: "Modern", tech: "High-tech" };

function Heatmap() {
  const H = AI.names.heat;
  const W = FIG.weeks;
  return (
    <div className="card hm">
      <Head title={H.title} sub={H.sub} />
      <Key items={H.key.map((label, i) => ({ label, color: `var(--s${i + 1})` }))} />
      <table>
        <caption className="sr">{H.title}. {H.sub}</caption>
        <thead>
          <tr>
            <th className="hm-n" scope="col"><span className="sr">Practice</span></th>
            {FIG.heatOrder.map((id) => <th key={id} scope="col"><span className="lo">{QUESTION_LABEL[id]}</span><span className="sh">{SHORT[id]}</span></th>)}
            <th className="hm-a" scope="col">{H.total}</th>
          </tr>
        </thead>
        <tbody>
          {FIG.heat.map((r) => (
            <tr key={r.name}>
              <th scope="row" className="hm-k" style={{ fontWeight: 400, textAlign: "left" }}>{r.name}</th>
              {r.cells.map((v, i) => (
                <td key={FIG.heatOrder[i]} className={`hm-c s${step(v)}`} data-t={`${QUESTION_LABEL[FIG.heatOrder[i]]}: ${v === 0 ? "not named" : `named in ${v} of ${W} weeks`}`}>{v === 0 ? "–" : v}</td>
              ))}
              <td className="hm-t">{r.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="fn">{H.note}</p>
    </div>
  );
}

function Strips() {
  const S = AI.names.strips;
  const n = FIG.weekDates.length;
  const ticks = FIG.monthTicks.filter((t) => ["01", "04", "07", "10"].includes(t.month.slice(5, 7)));
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monLabel = (m: string) => `${MON[Number(m.slice(5, 7)) - 1]} ’${m.slice(2, 4)}`;
  const tickLabel = (m: string, i: number) => (i === 0 || m.slice(5, 7) === "01" ? monLabel(m) : MON[Number(m.slice(5, 7)) - 1]);
  const months = FIG.monthTicks.map((t) => t.month);
  const perMonth = (bits: string) => months.map((m) => bits.split("").filter((b, i) => b === "1" && FIG.weekDates[i].startsWith(m)).length);
  return (
    <div className="card">
      <Head title={S.title} sub={S.sub} />
      <Key items={[{ label: S.key[0], color: "var(--plum)" }, { label: S.key[1], color: "var(--track)", outline: true }]} />
      <div className="ps-w">
        <div className="ps" style={{ ["--n" as string]: n } as React.CSSProperties}>
          {FIG.presence.map((p) => (
            <div className="ps-r" key={p.name}>
              <span className="ps-k">{p.name}<small>First named {shortDate(p.first)}</small></span>
              <span className="ps-c" aria-hidden="true">
                {p.bits.split("").map((b, i) => (
                  <i key={i} className={`${b === "1" ? "on" : ""}${i < 6 ? " tl" : i > n - 7 ? " tr" : ""}`.trim() || undefined} data-t={`${shortDate(FIG.weekDates[i])}: ${b === "1" ? "named" : "not named"}`} />
                ))}
              </span>
              <span className="ps-v"><b>{p.total}</b> weeks</span>
            </div>
          ))}
          <div className="ps-x" aria-hidden="true">
            <span />
            <div>{ticks.map((t, k) => <span key={t.month} style={{ left: `${((t.i / n) * 100).toFixed(2)}%` }}>{tickLabel(t.month, k)}</span>)}</div>
            <span />
          </div>
        </div>
      </div>
      <TableView label={`${S.title}: weeks named in each month`} head={["Practice", ...months.map(monLabel), `All ${n} weeks`]} rows={FIG.presence.map((p) => [p.name, ...perMonth(p.bits), p.total])} />
    </div>
  );
}

function Tail() {
  const S = AI.names.tail;
  const max = Math.ceil(Math.max(...FIG.tail.map((t) => t.practices)) / 25) * 25;
  const lines = Array.from({ length: max / 25 + 1 }, (_, i) => i * 25);
  const XL: Record<string, string> = { "1": "Once", "2–4": "2–4", "5–14": "5–14", "15 or more": "15 or more" };
  return (
    <div className="card">
      <Head title={S.title} sub={S.sub} />
      <div className="cc-p">
        {lines.map((v) => <div key={v} className={`cc-g${v === 0 ? " base" : ""}`} style={{ bottom: `${(v / max) * 100}%` }}><i>{v}</i></div>)}
        <div className="cc-cols" style={{ ["--n" as string]: FIG.tail.length } as React.CSSProperties}>
          {FIG.tail.map((t) => (
            <div className="cc-c" key={t.label} style={{ ["--h" as string]: `${((t.practices / max) * 100).toFixed(2)}%` } as React.CSSProperties}
              data-t={`${t.practices} practices named ${t.label === "1" ? "once" : `${t.label} times`}`}>
              <b aria-hidden="true" /><span>{t.practices}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="cc-x" style={{ ["--n" as string]: FIG.tail.length } as React.CSSProperties} aria-hidden="true">{FIG.tail.map((t) => <span key={t.label}>{XL[t.label]}</span>)}</div>
      <p className="cc-xt">{S.x}</p>
      <TableView label={S.title} head={[S.x, "Practices"]} rows={FIG.tail.map((t) => [XL[t.label], t.practices])} />
    </div>
  );
}

/* ---------- 05 why ---------- */
function Reasons() {
  const S = AI.reasons.chart;
  const R = FIG.reasons;
  return (
    <div className="card">
      <Head title={S.title} sub={S.sub} />
      <RankBars max={1} wide rows={R.reasons.map((r) => ({ k: r.label, v: r.share, main: pct(r.share), small: String(r.mentions) }))} />
      <TableView label={S.title} head={["Reason", `Mentions, of ${fmt(R.mentions)}`, "Share"]} rows={R.reasons.map((r) => [r.label, r.mentions, pct(r.share)])} />
    </div>
  );
}

function Quotes() {
  const Q = AI.reasons.quotes;
  return (
    <>
      <p className="ex-h">{Q.title}</p>
      <div className="qt">
        {Q.groups.map((g) => (
          <figure className="qt-g" key={g.who}>
            <figcaption><span className="qt-w">{g.who}</span><br /><span className="qt-c">{g.ctx}</span></figcaption>
            {g.lines.map((l) => <blockquote key={l}>&ldquo;{l}&rdquo;</blockquote>)}
          </figure>
        ))}
      </div>
      <p className="fn" style={{ marginTop: 0 }}>{Q.note}</p>
    </>
  );
}

/* ---------- 06 NYC Dental Smiles ---------- */
function Alignment() {
  const A = AI.nycds.table;
  return (
    <div className="al">
      <p className="al-h">{A.title}</p>
      <div className="al-hd" aria-hidden="true"><span>{A.cols[0]}</span><span>{A.cols[1]}</span></div>
      {A.rows.map((r) => (
        <div className="al-r" key={r.t}>
          <h4 className="al-t">{r.t}</h4>
          <div className="al-g">
            <p className="al-s"><span className="al-l">{A.cols[0]}</span>{r.seen}</p>
            <p className="al-y"><span className="al-l">{A.cols[1]}</span>{r.has}</p>
          </div>
        </div>
      ))}
      <p className="al-src">{A.source}</p>
    </div>
  );
}

/* Visits from ChatGPT by month (Walter, Dec 14): GA4 sessions from chatgpt.com, all countries. */
function GptVisits() {
  const V = AI.nycds.visits;
  const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const max = Math.max(4, Math.ceil(Math.max(...V.months.map((x) => x.v)) / 2) * 2);
  const lines = Array.from({ length: max / 2 + 1 }, (_, i) => i * 2);
  const n = V.months.length;
  const name = (m: string) => MONTH[Number(m.slice(5, 7)) - 1];
  return (
    <div className="card">
      <Head title={V.title} sub={V.sub} />
      <div className="cc-p gv-p">
        {lines.map((v) => <div key={v} className={`cc-g${v === 0 ? " base" : ""}`} style={{ bottom: `${(v / max) * 100}%` }}><i>{v}</i></div>)}
        <div className="cc-cols" style={{ ["--n" as string]: n } as React.CSSProperties}>
          {V.months.map((x, i) => (
            <div className={`cc-c${x.v ? "" : " z"}${i < 2 ? " gl" : i > n - 3 ? " gr" : ""}`} key={x.m} tabIndex={0}
              style={{ ["--h" as string]: `${((x.v / max) * 100).toFixed(2)}%` } as React.CSSProperties}
              data-t={`${name(x.m)} 2026: ${x.v} ${x.v === 1 ? "visit" : "visits"}`}>
              <b aria-hidden="true" /><span>{x.v}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="cc-x gv-x" style={{ ["--n" as string]: n } as React.CSSProperties} aria-hidden="true">{V.months.map((x) => <span key={x.m}>{name(x.m).slice(0, 3)}</span>)}</div>
      <TableView label={V.title} head={["Month", "Visits"]} rows={[...V.months.map((x) => [`${name(x.m)} 2026`, x.v] as (string | number)[]), ["2026", V.months.reduce((a, x) => a + x.v, 0)]]} />
      <h4 className="gv-h">{V.landedTitle}</h4>
      <RankBars max={Math.max(...V.landed.map((x) => x.v))} wide rows={V.landed.map((x) => ({ k: x.k, sub: "sub" in x ? x.sub : undefined, v: x.v, main: String(x.v), other: "other" in x ? x.other : false }))} />
      <p className="gv-n">{V.note}</p>
    </div>
  );
}

/* ---------- breakout: the work on the site ---------- */
function ServiceWords() {
  const W = AI.site.words;
  const max = 1400;
  const ref = SITE.serviceWordsSeptember[1];
  return (
    <div className="card sw">
      <Head title={W.title} sub={W.sub} />
      <div className="rb-wide">
        {SITE.services.map((x) => (
          <div className="rb-r" key={x.path}>
            <span className="rb-k">{x.name}</span>
            <span className="rb-t" aria-hidden="true">
              <i style={{ width: `${((x.words / max) * 100).toFixed(2)}%` }} />
              <b className="sw-ref" style={{ left: `${((ref / max) * 100).toFixed(2)}%` }} />
            </span>
            <span className="rb-v"><b>{fmt(x.words)}</b><small>{x.faq} Q&amp;A</small></span>
          </div>
        ))}
      </div>
      <p className="sw-key"><i aria-hidden="true" />{W.ref}</p>
      <TableView label={W.title} head={["Service page", "Words now", "Answered questions"]} rows={SITE.services.map((x) => [x.name, x.words, x.faq])} />
    </div>
  );
}

function SiteReach() {
  const R = AI.site.reach;
  const own = FIG.sourceKinds.find((k) => k.id === "practices")!;
  const rest = FIG.sourceKinds.filter((k) => k.id !== "practices");
  const restShare = rest.reduce((s, k) => s + k.share, 0);
  return (
    <div className="card rc">
      <Head title={R.title} sub={R.sub} />
      <p className="rc-l">{R.lede}</p>
      <div className="rc-bar" role="img" aria-label={`${R.own.label} ${pct(own.share)} of citations; ${R.rest.label} ${pct(1 - own.share)}`}>
        <i style={{ flexBasis: `${(own.share * 100).toFixed(2)}%` }} data-t={`${own.label}: ${pct(own.share)} (${fmt(own.citations)})`} />
        {rest.map((k) => <i key={k.id} style={{ flexBasis: `${(k.share * 100).toFixed(2)}%` }} data-t={`${k.label}: ${pct(k.share)} (${fmt(k.citations)})`} />)}
      </div>
      <div className="rc-cap" aria-hidden="true">
        <div style={{ flexBasis: `${(own.share * 100).toFixed(2)}%` }}><b><span>{pct(own.share)}</span>{R.own.label}</b>{R.own.note}</div>
        <div style={{ flexBasis: `${(restShare * 100).toFixed(2)}%` }}><b><span>{pct(1 - own.share)}</span>{R.rest.label}</b>{R.rest.note}</div>
      </div>
      <ol className="rc-p" role="list">
        {R.points.map((x) => <li key={x.vl}><b>{x.v}</b><strong>{x.vl}</strong><p>{x.b}</p></li>)}
      </ol>
      <p className="rc-n">{R.close}</p>
      <TableView label={R.title} head={["Kind of site", "Citations", "Share"]} rows={FIG.sourceKinds.map((k) => [k.label, k.citations, pct(k.share, 1)])} />
    </div>
  );
}

/* ---------- breakout: the practice websites ChatGPT cites ---------- */
const yn = (v: string) => (v === "yes" ? "Yes" : v === "not found" ? "Not found" : "Not checked");

function CitedBreakout() {
  const C = AI.cited;
  const W = FIG.weeks;
  const kinds = CITED.pageTypes;
  return (
    <section id="cited" className="bk" aria-labelledby="cited-t">
      <div className="bk-top">
        <img className="hero-wm" src={MONO} alt="" aria-hidden="true" />
        <div className="wrap">
          <span className="bk-k">{C.kicker}</span>
          <h2 className="bk-t" id="cited-t">{C.title}</h2>
          <p className="bk-l">{C.lede}</p>
          <ul className="bk-f" role="list">
            {C.figures.map((f) => <li key={f.l}><b>{f.v}</b><span>{f.l}</span><small>{f.c}</small></li>)}
          </ul>
        </div>
      </div>
      <div className="bk-body">
        <div className="wrap cb-stack">
          <div className="card">
            <Head title={C.pages.title} sub={C.pages.sub} />
            <RankBars max={kinds[0].share} wide rows={kinds.map((k) => ({ k: k.label, sub: k.example ? k.example.replace(/^www\./, "") : undefined, v: k.share, main: pct(k.share), small: fmt(k.citations) }))} />
            <div className="cp-q">
              <h4>{C.pages.byqTitle}</h4>
              {C.pages.byq.map((x) => <div key={x.q}><small>{x.q}</small><b>{x.v}</b><span>{x.l}</span></div>)}
            </div>
            <p className="fn">{C.pages.note}</p>
            <TableView label={C.pages.title} head={["Kind of page", "Citations", "Share", "Websites", "Example"]} rows={kinds.map((k) => [k.label, k.citations, pct(k.share, 1), k.sites, k.example])} />
          </div>

          <div className="card">
            <Head title={C.leaders.title} sub={C.leaders.sub} />
            <div className="cl-hd" aria-hidden="true">{C.leaders.cols.map((c) => <span key={c}>{c}</span>)}</div>
            {CITED.leaders.map((l) => (
              <div className="cl-r" key={l.domain}>
                <span className="cl-s"><b>{l.practice}</b><small>{l.domain}</small></span>
                <span className="cl-w" data-t={`Cited in ${l.weeks} of ${W} weeks, ${l.citations} citations`}><b>{l.weeks}</b><span aria-hidden="true"><i style={{ width: `${((l.weeks / W) * 100).toFixed(2)}%` }} /></span></span>
                <span className="cl-p"><code>{l.topPage === "/" ? "Homepage" : l.topPage}</code><small>{l.topPageCitations} of its {l.citations} citations</small></span>
                <span className="cl-f">{l.facts}</span>
                <span className={`cl-y${l.llms ? "" : " no"}`}><span className="cl-l">{C.leaders.cols[4]}</span>{l.llms ? "Yes" : "No"}</span>
                <span className={`cl-y${l.zocdoc === "yes" ? "" : " no"}`} title={l.zocdocNote || undefined}><span className="cl-l">{C.leaders.cols[5]}</span>{yn(l.zocdoc)}</span>
              </div>
            ))}
            <p className="fn">{C.leaders.note}</p>
            <TableView label={C.leaders.title} head={["Website", `Weeks cited, of ${W}`, "Citations", "Page cited most", "Its citations", "What that page states", "llms.txt", "Zocdoc", ...(IS_INTERNAL ? ["Built by"] : [])]}
              rows={CITED.leaders.map((l) => [`${l.practice} (${l.domain})`, l.weeks, l.citations, l.topPage === "/" ? "Homepage" : l.topPage, l.topPageCitations, l.facts, l.llms ? "Yes" : "No", `${yn(l.zocdoc)}${l.zocdocNote ? ` (${l.zocdocNote})` : ""}`, ...(IS_INTERNAL ? [l.builtBy] : [])])} />
          </div>

          <div className="card">
              <Head title={C.common.title} sub="" />
              <ol className="cm" role="list">
                {C.common.items.map((x) => <li key={x.t}><span className="cm-v">{x.v}</span><span className="cm-vl">{x.vl}</span><h4>{x.t}</h4><p>{x.b}</p></li>)}
              </ol>
          </div>
          <div className="card">
              <Head title={C.not.title} sub="" />
              <ul className="cn" role="list">
                {C.not.items.map((x) => <li key={x.t}><h4>{x.t}</h4><p>{x.b}</p></li>)}
              </ul>
          </div>

          {IS_INTERNAL ? (
            <div className="ch-int">
              <h4>Internal</h4>
              {C.internal.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* What to build (Walter, Dec 14): the comparison with the cited sites and the recommended steps,
   moved out of the cited-sites breakout so they follow the site work. */
function BuildSection() {
  const C = AI.cited;
  return (
    <section id="build" className="sec" aria-labelledby="build-t">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="sec-t" id="build-t">{C.build.title}</h2>
          <p className="sec-lede">{C.build.sub}</p>
        </div>
        <div className="cb-stack">
          <div className="card">
            <Head title={C.compare.title} sub={C.compare.sub} />
            <div className="cc-r hd" aria-hidden="true">{C.compare.cols.map((c) => <span key={c}>{c}</span>)}</div>
            {C.compare.rows.map((r) => (
              <div className="cc-r" key={r.t}>
                <span className="cc-t">{r.t}</span>
                <span className="cc-h">{r.has}</span>
                <span><span className={`pill ${r.s === "In place" ? "on" : "next"}`}>{r.s}</span></span>
              </div>
            ))}
            <p className="cc-key">{Object.entries(C.compare.key).map(([k, v]) => <span key={k}><span className={`pill ${k === "In place" ? "on" : "next"}`}>{k}</span> {v}</span>)}</p>
          </div>

          <div className="card">
            <Head title={C.build.listTitle} sub="" />
            <p className="cb-lede">{C.build.lede}</p>
            <ol className="bl" role="list">
              {C.build.items.map((x) => (
                <li key={x.t}>
                  <h4>{x.t}</h4>
                  <p>{x.b}</p>
                  <p className="why"><b>Why:</b> {x.why}</p>
                  {IS_INTERNAL && x.needs ? <p className="needs"><b>Needs:</b> {x.needs}</p> : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function SiteBreakout() {
  const S = AI.site;
  return (
    <section id="site" className="bk" aria-labelledby="site-t">
      <div className="bk-top">
        <img className="hero-wm" src={MONO} alt="" aria-hidden="true" />
        <div className="wrap">
          <span className="bk-k">{S.kicker}</span>
          <h2 className="bk-t" id="site-t">{S.title}</h2>
          <p className="bk-l">{S.lede}</p>
          <ul className="bk-f" role="list">
            {S.figures.map((f) => <li key={f.l}><b>{f.v}</b><span>{f.l}</span><small>{f.c}</small></li>)}
          </ul>
        </div>
      </div>
      <div className="bk-body">
        <div className="wrap">
          <SiteReach />
          <div className="bk-grid">
            <div className="card">
              <Head title={S.timeline.title} sub={S.timeline.sub} />
              {S.timeline.months.map((m) => {
                const items = m.items.filter((x) => IS_INTERNAL || !("internal" in x && x.internal));
                return items.length ? (
                  <div key={m.m}>
                    <h3 className="tl-m">{m.m}</h3>
                    <ol className="tl" role="list">
                      {items.map((x) => {
                        const int = "internal" in x && x.internal;
                        return (
                          <li key={x.t} className={int ? "int" : undefined}>
                            <div className="tl-h">
                              {x.d ? <span className="tl-d">{x.d}</span> : null}
                              <span className="tl-t">{x.t}</span>
                              <span className="tl-g">{x.tag}</span>
                              {int ? <span className="tl-x">Internal</span> : null}
                            </div>
                            <p className="tl-b">{x.b}</p>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                ) : null;
              })}
            </div>
            <div className="bk-col">
              <ServiceWords />
              <div className="card">
                <Head title={S.stands.title} sub={S.stands.sub} />
                <ul className="sg" role="list">
                  {S.stands.items.map((x) => <li key={x.t}><span className="sg-t">{x.t}</span><span className="sg-v">{x.v}</span><span className="sg-b">{x.b}</span></li>)}
                </ul>
              </div>
            </div>
          </div>
          {IS_INTERNAL ? (
            <div className="ch-int bk-int">
              <h4>{S.open.title}</h4>
              <ol>{S.open.items.map((x) => <li key={x.t}><b>{x.t}.</b> {x.b}</li>)}</ol>
              <h4 style={{ marginTop: 18 }}>{S.open.audit.title}</h4>
              <table className="au">
                <thead><tr><th scope="col">Priority</th><th scope="col">Status</th><th scope="col">Where it stands</th></tr></thead>
                <tbody>{S.open.audit.rows.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
              </table>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ---------- the page ---------- */
export default function ChatGPTPage() {
  const C = AI;
  return (
    <div className="ai">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <h1 className="sr">{C.client} in ChatGPT: {C.hero.headline}</h1>

      <header className="top">
        <div className={`wrap top-in${IS_INTERNAL ? " nav-row" : ""}`}>
          <div className="brand">
            <a className="brand-a" href="#top" aria-label={`${C.client}, back to the top`}>
              <img src={MONO} alt="" width={40} height={40} />
              <b>{C.client}</b>
            </a>
            <small className="brand-s"><span>ChatGPT report</span>{IS_INTERNAL ? <i className="badge">Internal</i> : null}<a href="/">Weekly report</a></small>
          </div>
          <nav className="links" aria-label="Report sections">
            {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
          </nav>
        </div>
      </header>

      <section className="hero" id="top" aria-label="Summary">
        <img className="hero-wm" src={MONO} alt="" aria-hidden="true" />
        <div className="wrap">
          <p className="hero-k">{C.hero.kicker}</p>
          <h2 className="hero-h">{C.hero.headline}</h2>
          <p className="hero-d">{C.hero.deck}</p>
          <p className="hero-m">{C.hero.meta}</p>
          <p className="hero-gos"><a className="hero-go" href="#nycds">{C.hero.go} <span aria-hidden="true">&rarr;</span></a><a className="hero-go" href="#site">{C.hero.go2} <span aria-hidden="true">&rarr;</span></a></p>
          {IS_INTERNAL ? <p className="hero-note">{C.hero.internalNote}</p> : null}
          <p className="path-t" id="path-t">{C.pathTitle}</p>
          <ol className="path" role="list" aria-labelledby="path-t">
            {C.path.map((s) => (
              <li key={s.href}>
                <a href={s.href}>
                  <span className="p-step">{s.step}</span>
                  <span className="p-v">{s.v}</span>
                  <span className="p-l">{s.label}</span>
                  <span className="p-s">{s.sub}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <main>
        <Flow />
        <Chapter id="questions" {...C.questions} figs={<><QuestionProfile /><Excerpts /></>} />
        <Chapter id="searches" {...C.searches} wash figs={<><SearchKinds /><SearchTerms /></>} />
        <Chapter id="sources" {...C.sources} figs={<><SourceKinds /><TopSites /></>} />
        <Chapter id="names" {...C.names} wash figs={<><Heatmap /><Tail /></>} wide={<Strips />} />
        <Chapter id="reasons" {...C.reasons} figs={<><Reasons /><Quotes /></>} />
        <section id="learned" className="sec sec-wash" aria-labelledby="learned-t">
          <div className="wrap">
            <div className="sec-head">
              <h2 className="sec-t" id="learned-t">{C.learned.title}</h2>
              <p className="sec-lede">{C.learned.lede}</p>
            </div>
            <ol className="lr" role="list">
              {C.learned.items.map((x, i) => (
                <li key={x.t}>
                  <span className="lr-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="lr-t">{x.t}</h3>
                  <p className="lr-v">{x.v}</p>
                  <p className="lr-vl">{x.vl}</p>
                  <ul className="lr-pts" role="list">{x.pts.map((y) => <li key={y}>{y}</li>)}</ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CitedBreakout />

        <Chapter id="nycds" {...C.nycds} figs={
          <>
            <Alignment />
            <GptVisits />
            {IS_INTERNAL ? <div className="ch-int"><h4>Internal</h4>{C.nycds.internal.map((p) => <p key={p}>{p}</p>)}</div> : null}
          </>
        } />

        <SiteBreakout />

        <BuildSection />

        {has("moves") ? (
          <section id="moves" className="sec sec-wash" aria-labelledby="moves-t">
            <div className="wrap">
              <div className="sec-head">
                <h2 className="sec-t" id="moves-t">{C.moves.title}</h2>
                <p className="sec-lede">{C.moves.lede}</p>
              </div>
              <div className="att">
                {C.moves.items.map((a) => <div className="att-i" key={a.t}><h3 className="att-t">{a.t}</h3><p className="att-b">{a.b}</p></div>)}
              </div>
            </div>
          </section>
        ) : null}

        {has("notes") ? (
          <section id="notes" className="sec" aria-labelledby="notes-t">
            <div className="wrap">
              <div className="sec-head">
                <h2 className="sec-t" id="notes-t">{C.notes.title}</h2>
                <p className="sec-lede">{C.notes.lede}</p>
              </div>
              <div className="att">
                {C.notes.items.map((a) => <div className="att-i" key={a.t}><h3 className="att-t">{a.t}</h3><p className="att-b">{a.b}</p></div>)}
              </div>
            </div>
          </section>
        ) : null}

        <section id="detail" className="sec sec-wash" aria-labelledby="detail-t">
          <div className="wrap">
            <div className="sec-head">
              <h2 className="sec-t" id="detail-t">{C.detail.title}</h2>
              <p className="sec-lede">{C.detail.lede}</p>
            </div>
            <div className="dt">
              {C.detail.panels.map((p) => (
                <details key={p.id}>
                  <summary>{p.title}</summary>
                  <div className="dt-p">
                    {p.rows.length ? <table className="kvt"><tbody>{p.rows.map((row) => <tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td></tr>)}</tbody></table> : null}
                    {p.faq.map((f) => <div className="faq" key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
                    {"table" in p ? (
                      <div className="wt-w">
                        <table className="wt">
                          <caption className="sr">Every week, {C.period}</caption>
                          <thead><tr>{C.detail.weekCols.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                          <tbody>
                            {FIG.weekly.map((w) => (
                              <tr key={w.week}>
                                <td>{shortDate(w.week)}</td>
                                <td>{MODEL_LABEL(w.model === "not reported" ? "" : w.model)}</td>
                                <td>{w.practices}</td>
                                <td>{w.sources}</td>
                                <td>{w.searched === null ? "–" : `${w.searched} of 5`}</td>
                                {IS_INTERNAL ? <><td>{w.yoastFound}</td><td>{w.nycds}</td></> : null}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : null}
                    {"table" in p ? <p className="fn">{C.detail.weekNote}</p> : null}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <span>{C.footer}</span>
          <img src={MONO} alt="" aria-hidden="true" width={44} height={44} />
          <span>Prepared by {C.studio}</span>
        </div>
      </footer>
    </div>
  );
}
