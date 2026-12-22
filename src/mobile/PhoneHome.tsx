import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { CONTACT, WORK } from "../content";
import { Link } from "../router";
import { ph } from "../phone";
import { gmail } from "../sections/LetsTalk";
import assets from "../sections/aboutData.json";
import "./phoneHome.css";

/**
 * Phone homepage — "the desk": the cover, then one sideways desk of Bethany's objects.
 * Each stop = one object on top, its words underneath, the chapter tabs at the bottom.
 * Things react to a tap, swipe or hold; nothing moves on its own.
 */

const R = "/images/redesign";
const INK = "/images/ink-home";
type Role = (string | number)[];
type Group = [string, Role[]];

const buzz = () => { try { navigator.vibrate?.(8); } catch { /* not supported */ } };
const FOCUS: Record<string, string> = {
  "about-art/leadGallery-0-0.webp": "50% 19%", "about-art/leadGallery-0-1.webp": "50% 40%", "about-art/leadGallery-0-3.webp": "70% 50%",
  "about-art/leadGallery-1-0.webp": "50% 55%", "about-art/leadGallery-1-1.webp": "50% 38%", "about-art/leadGallery-1-2.webp": "50% 22%",
  "about-art/awardGallery-0-0.webp": "50% 38%", "about-art/awardGallery-1-0.webp": "50% 72%", "about-art/awardGallery-3-0.webp": "50% 30%",
};
const photo = (p: string) => ({ src: ph(`/${p}`), style: { objectPosition: FOCUS[p] || "50% 50%" } });

function Br({ children }: { children: ReactNode }) {
  return <><span className="d-k" aria-hidden="true">[</span><span className="d-bl">{children}</span><span className="d-k" aria-hidden="true">]</span></>;
}

/** tap a row to read more — one open at a time */
function Rows({ rows }: { rows: { title: ReactNode; sub?: string; meta: string; desc: string }[] }) {
  const [open, setOpen] = useState(-1);
  return (
    <div className="d-rows">
      {rows.map((r, i) => (
        <div className={`d-row${open === i ? " is-open" : ""}`} key={i}>
          <button type="button" aria-expanded={open === i} onClick={() => { buzz(); setOpen(open === i ? -1 : i); }}>
            <span><span className="d-row__t">{r.title}</span>{r.sub && <span className="d-row__s">{r.sub}</span>}</span>
            <span className="d-row__c" aria-hidden="true">+</span>
          </button>
          {open === i && <div className="d-row__p"><p className="d-mono">{r.meta}</p><p>{r.desc}</p></div>}
        </div>
      ))}
    </div>
  );
}
const roleRows = (groups: Group[]) => groups.flatMap(([org, roles]) => roles.map((r) => ({ title: String(r[0]), sub: org, meta: String(r[1]), desc: String(r[2]) })));

/* ───────── the objects ───────── */
function Camera() {
  const [snap, setSnap] = useState(0);
  return (
    <button type="button" className={`d-cam${snap ? " is-snap" : ""}`} key={snap} onClick={() => { buzz(); setSnap((n) => n + 1); }} aria-label="Take a picture">
      <img className="d-sh" src={ph(`${R}/silver-extra-1.webp`)} alt="" />
      <img className="d-cam__ph" src={ph("/about-art/hi-landscape.webp")} alt="Bethany Finesse" />
      <span className="d-cam__fl" aria-hidden="true" />
    </button>
  );
}
function Badge() {
  const [flip, setFlip] = useState(false);
  return (
    <button type="button" className={`d-badge${flip ? " is-flipped" : ""}`} aria-pressed={flip}
      aria-label={flip ? "Flip the badge back" : "Flip the badge to see education"} onClick={() => { buzz(); setFlip((f) => !f); }}>
      <span className="d-badge__f">
        <img loading="lazy" className="d-sh" src={ph(`${R}/silver-badgeShell.webp`)} alt="" />
        <span className="d-badge__pr"><img loading="lazy" src={ph(`/${assets.extra[2]}`)} alt="" /><strong>Bethany<br />Finesse.</strong><small>design + engineering</small></span>
      </span>
      <span className="d-badge__f d-badge__back" aria-hidden={!flip}>
        <img loading="lazy" className="d-sh" src={ph(`${R}/silver-badgeShell.webp`)} alt="" />
        <span className="d-badge__pr d-badge__edu"><strong>Education</strong><span>University of North Texas</span><small>B.S. computer engineering</small><span>Collin College</span><small>A.S. computer science</small></span>
      </span>
    </button>
  );
}
function Player() {
  const groups = assets.data[1].groups as Group[];
  const all = groups.flatMap(([org], i) => (assets.leadGallery[i] ?? []).map((p) => ({ p, org })));
  const [n, setN] = useState(0);
  const cur = all[n % all.length];
  return (
    <button type="button" className="d-player" onClick={() => { buzz(); setN((v) => v + 1); }} aria-label={`${cur.org} photograph ${n % all.length + 1} of ${all.length}. Tap for the next one.`}>
      <span className="d-player__scr"><img loading="lazy" key={cur.p} {...photo(cur.p)} alt="" /></span>
      <img loading="lazy" className="d-sh" src={ph(`${R}/silver-awards-media-player.webp`)} alt="" />
      <span className="d-objcap d-mono">{cur.org === "herScript" ? <span className="d-keep">herScript</span> : cur.org} · {n % all.length + 1} / {all.length}</span>
    </button>
  );
}
function CamcorderScreen() {
  const photos = assets.awardGallery.flatMap((g) => g);
  const [n, setN] = useState(0);
  return (
    <button type="button" className="d-ccs" onClick={() => { buzz(); setN((v) => v + 1); }} aria-label="Next award photograph">
      <span className="d-ccs__in">
        <img loading="lazy" className="d-sh" src={ph(`${R}/silver-leadership-camcorder.webp`)} alt="" />
        <span className="d-ccs__scr"><img loading="lazy" key={n} className="d-flicker" {...photo(photos[n % photos.length])} alt="" /></span>
      </span>
    </button>
  );
}
function Laptop({ shot = "redesign" }: { shot?: "redesign" | "aimend" }) {
  const [before, setBefore] = useState(false);
  const hold = shot === "redesign" ? {
    onPointerDown: (e: PointerEvent) => { if (e.pointerType !== "mouse" || e.button === 0) { buzz(); setBefore(true); } },
    onPointerUp: () => setBefore(false), onPointerCancel: () => setBefore(false), onPointerLeave: () => setBefore(false),
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  } : {};
  return (
    <div className={`d-lap${shot === "aimend" ? " d-lap--am" : ""}`} {...hold}>
      <img loading="lazy" className="d-sh" src={ph(`${R}/silver-service-laptop.webp`)} alt="" draggable={false} />
      <span className="d-lap__scr">
        {shot === "aimend"
          ? <img loading="lazy" src={ph("/images/projects/aimend-clean-dashboard.webp")} alt="AiMEND savings dashboard" />
          : <><img loading="lazy" src={ph(`${R}/portfolio-new.webp`)} alt={before ? "" : "My redesigned portfolio"} draggable={false} />
             <img loading="lazy" className={`d-lap__old${before ? " is-on" : ""}`} src={ph(`${R}/portfolio-old.webp`)} alt={before ? "My old portfolio" : ""} draggable={false} /></>}
      </span>
      {shot === "redesign" && <span className="d-objcap d-mono">{before ? "( before )" : "( hold the screen: before )"}</span>}
    </div>
  );
}
function Phones({ slug }: { slug: "bridgemind" | "doable" }) {
  const s = slug === "doable" ? ["discovery", "welcome", "garden"] : ["community", "welcome", "matches"];
  return <div className="d-trio">{s.map((x) => <img loading="lazy" key={x} src={ph(`${R}/silver-${slug}-${x}.webp`)} alt="" />)}</div>;
}

/* ───────── the stops ───────── */
type Stop = { id?: string; chap: number; label: string; obj: ReactNode; copy: ReactNode; paper?: boolean };
const TABS = ["about", "what i do", "work", "talk"];
const TAG: Record<string, string> = { bridgemind: "( app )", doable: "( app )", aimend: "( prototype )" };
const BOLD: Record<string, string> = { bridgemind: "international students", doable: "fit the time you have", aimend: "Water-use estimates" };
function Tagline({ slug, text }: { slug: string; text: string }) {
  const b = BOLD[slug], i = b ? text.indexOf(b) : -1;
  return i < 0 ? <>{text}</> : <>{text.slice(0, i)}<b>{b}</b>{text.slice(i + b.length)}</>;
}

function Talk() {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState("");
  useEffect(() => {
    const pick = () => { const t = sessionStorage.getItem("topic"); if (t) { setTopic(t); sessionStorage.removeItem("topic"); } };
    pick(); const id = setInterval(pick, 600); return () => clearInterval(id);
  }, []);
  const copy = async () => { buzz(); try { await navigator.clipboard.writeText(CONTACT.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* shown below anyway */ } };
  return (
    <>
      <h2 className="d-t">let’s <b>talk.</b></h2>
      <a className="d-send" href={gmail(topic)} target="_blank" rel="noreferrer" onClick={buzz}><Br>email me →</Br></a>
      <p className="d-mono d-note">{topic ? <>( about: {topic} · </> : "( "}opens gmail · i reply within {CONTACT.replyTime} )</p>
      <div className="d-find">
        <button type="button" onClick={copy}><span aria-live="polite">{copied ? "copied ✓" : "copy my email"}</span><span className="d-mono">{CONTACT.email}</span></button>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer"><span>linkedin</span><span aria-hidden="true">↗︎</span></a>
        <a href={CONTACT.resume} download="Bethany_Finesse_Resume.pdf"><span>résumé.pdf</span><span aria-hidden="true">↓</span></a>
      </div>
      <div className="d-sign" role="img" aria-label="bethany finesse."><img src={ph(`${R}/sign-bethany-v9.webp`)} alt="" loading="lazy" /><img src={ph(`${R}/sign-finesse-v9.webp`)} alt="" loading="lazy" /></div>
    </>
  );
}

function useStops(): Stop[] {
  const exp = assets.data[0].groups as Group[];
  const lead = assets.data[1].groups as Group[];
  const awards = assets.data[2].groups[0][1] as Role[];
  const work = ["bridgemind", "doable", "aimend"].map((s) => WORK.find((p) => p.slug === s)!).filter(Boolean);
  return [
    { id: "about", chap: 0, label: "hi", paper: true, obj: <Camera />, copy: <>
      <p className="d-k2">( hi, i’m bethany )</p>
      <h2 className="d-t">designer, developer &amp; <b>creative.</b></h2>
      <p className="d-p">I study <b>computer engineering at the University of North Texas</b> and have been designing since 8th grade. I’m <b>creative and technical</b>. I design websites, flyers, logos — just about anything you can picture. And because I code, I can build the websites and apps I design, too.</p>
      <p className="d-now">currently · software engineering co-op @ givelify · pr chair @ nsbe · president @ <span className="d-keep">herScript</span></p>
      <div className="d-links"><a href={CONTACT.linkedin} target="_blank" rel="noreferrer"><Br>linkedin ↗︎</Br></a><a href={gmail("")} target="_blank" rel="noreferrer"><Br>email ↗︎</Br></a></div>
    </> },
    { chap: 0, label: "experience", paper: true, obj: <Badge />, copy: <>
      <h2 className="d-t">Engineering meets <b>design.</b></h2>
      <Rows rows={[...roleRows(exp), { title: "education", sub: "UNT · Collin College", meta: "degrees", desc: "University of North Texas · B.S. computer engineering. Collin College · A.S. computer science." }]} />
      <p className="d-mono d-hint">( tap the badge to flip it )</p>
    </> },
    { chap: 0, label: "leadership", paper: true, obj: <Player />, copy: <>
      <h2 className="d-t">Creating <b>community.</b></h2>
      <Rows rows={roleRows(lead).map((r) => ({ ...r, sub: r.sub }))} />
    </> },
    { chap: 0, label: "awards", paper: true, obj: <CamcorderScreen />, copy: <>
      <h2 className="d-t">Making things <b>happen.</b></h2>
      <Rows rows={awards.map((a) => ({ title: String(a[0]), meta: String(a[1]), desc: String(a[2]) }))} />
    </> },
    { id: "what-i-do", chap: 1, label: "what i do · 01", obj: <Laptop />, copy: <>
      <h2 className="d-t">website <b>redesigns.</b></h2>
      <p className="d-p">Your website should be <b>easy to use</b> and look like your brand. I redesign it — and I can build it, too.</p>
      <div className="d-links">
        <Link to="/?topic=a%20website%20redesign#lets-talk" onClick={() => sessionStorage.setItem("topic", "a website redesign")}><Br>start a redesign →</Br></Link>
        <Link to="/work/portfolio-redesign"><Br>see my redesign →</Br></Link>
      </div>
    </> },
    { chap: 1, label: "what i do · 02", obj: <div className="d-fan"><img loading="lazy" src={ph(`${R}/silver-doable-garden.webp`)} alt="" /><img loading="lazy" src={ph(`${R}/silver-bridgemind-matches.webp`)} alt="" /></div>, copy: <>
      <h2 className="d-t">anything you can <b>picture.</b></h2>
      <p className="d-p">Apps, flyers, social posts, and event graphics. If it isn’t a website redesign, <b>ask anyway</b> — I probably can.</p>
      <div className="d-links"><Link to="/?topic=a%20request#lets-talk" onClick={() => sessionStorage.setItem("topic", "a request")}><Br>send a request →</Br></Link></div>
    </> },
    ...work.map((p, i): Stop => ({
      id: i === 0 ? "work" : undefined, chap: 2, label: `featured work · ${i + 1}`,
      obj: <Link to={`/work/${p.slug}`} className="d-objlink" aria-label={`${p.name} case study`}>{p.slug === "aimend" ? <Laptop shot="aimend" /> : <Phones slug={p.slug as "bridgemind" | "doable"} />}</Link>,
      copy: <>
        <div className="d-entry"><h2 className="d-t">{p.name}</h2><span>{TAG[p.slug]}</span></div>
        <p className="d-meta">{p.kind}</p>
        <p className="d-p"><Tagline slug={p.slug} text={p.tagline} /></p>
        <div className="d-links"><Link to={`/work/${p.slug}`}><Br>view case study →</Br></Link></div>
      </>,
    })),
    { id: "lets-talk", chap: 3, label: "say hi", obj: <img loading="lazy" className="d-hand" src={ph(`${R}/matte-handset-m.webp`)} alt="" />, copy: <Talk /> },
  ];
}

export function PhoneHome() {
  const stops = useStops();
  const desk = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const go = (i: number) => {
    const d = desk.current; if (!d) return;
    const n = Math.max(0, Math.min(stops.length - 1, i));
    d.scrollTo({ left: n * d.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const onScroll = () => { const d = desk.current; if (d) setAt(Math.round(d.scrollLeft / d.clientWidth)); };
  const chapAt = stops[at]?.chap ?? 0;
  const firstOf = (c: number) => stops.findIndex((s) => s.chap === c);

  // the page snaps between the cover and the desk
  useEffect(() => { document.documentElement.classList.add("d-snap"); return () => document.documentElement.classList.remove("d-snap"); }, []);

  return (
    <div className="d-home">
      <section id="top" className="d-cover" aria-label="intro">
        <h1>
          <span className="d-sr">( the portfolio of ) bethany finesse.</span>
          <img className="d-cover__lead" src={ph(`${INK}/cover-lead-v9.webp`)} alt="" width={912} height={126} />
          <img className="d-cover__first" src={ph(`${INK}/cover-bethany-v9.webp`)} alt="" width={2777} height={773} fetchPriority="high" />
          <img className="d-cover__last" src={ph(`${INK}/cover-finesse-v9.webp`)} alt="" width={2642} height={656} fetchPriority="high" />
        </h1>
        <img className="d-cover__sig" src={ph(`${INK}/cover-sig-v9.webp`)} alt="( not your average one, of course. )" width={764} height={134} />
        <button type="button" className="d-cover__go d-mono" onClick={() => document.getElementById("d-desk")?.scrollIntoView({ behavior: "smooth" })}>( scroll ↓ )</button>
      </section>

      <section id="d-desk" className="d-deskwrap" aria-label="Bethany's desk">
        <div className="d-desk" ref={desk} onScroll={onScroll}>
          {stops.map((s, i) => (
            <article key={i} id={s.id} className={`d-stop${s.paper ? " is-paper" : ""}`} aria-label={`${s.label}, ${i + 1} of ${stops.length}`}>
              <header className="d-chip">
                <span className="d-tag">( {s.label} )</span>
                <span className="d-step">
                  <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous">←</button>
                  <span className="d-mono">{i + 1} / {stops.length}</span>
                  <button type="button" onClick={() => go(i + 1)} disabled={i === stops.length - 1} aria-label="Next">→</button>
                </span>
              </header>
              <div className="d-obj">{s.obj}</div>
              <div className="d-copy">{s.copy}</div>
            </article>
          ))}
        </div>
        <nav className="d-tabs" aria-label="Chapters">
          {TABS.map((t, c) => (
            <button key={t} type="button" aria-current={chapAt === c ? "true" : undefined} className={chapAt === c ? "is-on" : undefined} onClick={() => { buzz(); go(firstOf(c)); }}>
              {chapAt === c ? <>( {t} )</> : t}
            </button>
          ))}
        </nav>
      </section>
    </div>
  );
}
