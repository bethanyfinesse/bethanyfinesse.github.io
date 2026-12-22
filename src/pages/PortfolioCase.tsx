import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "../router";
import "./portfolioCase.css";

const IMG = "/images/projects/portfolio/";

const OLD_TABS = [
  ["old-about", "About tab of the old portfolio: a bio card and skill chips"],
  ["old-experience", "Experience tab of the old portfolio: retail roles as text cards"],
  ["old-projects", "Projects tab of the old portfolio: three text cards with GitHub links"],
  ["old-designs", "Designs tab of the old portfolio: two design cards"],
] as const;

const PROBLEMS = [
  ["Everything weighed the same.", "Seven tabs sat side by side in one bar (About, Experience, Projects, Designs, Achievements, Community and Education), so the work was one tab out of seven."],
  ["It told more than it showed.", "Projects were text cards with tech chips. You had to read about the work instead of seeing it."],
  ["It didn’t sound like me.", "Clean, but generic: default type on off-white with one blue accent. Nothing about it said “designer.”"],
] as const;

const CHANGES = [
  { n: "01", name: "The cover", title: "Open with a point of view.", img: "new-cover",
    text: "The first screen is now just my name, hand-inked in white on wine, with “the portfolio of” and “not your average one, of course.” around it. It sets the tone before you scroll.",
    alt: "New portfolio cover: bethany finesse. in inked white letters on wine" },
  { n: "02", name: "Structure", title: "Seven tabs became four sections.", img: "new-wid",
    text: "About, What I do, Featured work and Let’s talk: one scroll, in the order a visitor actually needs them. Services come before projects so people know what to ask me for.",
    alt: "What I do section: website redesigns beside a before and after laptop" },
  { n: "03", name: "About", title: "A story you click through.", img: "new-about",
    text: "Hi, Experience, Leadership and Awards live on one white sheet. Each tab swaps in an object (a camera, an ID badge, a camcorder or a media player) holding a real photo.",
    alt: "About sheet with a silver camera showing Bethany's photo" },
  { n: "04", name: "The work", title: "Show the work on real devices.", img: "new-work",
    text: "Every project now leads with its screens: phone trios for the apps, a laptop for AiMEND, and a before/after slider you can drag.",
    alt: "Featured work: BridgeMind and Doable phone trios on wine" },
  { n: "05", name: "Contact", title: "One big way to reach me.", img: "new-talk",
    text: "One big [ Email me → ] opens a Gmail draft with my email already filled in. LinkedIn and my résumé sit right under it, and a phone hangs off the edge of the page.",
    alt: "Let's talk section: a big email link and a black phone" },
] as const;

const SYSTEM = [
  ["( Labels )", "Parentheses mark labels, numbers and status."],
  ["[ Actions → ]", "Brackets mark anything you can click."],
  ["CAPS ↓", "All-caps labels start each block."],
] as const;

const COLORS = [["Wine", "#8A3A5F"], ["Sheet", "#FFFFFF"], ["Ink", "#282128"], ["Blush", "#F3BDD7"]] as const;

function Label({ children }: { children: string }) {
  return <p className="pf-label">{children}</p>;
}

export function PortfolioCase() {
  const [pos, setPos] = useState(50);
  const [copied, setCopied] = useState("");
  const page = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = "My portfolio | Redesign case study | Bethany Finesse";
    const el = page.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("pf-in"); io.unobserve(e.target); }
    }), { threshold: .12 });
    el.querySelectorAll("[data-pf]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  async function copy(hex: string) {
    try { await navigator.clipboard.writeText(hex); setCopied(`${hex} copied`); }
    catch { setCopied("Copy isn’t available here. Select the hex code instead."); }
  }

  return (
    <article ref={page} className="pf-case" aria-labelledby="pf-title">
      <header className="pf-hero">
        <Link to="/#what-i-do" className="pf-back">[ ← What I do ]</Link>
        <Label>( Personal project · Redesign · 2026 )</Label>
        <h1 id="pf-title" className="pf-h1">My <b>portfolio.</b></h1>
        <p className="pf-sub">From a résumé on a page to a site that sounds like me.</p>
        <p className="pf-lede">I redesigned and rebuilt my portfolio from scratch, with a new structure, new type and a new voice, so it’s <b>easier to use</b> and actually feels like a designer made it.</p>
        <dl className="pf-facts">
          <div><dt>Role</dt><dd>Design + front end</dd></div>
          <div><dt>Built with</dt><dd>React · Vite · TypeScript</dd></div>
          <div><dt>Type</dt><dd>Instrument Sans · Space Mono</dd></div>
        </dl>
      </header>

      <figure className="pf-compare" data-pf style={{ "--pos": `${pos}%` } as CSSProperties}>
        <div className="pf-compare__frame">
          <img src={"/images/redesign/portfolio-old.webp"} alt="Before: the old portfolio homepage, “I'm Bethany Finesse*”" width={2160} height={1413} />
          <img className="pf-compare__after" src={"/images/redesign/portfolio-new.webp"} alt="After: the new portfolio cover, “the portfolio of bethany finesse.”" width={2160} height={1413} />
          <span className="pf-compare__line" aria-hidden="true"><span>↔︎</span></span>
          <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.currentTarget.value))}
            aria-label="Compare the old and new portfolio" aria-valuetext={`${pos}% before, ${100 - pos}% after`} />
          <span className="pf-tag pf-tag--l" aria-hidden="true">Before</span>
          <span className="pf-tag pf-tag--r" aria-hidden="true">After</span>
        </div>
        <figcaption>( Drag · Before → After )</figcaption>
      </figure>

      <section className="pf-sec" data-pf>
        <Label>01 / Where it started</Label>
        <div className="pf-two">
          <h2 className="pf-h2">One screen, <b>seven tabs.</b></h2>
          <p className="pf-body">My old site opened with “Hello Web, I’m Bethany Finesse*” in heavy black type, with a tab bar along the bottom. Each tab swapped in a stack of cards: a bio and skill chips, my retail jobs, three projects and two design pieces.</p>
        </div>
        <div className="pf-grid4">
          {OLD_TABS.map(([f, alt]) => <img key={f} src={`${IMG}${f}.webp`} alt={alt} width={1440} height={900} loading="lazy" decoding="async" />)}
        </div>
      </section>

      <section className="pf-sec" data-pf>
        <Label>02 / What wasn’t working</Label>
        <ol className="pf-problems">
          {PROBLEMS.map(([t, d], i) => (
            <li key={t}><span className="pf-num">( 0{i + 1} )</span><h3 className="pf-h3">{t}</h3><p className="pf-body">{d}</p></li>
          ))}
        </ol>
      </section>

      <section className="pf-sec" aria-labelledby="pf-changes">
        <Label>03 / What changed</Label>
        <h2 id="pf-changes" className="pf-h2" data-pf>Five <b>big moves.</b></h2>
        {CHANGES.map((c, i) => (
          <div className={"pf-change" + (i % 2 ? " pf-change--flip" : "")} key={c.n} data-pf>
            <div className="pf-change__copy">
              <p className="pf-num">( {c.n} · {c.name} )</p>
              <h3 className="pf-h3">{c.title}</h3>
              <p className="pf-body">{c.text}</p>
            </div>
            <img src={`${IMG}${c.img}.webp`} alt={c.alt} width={1440} height={900} loading="lazy" decoding="async" />
          </div>
        ))}
      </section>

      <section className="pf-sec" data-pf>
        <Label>04 / The details</Label>
        <div className="pf-two">
          <h2 className="pf-h2">Texture, <b>with control.</b></h2>
          <div>
            <p className="pf-body">Every headline is inked: a slightly bled edge with grain inside the letters, so the type feels printed. Body text stays clean so it’s easy to read. Sections drift in as you scroll, and the page respects your system’s reduced-motion setting. There’s also a <b>[ Pause motion ]</b> button at the bottom.</p>
            <p className="pf-body">I checked each round of the design against Nielsen Norman’s usability heuristics: clear status, visible focus for keyboard users, 44px targets and alt text on every image.</p>
          </div>
        </div>
        <div className="pf-stats">
          <div><p className="pf-stat">7 → 4</p><p className="pf-body">Seven tabs became four sections</p></div>
          <div><p className="pf-stat">13.4 → 2.1 MB</p><p className="pf-body">The heaviest case study page, after compressing images</p></div>
        </div>
      </section>

      <section className="pf-sec" data-pf>
        <Label>05 / Visual identity</Label>
        <div className="pf-two">
          <h2 className="pf-h2">Wine, white <b>and ink.</b></h2>
          <ul className="pf-system">{SYSTEM.map(([k, d]) => <li key={k}><span>{k}</span><p className="pf-body">{d}</p></li>)}</ul>
        </div>
        <div className="pf-swatches">
          {COLORS.map(([n, h]) => (
            <button type="button" key={h} onClick={() => copy(h)} aria-label={`Copy ${n} ${h}`}>
              <span className="pf-chip" style={{ background: h }} /><b>{n}</b><span>{h}</span>
            </button>
          ))}
        </div>
        <p className="pf-copied" aria-live="polite">{copied}</p>
        <div className="pf-type">
          <p><span className="pf-type__is">Aa</span><span>Instrument Sans: headlines + body</span></p>
          <p><span className="pf-type__sm">Aa</span><span>Space Mono: notes + captions</span></p>
        </div>
      </section>

      <section className="pf-sec pf-end" data-pf>
        <Label>06 / What’s next</Label>
        <h2 className="pf-h2">Not your average one, <b>of course.</b></h2>
        <div className="pf-actions">
          <Link to="/?topic=a%20website%20redesign#lets-talk" onClick={() => sessionStorage.setItem("topic", "a website redesign")}>[ Start a redesign → ]</Link>
          <a href="https://bethanyfinesse.github.io/BethanyFinessePortfolio/" target="_blank" rel="noreferrer">[ The old site ↗︎ ]</a>
        </div>
      </section>
    </article>
  );
}
