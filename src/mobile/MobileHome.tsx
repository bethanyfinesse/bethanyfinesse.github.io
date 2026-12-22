import { useEffect, useRef, useState } from "react";
import { CONTACT, WORK } from "../content";
import { Link } from "../router";
import { gmail } from "../sections/LetsTalk";
import assets from "../sections/aboutData.json";
import { Arrow } from "./Arrow";
import "./mobile.css";

const R = "/images/redesign";
const INK = "/images/ink-home";
type Role = (string | number)[];
type Group = [string, Role[]];

const CHAPTERS = ["Hi", "Experience", "Leadership", "Awards"];
/** where each photo is centered, same as the desktop about section */
const FOCUS: Record<string, string> = {
  "about-art/leadGallery-0-0.webp": "50% 19%", "about-art/leadGallery-0-1.webp": "50% 40%", "about-art/leadGallery-0-3.webp": "70% 50%",
  "about-art/leadGallery-1-0.webp": "50% 55%", "about-art/leadGallery-1-1.webp": "50% 38%", "about-art/leadGallery-1-2.webp": "50% 22%",
  "about-art/awardGallery-0-0.webp": "50% 38%", "about-art/awardGallery-1-0.webp": "50% 72%", "about-art/awardGallery-3-0.webp": "50% 30%",
};
const img = (p: string) => ({ src: `/${p}`, style: { objectPosition: FOCUS[p] || "50% 50%" } });

function Roles({ roles }: { roles: Role[] }) {
  return <>{roles.map((r) => (
    <div className="m-role" key={String(r[0])}>
      <p className="m-role__t"><strong>{r[0]}</strong><span>{r[1]}</span></p>
      <p>{r[2]}</p>
      {r[3] ? <small>{r[3]}</small> : null}
    </div>
  ))}</>;
}

/* ── about: four chapters you swipe through (or tap a pill) ── */
function About() {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const exp = assets.data[0].groups as Group[];
  const lead = assets.data[1].groups as Group[];
  const awards = assets.data[2].groups[0][1] as Role[];

  const onScroll = () => {
    const t = track.current; if (!t) return;
    const card = t.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 12 : t.clientWidth;
    setAt(Math.max(0, Math.min(CHAPTERS.length - 1, Math.round(t.scrollLeft / step))));
  };
  const show = (i: number) => {
    const t = track.current, card = t?.children[i] as HTMLElement | undefined;
    if (t && card) t.scrollTo({ left: card.offsetLeft - t.offsetLeft - 20, behavior: "smooth" });
  };

  return (
    <section id="about" className="m-sec m-about" aria-label="About Bethany Finesse">
      <div className="m-pills" role="tablist" aria-label="About chapters">
        {CHAPTERS.map((c, i) => (
          <button key={c} role="tab" aria-selected={at === i} className={at === i ? "is-on" : undefined} onClick={() => show(i)}>{c}</button>
        ))}
      </div>
      <div className="m-track" ref={track} onScroll={onScroll}>
        <article className="m-card">
          <div className="m-cam"><img className="m-cam__shell" src={`${R}/silver-extra-1.webp`} alt="" /><img className="m-cam__photo" src="/about-art/hi-landscape.webp" alt="Bethany Finesse" /></div>
          <p className="m-card__k">( hi, i’m bethany )</p>
          <h2 className="m-card__h">designer, developer &amp; <b>creative.</b></h2>
          <p>I study <b>computer engineering at the University of North Texas</b> and have been designing since 8th grade. I’m <b>creative and technical</b>. I design websites, flyers, logos — just about anything you can picture. And because I code, I can build the websites and apps I design, too.</p>
          <p className="m-caps">software engineering co-op @ givelify · pr chair @ nsbe · president @ <span className="m-keep">herScript</span></p>
          <div className="m-row2">
            <a className="m-btn" href={CONTACT.linkedin} target="_blank" rel="noreferrer">linkedin<Arrow dir="out" /></a>
            <a className="m-btn" href={gmail("")} target="_blank" rel="noreferrer">email<Arrow dir="out" /></a>
          </div>
        </article>

        <article className="m-card">
          <p className="m-card__k">( experience )</p>
          <h2 className="m-card__h">Engineering meets <b>design.</b></h2>
          {exp.map(([org, roles]) => <div className="m-group" key={org}><h3>{org}</h3><Roles roles={roles} /></div>)}
          <div className="m-group"><h3>Education</h3>
            <p className="m-edu">University of North Texas · B.S. computer engineering</p>
            <p className="m-edu">Collin College · A.S. computer science</p>
          </div>
        </article>

        <article className="m-card">
          <p className="m-card__k">( leadership )</p>
          <h2 className="m-card__h">Creating <b>community.</b></h2>
          {lead.map(([org, roles], i) => (
            <div className="m-group" key={org}>
              <h3 className={org === "herScript" ? "m-keep" : undefined}>{org}</h3>
              <div className="m-strip">{assets.leadGallery[i]?.map((p, j) => <img key={p} {...img(p)} alt={`${org} photograph ${j + 1}`} loading="lazy" />)}</div>
              <Roles roles={roles} />
            </div>
          ))}
        </article>

        <article className="m-card">
          <p className="m-card__k">( awards )</p>
          <h2 className="m-card__h">Making things <b>happen.</b></h2>
          {awards.map((a, i) => (
            <div className="m-award" key={String(a[0])}>
              {assets.awardGallery[i]?.[0] && <img {...img(assets.awardGallery[i][0])} alt={`${a[0]} photograph`} loading="lazy" />}
              <p className="m-role__t"><strong>{a[0]}</strong></p>
              <small>{a[1]}</small>
              {a[2] ? <p>{a[2]}</p> : null}
            </div>
          ))}
        </article>
      </div>
      <div className="m-dots" aria-hidden="true">{CHAPTERS.map((c, i) => <i key={c} className={at === i ? "is-on" : undefined} />)}</div>
    </section>
  );
}

/* ── what i do ── */
function Services() {
  const [after, setAfter] = useState(true);
  return (
    <section id="what-i-do" className="m-sec" aria-labelledby="m-wid">
      <div className="m-pad">
        <p className="m-paren">( services )</p>
        <h2 id="m-wid" className="m-hd">what i <b>do.</b></h2>
        <p className="m-lead">Website redesigns, digital experiences, and just about anything else you can picture.</p>
      </div>
      <article className="m-svc">
        <span className="m-svc__n">( 01 )</span>
        <h3>website <b>redesigns.</b></h3>
        <p className="m-meta">web design &amp; development</p>
        <p>Your website should be <b>easy to use</b> and look like your brand. I redesign it — and I can build it, too.</p>
        <div className="m-ba">
          <img src={`${R}/portfolio-old.webp`} alt="My old portfolio homepage" className={after ? undefined : "is-on"} loading="lazy" />
          <img src={`${R}/portfolio-new.webp`} alt="My redesigned portfolio homepage" className={after ? "is-on" : undefined} loading="lazy" />
        </div>
        <div className="m-seg" role="group" aria-label="My portfolio: before or after">
          <button aria-pressed={!after} onClick={() => setAfter(false)}>before</button>
          <button aria-pressed={after} onClick={() => setAfter(true)}>after</button>
        </div>
        <Link className="m-btn m-btn--fill" to="/?topic=a%20website%20redesign#lets-talk" onClick={() => sessionStorage.setItem("topic", "a website redesign")}>start a redesign<Arrow /></Link>
        <Link className="m-btn" to="/work/portfolio-redesign">see my portfolio redesign<Arrow /></Link>
      </article>
      <article className="m-svc">
        <span className="m-svc__n">( 02 )</span>
        <h3>anything you can <b>picture.</b></h3>
        <p className="m-meta">design &amp; creative work</p>
        <p>Apps, flyers, social posts, and event graphics. If it isn’t a website redesign, <b>ask anyway</b> — I probably can.</p>
        <Link className="m-btn m-btn--fill" to="/?topic=a%20request#lets-talk" onClick={() => sessionStorage.setItem("topic", "a request")}>send a request<Arrow /></Link>
        <Link className="m-btn" to="/#work">explore my work<Arrow /></Link>
      </article>
    </section>
  );
}

/* ── featured work: swipe through the three projects ── */
const TAG: Record<string, string> = { bridgemind: "( app )", doable: "( app )", aimend: "( prototype )" };
const BOLD: Record<string, string> = { bridgemind: "international students", doable: "fit the time you have", aimend: "Water-use estimates" };
function Tagline({ slug, text }: { slug: string; text: string }) {
  const b = BOLD[slug], i = b ? text.indexOf(b) : -1;
  return i < 0 ? <>{text}</> : <>{text.slice(0, i)}<b>{b}</b>{text.slice(i + b.length)}</>;
}
function Work() {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const projects = ["bridgemind", "doable", "aimend"].map((s) => WORK.find((p) => p.slug === s)!).filter(Boolean);
  const onScroll = () => {
    const t = track.current, card = t?.firstElementChild as HTMLElement | null;
    if (t && card) setAt(Math.max(0, Math.min(projects.length - 1, Math.round(t.scrollLeft / (card.offsetWidth + 12)))));
  };
  return (
    <section id="work" className="m-sec" aria-labelledby="m-work">
      <div className="m-pad">
        <p className="m-paren">( three projects )</p>
        <h2 id="m-work" className="m-hd">featured <b>work.</b></h2>
      </div>
      <div className="m-track m-track--work" ref={track} onScroll={onScroll}>
        {projects.map((p) => (
          <Link key={p.slug} to={`/work/${p.slug}`} className="m-proj" aria-label={`${p.name} case study`}>
            <div className={`m-proj__art m-proj__art--${p.slug}`}>
              {p.slug === "aimend"
                ? <img src="/images/projects/aimend-clean-dashboard.webp" alt="" loading="lazy" />
                : (p.slug === "doable" ? ["discovery", "welcome", "garden"] : ["community", "welcome", "matches"]).map((s) => <img key={s} src={`${R}/silver-${p.slug}-${s}.webp`} alt="" loading="lazy" />)}
            </div>
            <div className="m-proj__t">
              <h3>{p.name}<span>{TAG[p.slug]}</span></h3>
              <p className="m-meta">{p.kind}</p>
              <p><Tagline slug={p.slug} text={p.tagline} /></p>
              <span className="m-btn m-btn--fill">view case study<Arrow /></span>
            </div>
          </Link>
        ))}
      </div>
      <div className="m-dots" aria-hidden="true">{projects.map((p, i) => <i key={p.slug} className={at === i ? "is-on" : undefined} />)}</div>
    </section>
  );
}

/* ── let's talk ── */
function Talk() {
  const [topic, setTopic] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const pick = () => { const t = sessionStorage.getItem("topic"); if (t) { setTopic(t); sessionStorage.removeItem("topic"); } };
    pick(); const id = setInterval(pick, 600); addEventListener("popstate", pick);
    return () => { clearInterval(id); removeEventListener("popstate", pick); };
  }, []);
  const copy = async () => {
    try { await navigator.clipboard.writeText(CONTACT.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* keep the address visible */ }
  };
  return (
    <section id="lets-talk" className="m-sec m-talk" aria-labelledby="m-talk">
      <div className="m-pad">
        <p className="m-paren">( say hi )</p>
        <h2 id="m-talk" className="m-hd">let’s <b>talk.</b></h2>
        <a className="m-btn m-btn--fill m-btn--big" href={gmail(topic)} target="_blank" rel="noreferrer">email me<Arrow /></a>
        {topic && <p className="m-mono m-topic">( about: {topic} · <button type="button" onClick={() => setTopic("")}>change</button> )</p>}
        <p className="m-mono">( opens gmail with my email filled in · i reply within {CONTACT.replyTime} )</p>
        <div className="m-list">
          <button type="button" onClick={copy}>{CONTACT.email}<span className="m-mono" aria-live="polite">{copied ? "copied" : "copy"}</span></button>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">linkedin<Arrow dir="out" /></a>
          <a href={CONTACT.resume} download="Bethany_Finesse_Resume.pdf">résumé.pdf<Arrow dir="down" /></a>
        </div>
      </div>
      <div className="m-foot m-mono"><span>© {new Date().getFullYear()}</span><Link to="/#top">back to top<Arrow dir="up" /></Link></div>
      <div className="m-sign" role="img" aria-label="bethany finesse.">
        <img src={`${R}/sign-bethany-v9.webp`} alt="" loading="lazy" />
        <img src={`${R}/sign-finesse-v9.webp`} alt="" loading="lazy" />
      </div>
    </section>
  );
}

/** The phone homepage: same brand, built for thumbs. Desktop keeps its own layout. */
export function MobileHome() {
  return (
    <div className="m-home">
      <section id="top" className="m-cover" aria-label="intro">
        <p className="m-cover__lead"><span className="m-sr">( the portfolio of )</span><img src={`${INK}/cover-lead-v9.webp`} alt="" width={912} height={126} /></p>
        <h1 className="m-cover__name"><span className="m-sr">bethany finesse.</span>
          <img src={`${INK}/cover-bethany-v9.webp`} alt="" width={2777} height={773} fetchPriority="high" />
          <img className="m-cover__last" src={`${INK}/cover-finesse-v9.webp`} alt="" width={2642} height={656} fetchPriority="high" />
        </h1>
        <p className="m-cover__sig"><span className="m-sr">( not your average one, of course. )</span><img src={`${INK}/cover-sig-v9.webp`} alt="" width={764} height={134} /></p>
      </section>
      <About />
      <Services />
      <Work />
      <Talk />
    </div>
  );
}
