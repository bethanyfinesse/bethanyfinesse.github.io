import { usePhone } from "../hooks/usePhone";
import { MobileHome } from "../mobile/MobileHome";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Motion } from "../redesign/Motion";
import { BUDGET_BUDDY, CAFE_LUNA, CONTACT, WORK, type WorkProject } from "../content";
import { Img, Sticker, useInk } from "../components/ui";
import { ProjectMockup } from "../components/ProjectMockup";
import { projectDemos } from "../components/ProjectDemo";
import { ProjectWalkthrough } from "../components/ProjectWalkthrough";
import "./featuredEditorial.css";
import { Link } from "../router";
import { useReveal } from "../hooks/useReveal";
import { Landing } from "../sections/Landing";
import { About } from "../sections/About";
import { WhatIDo } from "../sections/WhatIDo";
import { Work } from "../sections/Work";
import { LetsTalk } from "../sections/LetsTalk";

const setTitle = (t: string) => { document.title = t; };

export function Home() {
  useEffect(() => setTitle("Bethany Finesse — designer + developer"), []);
  const phone = usePhone();
  return phone ? <MobileHome /> : <DesktopHome />;
}

function DesktopHome() {
  useReveal();
  return (
    <>
      <Motion />
      <Landing />
      <About />
      <WhatIDo />
      <Work />
      <LetsTalk />
    </>
  );
}

/* ── Case studies: one shared layout so every case study feels like the rest of the site ── */
type Tab = { key: string; label: string; title?: string; body: string };
/** a see-through glass folder: one rounded shape with a tab on top (drawn to the exact size, so no sharp corners) */
function Folder({ label, children }: { label: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [d, setD] = useState("");
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const draw = () => {
      const w = el.offsetWidth, h = el.offsetHeight, th = 46, r = 26, tx = 28, tw = Math.min(300, w * 0.55);
      setD(`M0 ${th + r} Q0 ${th} ${r} ${th} L${tx} ${th} C${tx + 14} ${th} ${tx + 10} 0 ${tx + 30} 0 L${tx + tw - 30} 0 C${tx + tw - 10} 0 ${tx + tw - 14} ${th} ${tx + tw} ${th} L${w - r} ${th} Q${w} ${th} ${w} ${th + r} L${w} ${h - r} Q${w} ${h} ${w - r} ${h} L${r} ${h} Q0 ${h} 0 ${h - r} Z`);
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="folder2" ref={ref} style={d ? { clipPath: `path("${d}")` } : undefined}>
      <svg className="folder2__line" aria-hidden focusable="false"><path d={d} /></svg>
      <span className="folder2__tab">{label}</span>
      <div className="folder2__body">{children}</div>
    </div>
  );
}

export function FeaturedCaseStudy({ project }: { project: WorkProject }) {
  const { name, kind, description, contribution, tags, challenge, design, chapters, display } = project;
  const Demo = projectDemos[project.slug];
  const next = WORK[(WORK.indexOf(project) + 1) % WORK.length];
  const gallery = useRef<HTMLDivElement>(null);
  const [first, second, outcome] = chapters;
  const moveGallery = (direction: number) => {
    const el = gallery.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.75, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  useEffect(() => setTitle(`${name} — case study · Bethany Finesse`), [name]);
  useReveal([project.slug]);

  return (
    <article className={`featured-case featured-editorial featured-editorial--${project.slug}`} aria-labelledby="featured-case-title">
      <header className="featured-case__header" data-reveal>
        <Link to="/#work" className="link">← featured work</Link>
        <h1 id="featured-case-title" className="glass glass--maroon title cs__title">{name}</h1>
        <p className="cs__meta">{kind}</p>
        <p className="featured-editorial__statement">{project.tagline}</p>
        <p className="body">{description.charAt(0).toUpperCase() + description.slice(1)}</p>
        {contribution && <p className="small featured-case__contribution">{contribution}</p>}
        <div className="row cs__chips">{tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}</div>
        {Demo && <a href="#try-prototype" className="link">Try the prototype ↓</a>}
      </header>
      <figure className="featured-case__cover" data-reveal>
        <ProjectMockup project={project} hero />
        <figcaption>{name} · hackathon prototype</figcaption>
      </figure>
      <section className="featured-case__section featured-case__brief" aria-labelledby="featured-brief-title" data-reveal>
        <div>
          <p className="featured-case__eyebrow">01 / The challenge</p>
          <h2 id="featured-brief-title">The hackathon brief.</h2>
          <p className="cs__meta">{challenge.event}</p>
        </div>
        <p className="body">{challenge.prompt}</p>
      </section>
      <section className="featured-case__section featured-editorial__thinking" aria-labelledby="featured-thinking-title">
        <div data-reveal>
          <p className="featured-case__eyebrow">02 / Our approach</p>
          <h2 id="featured-thinking-title">{first.title}</h2>
          <p className="body">{first.body}</p>
        </div>
        <div data-reveal>
          <h3>{second.title}</h3>
          <p className="body">{second.body}</p>
        </div>
      </section>
      <section className="featured-case__section" aria-labelledby="featured-design-title">
        <p className="featured-case__eyebrow">03 / Design direction</p>
        <h2 id="featured-design-title">{design.title}</h2>
        <p className="body">{design.rationale}</p>
        <div className="featured-case__design">
          <div className="featured-case__specimen">
            <h3>Color palette</h3>
            <ul className="featured-case__swatches">
              {design.colors.map(({ name: colorName, hex }) => (
                <li key={hex}>
                  <span className="featured-case__swatch" style={{ backgroundColor: hex }} aria-hidden />
                  <strong>{colorName}</strong>
                  <code>{hex}</code>
                </li>
              ))}
            </ul>
          </div>
          <div className="featured-case__specimen">
            <h3>Typography</h3>
            {design.typography.map(({ name: fontName, use, family, sample, specimen }) => (
              <div key={fontName} className="featured-case__type">
                {specimen
                  ? <Img className="featured-case__type-sample" src={specimen} alt={sample} />
                  : <span style={{ fontFamily: family }}>{sample}</span>}
                <p><strong>{fontName}</strong> · {use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="featured-case__section" aria-labelledby="featured-walkthrough-title">
        <p className="featured-case__eyebrow">04 / Product decisions</p>
        <h2 id="featured-walkthrough-title">The details that make it work.</h2>
        {display === "extension" && <p className="body">The walkthrough uses screens recreated from the hackathon recording. Original frames are linked at each step.</p>}
        <ProjectWalkthrough project={project} />
      </section>
      {Demo && (
        <section className="featured-case__section project-demo-section" id="try-prototype" aria-labelledby="project-demo-title">
          <p className="featured-case__eyebrow">05 / Interactive demo</p>
          <h2 id="project-demo-title">Try the prototype.</h2>
          <Demo />
        </section>
      )}
      <section className="featured-case__section featured-editorial__gallery" aria-labelledby="featured-gallery-title">
        <div className="featured-editorial__gallery-head">
          <div><p className="featured-case__eyebrow">Up close</p><h2 id="featured-gallery-title">A closer look.</h2></div>
          <div className="featured-editorial__controls">
            <button type="button" className="link" aria-label="Previous screens" onClick={() => moveGallery(-1)}>←</button>
            <button type="button" className="link" aria-label="Next screens" onClick={() => moveGallery(1)}>→</button>
          </div>
        </div>
        <div className={`featured-editorial__rail featured-editorial__rail--${display}`} ref={gallery} tabIndex={0} role="region" aria-label={`${name} screen gallery`}>
          {project.screens.map(screen => <figure key={screen.src}><a href={screen.fullSrc || screen.src} target="_blank" rel="noreferrer"><Img src={screen.src} alt={screen.alt} /></a><figcaption>{screen.caption}</figcaption></figure>)}
        </div>
      </section>
      <section className="featured-case__section featured-case__brief" aria-labelledby="featured-outcome-title">
        <div><p className="featured-case__eyebrow">06 / Outcome</p><h2 id="featured-outcome-title">{outcome.title}</h2></div>
        <p className="body">{outcome.body}</p>
      </section>
      <footer className="featured-case__next">
        <Link to="/#work" className="link">← All featured work</Link>
        <Link to={`/work/${next.slug}`} className="link">Next · {next.name} →</Link>
      </footer>
    </article>
  );
}

function CaseStudy(props: {
  back: { to: string; label: string };
  title: string; meta: string; summary: string; chips: string[];
  cta: ReactNode; links?: ReactNode;
  tabs: Tab[]; startTab?: number;
  media: "device" | "browser"; shots: (tab: number) => string[]; url?: string;
  sticker?: string;
}) {
  const [tab, setTab] = useState(props.startTab ?? 0);
  const [shot, setShot] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  useInk(tabsRef, tab);
  const shots = props.shots(tab);
  const t = props.tabs[tab];
  useEffect(() => setShot(0), [tab]);
  return (
    <section className="cs" aria-label={`${props.title} case study`}>
      <div className="cs__side" data-reveal>
        <Link to={props.back.to} className="link">← {props.back.label}</Link>
        <h1 className="glass glass--maroon title cs__title">{props.title}</h1>
        <p className="cs__meta">{props.meta}</p>
        <p className="body">{props.summary}</p>
        <div className="row cs__chips">{props.chips.map((c) => <span key={c} className="chip">{c}</span>)}</div>
        <div className="row">{props.cta}{props.links}</div>
      </div>

      <div className="cs__main" data-reveal>
        <Folder label={<>case study · <b>{props.title.toLowerCase()}</b></>}>
          <div className="cs__media">
            {props.media === "device" ? (
              <div className="cs__shot"><Img key={shots[shot]} src={shots[shot]} alt={`${t.label} ${shot + 1}`} className="fade-in" fallback="frame" /></div>
            ) : (
              <div className="browser">
                <div className="browser__bar" aria-hidden><i /><i /><i /><span className="browser__url">{props.url}</span></div>
                <div className="browser__screen"><Img key={shots[shot]} src={shots[shot]} alt={`${props.title} screen ${shot + 1}`} className="fade-in" /></div>
              </div>
            )}
            <div className="browser__dots" role="tablist" aria-label="images">
              {shots.map((src, n) => (
                <button key={src} role="tab" aria-selected={n === shot} aria-label={`image ${n + 1}`} className={`dot ${n === shot ? "is-on" : ""}`} onClick={() => setShot(n)} />
              ))}
            </div>
          </div>

          <div className="switcher cs__tabs" role="tablist" aria-label="case study chapters" ref={tabsRef}>
            <span className="ink" aria-hidden />
            {props.tabs.map((x, i) => (
              <button key={x.key} role="tab" aria-selected={i === tab} className={`switcher__tab ${i === tab ? "is-on" : ""}`} onClick={() => setTab(i)}>
                0{i + 1} {x.label.replace(/^0\d\s/, "")}
              </button>
            ))}
            <span className="switcher__spacer" />
            <span className="switcher__count">0{tab + 1}/0{props.tabs.length}</span>
          </div>
          <div className="cs__text slide" key={t.key} role="tabpanel">
            <h2 className="panel__title">{t.title ?? t.label}</h2>
            <p className="body">{t.body}</p>
            {tab < props.tabs.length - 1 && <button className="link" onClick={() => setTab(tab + 1)}>next: {props.tabs[tab + 1].label.replace(/^0\d\s/, "")} <span className="arr" aria-hidden>→</span></button>}
          </div>
        </Folder>
      </div>
      {props.sticker && <Sticker name={props.sticker} className="float cs__sticker" />}
    </section>
  );
}

export function CafeLuna() {
  useEffect(() => setTitle("Café Luna — case study · Bethany Finesse"), []);
  useReveal();
  return (
    <CaseStudy
      back={{ to: "/#work", label: "all work" }}
      title={CAFE_LUNA.title} meta={CAFE_LUNA.meta} summary={CAFE_LUNA.summary} chips={CAFE_LUNA.chips}
      cta={<Link to="/?topic=a%20website%20redesign#lets-talk" className="btn btn--primary" onClick={() => sessionStorage.setItem("topic", "a website redesign")}>want one like this? <span className="arr" aria-hidden>→</span></Link>}
      tabs={CAFE_LUNA.tabs} startTab={0}
      media="device" shots={(i) => [1, 2, 3].map((n) => `/images/case-studies/cafe-luna-${CAFE_LUNA.tabs[i].key}-${n}.png`)}
      sticker="ivory-hibiscus"
    />
  );
}

export function BudgetBuddy() {
  useEffect(() => setTitle("Budget Buddy — project · Bethany Finesse"), []);
  useReveal();
  return (
    <CaseStudy
      back={{ to: "/#work", label: "all work" }}
      title={BUDGET_BUDDY.title} meta="app · 2026" summary={BUDGET_BUDDY.summary} chips={BUDGET_BUDDY.tags}
      cta={<a className="btn btn--primary" href={CONTACT.github} target="_blank" rel="noreferrer">view the code <span className="arr" aria-hidden>↗︎</span></a>}
      tabs={BUDGET_BUDDY.tabs}
      media="browser" url="budget-buddy.app" shots={() => [1, 2, 3, 4].map((n) => `/images/projects/budget-buddy-${n}.png`)}
      sticker="zebra-star"
    />
  );
}

export function NotFound() {
  useEffect(() => setTitle("not found · Bethany Finesse"), []);
  return (
    <section className="nf">
      <h1 className="glass glass--maroon">404</h1>
      <p className="body">this page wandered off. let's get you home.</p>
      <Link to="/" className="btn btn--primary">← back home</Link>
    </section>
  );
}
