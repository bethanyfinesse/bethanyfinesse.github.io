import { useEffect, useRef, useState, type PointerEvent, type TouchEvent } from "react";
import { CONTACT, WORK } from "../content";
import { Link } from "../router";
import { ph } from "../phone";
import { gmail } from "../sections/LetsTalk";
import assets from "../sections/aboutData.json";
import "./phoneHome.css";

/**
 * The phone homepage: same look and voice as desktop, one idea per screen.
 * Things react to a tap, swipe or hold; nothing moves on its own.
 */

const R = "/images/redesign";
const INK = "/images/ink-home";
type Role = (string | number)[];
type Group = [string, Role[]];

/** a tiny buzz where the phone supports it (Android); nothing elsewhere */
const buzz = () => { try { navigator.vibrate?.(8); } catch { /* not supported */ } };
/** where each photo is centered (same as the desktop about section) */
const FOCUS: Record<string, string> = {
  "about-art/leadGallery-0-0.webp": "50% 19%", "about-art/leadGallery-0-1.webp": "50% 40%", "about-art/leadGallery-0-3.webp": "70% 50%",
  "about-art/leadGallery-1-0.webp": "50% 55%", "about-art/leadGallery-1-1.webp": "50% 38%", "about-art/leadGallery-1-2.webp": "50% 22%",
  "about-art/awardGallery-0-0.webp": "50% 38%", "about-art/awardGallery-1-0.webp": "50% 72%", "about-art/awardGallery-3-0.webp": "50% 30%",
};
const photo = (p: string) => ({ src: ph(`/${p}`), style: { objectPosition: FOCUS[p] || "50% 50%" } });

/** [ bracket ] link text, the same as desktop; the brackets squeeze in when pressed */
function Br({ children }: { children: React.ReactNode }) {
  return <><span className="p-k" aria-hidden="true">[</span><span className="p-bl">{children}</span><span className="p-k" aria-hidden="true">]</span></>;
}

/** horizontal swipe: calls back with +1 (swiped left) or -1 (swiped right) */
function useSwipe(onSwipe: (dir: number) => void) {
  const start = useRef<[number, number] | null>(null);
  return {
    onTouchStart: (e: TouchEvent) => { const t = e.touches[0]; start.current = [t.clientX, t.clientY]; },
    onTouchEnd: (e: TouchEvent) => {
      const s = start.current; start.current = null; if (!s) return;
      const t = e.changedTouches[0], dx = t.clientX - s[0], dy = t.clientY - s[1];
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.6) { e.stopPropagation(); onSwipe(dx < 0 ? 1 : -1); }
    },
  };
}

/* ───────── 1 · cover: just the name, like desktop ───────── */
function Cover() {
  return (
    <section id="top" className="p-cover" aria-label="intro">
      <h1>
        <span className="p-sr">( the portfolio of ) bethany finesse.</span>
        <img className="p-cover__lead" src={ph(`${INK}/cover-lead-v9.webp`)} alt="" width={912} height={126} />
        <img className="p-cover__first" src={ph(`${INK}/cover-bethany-v9.webp`)} alt="" width={2777} height={773} fetchPriority="high" />
        <img className="p-cover__last" src={ph(`${INK}/cover-finesse-v9.webp`)} alt="" width={2642} height={656} fetchPriority="high" />
      </h1>
      <img className="p-cover__sig" src={ph(`${INK}/cover-sig-v9.webp`)} alt="( not your average one, of course. )" width={764} height={134} />
    </section>
  );
}

/* ───────── 2 · about: four chapters on one sheet ───────── */
const CHAPTERS = ["Hi", "Experience", "Leadership", "Awards"];

function Role1({ r }: { r: Role }) {
  return (
    <div className="p-role">
      <p className="p-role__t"><strong>{r[0]}</strong><span>{r[1]}</span></p>
      <p>{r[2]}</p>
    </div>
  );
}

function HiCard() {
  const [snap, setSnap] = useState(0);
  return (
    <>
      <button type="button" className={`p-cam${snap ? " is-snap" : ""}`} key={snap} onClick={() => { buzz(); setSnap((n) => n + 1); }} aria-label="Take a picture">
        <img className="p-cam__shell" src={ph(`${R}/silver-extra-1.webp`)} alt="" />
        <img className="p-cam__photo" src={ph("/about-art/hi-landscape.webp")} alt="Bethany Finesse" />
        <span className="p-cam__flash" aria-hidden="true" />
      </button>
      <p className="p-story__k">( hi, i’m bethany )</p>
      <h2 className="p-story__h">designer, developer &amp; <b>creative.</b></h2>
      <p className="p-story__p">I study <b>computer engineering at the University of North Texas</b> and have been designing since 8th grade. I’m <b>creative and technical</b>. I design websites, flyers, logos — just about anything you can picture. And because I code, I can build the websites and apps I design, too.</p>
      <p className="p-now"><span>currently</span>software engineering co-op @ givelify · pr chair @ nsbe · president @ <span className="p-keep">herScript</span></p>
      <div className="p-links">
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer"><Br>linkedin ↗︎</Br></a>
        <a href={gmail("")} target="_blank" rel="noreferrer"><Br>email ↗︎</Br></a>
      </div>
    </>
  );
}

function ExperienceCard() {
  const [flip, setFlip] = useState(false);
  const [open, setOpen] = useState(0);
  const groups = assets.data[0].groups as Group[];
  return (
    <>
      <button type="button" className={`p-badge${flip ? " is-flipped" : ""}`} aria-pressed={flip}
        aria-label={flip ? "Flip the badge back" : "Flip the badge to see education"} onClick={() => { buzz(); setFlip((f) => !f); }}>
        <span className="p-badge__face">
          <img className="p-badge__shell" src={ph(`${R}/silver-badgeShell.webp`)} alt="" />
          <span className="p-badge__print">
            <img src={ph(`/${assets.extra[2]}`)} alt="" />
            <strong>Bethany<br />Finesse.</strong>
            <small>design + engineering</small>
          </span>
        </span>
        <span className="p-badge__face p-badge__back" aria-hidden={!flip}>
          <img className="p-badge__shell" src={ph(`${R}/silver-badgeShell.webp`)} alt="" />
          <span className="p-badge__print p-badge__edu">
            <strong>Education</strong>
            <span>University of North Texas</span><small>B.S. computer engineering</small>
            <span>Collin College</span><small>A.S. computer science</small>
          </span>
        </span>
      </button>
      <p className="p-mono p-cap">( tap the badge to flip it )</p>
      <p className="p-story__k">( experience )</p>
      <h2 className="p-story__h">Engineering meets <b>design.</b></h2>
      {groups.map(([org, roles], i) => (
        <div className="p-acc" key={org}>
          <button type="button" aria-expanded={open === i} onClick={() => { buzz(); setOpen(open === i ? -1 : i); }}>
            <span>{org}</span><span className="p-acc__cue" aria-hidden="true">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <div className="p-acc__body">{roles.map((r) => <Role1 key={String(r[0])} r={r} />)}</div>}
        </div>
      ))}
    </>
  );
}

function LeadershipCard() {
  const groups = assets.data[1].groups as Group[];
  const [org, setOrg] = useState(0);
  const [shot, setShot] = useState(0);
  const photos = assets.leadGallery[org] ?? [];
  const go = (d: number) => { if (photos.length < 2) return; buzz(); setShot((s) => (s + d + photos.length) % photos.length); };
  const swipe = useSwipe(go);
  return (
    <>
      <div className="p-player" {...swipe}>
        <div className="p-player__scr">
          {photos[shot] && <img key={photos[shot]} {...photo(photos[shot])} alt={`${groups[org][0]} photograph ${shot + 1} of ${photos.length}`} />}
        </div>
        <img className="p-player__shell" src={ph(`${R}/silver-awards-media-player.webp`)} alt="" />
      </div>
      <div className="p-gallery">
        <button type="button" onClick={() => go(-1)} aria-label="Previous photograph"><Br>←</Br></button>
        <span className="p-mono" aria-live="polite">{shot + 1} / {photos.length}</span>
        <button type="button" onClick={() => go(1)} aria-label="Next photograph"><Br>→</Br></button>
      </div>
      <p className="p-story__k">( leadership )</p>
      <h2 className="p-story__h">Creating <b>community.</b></h2>
      <div className="p-switch" role="group" aria-label="Organization">
        {groups.map(([name], i) => (
          <button type="button" key={name} aria-pressed={org === i} onClick={() => { buzz(); setOrg(i); setShot(0); }}>
            <span className={name === "herScript" ? "p-keep" : undefined}>{org === i ? `( ${name} )` : name}</span>
          </button>
        ))}
      </div>
      {groups[org][1].map((r) => <Role1 key={String(r[0])} r={r} />)}
    </>
  );
}

function AwardsCard() {
  const awards = assets.data[2].groups[0][1] as Role[];
  const [pick, setPick] = useState(0);
  const [shot, setShot] = useState(0);
  const photos = assets.awardGallery[pick] ?? [];
  const cur = photos[shot % Math.max(1, photos.length)];
  const next = () => { if (photos.length > 1) { buzz(); setShot((s) => (s + 1) % photos.length); } };
  return (
    <>
      <div className="p-cc">
        <div className="p-cc__in">
          <img className="p-cc__shell" src={ph(`${R}/silver-leadership-camcorder.webp`)} alt="" />
          <button type="button" className="p-cc__scr" onClick={next} aria-label={photos.length > 1 ? "Next photograph" : `${awards[pick][0]} photograph`}>
            {cur && <img key={cur} className="p-flicker" {...photo(cur)} alt={`${awards[pick][0]} photograph`} />}
          </button>
        </div>
      </div>
      {photos.length > 1 && <p className="p-mono p-cap">( {shot + 1} / {photos.length} · tap the screen )</p>}
      <p className="p-story__k">( awards )</p>
      <h2 className="p-story__h">Making things <b>happen.</b></h2>
      {awards.map((a, i) => (
        <div className="p-acc" key={String(a[0])}>
          <button type="button" aria-expanded={pick === i} onClick={() => { buzz(); setPick(i); setShot(0); }}>
            <span>{a[0]}</span><span className="p-acc__cue p-mono" aria-hidden="true">{pick === i ? "( showing )" : "( see → )"}</span>
          </button>
          {pick === i && <div className="p-acc__body"><p className="p-mono p-sub">{a[1]}</p>{a[2] ? <p>{a[2]}</p> : null}</div>}
        </div>
      ))}
    </>
  );
}

function About() {
  const [at, setAt] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const show = (i: number) => {
    const n = Math.max(0, Math.min(CHAPTERS.length - 1, i));
    if (n === at) return;
    buzz(); setAt(n);
    const el = card.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const swipe = useSwipe((d) => show(at + d));
  const body = [<HiCard key="hi" />, <ExperienceCard key="ex" />, <LeadershipCard key="le" />, <AwardsCard key="aw" />][at];
  return (
    <section id="about" className="p-about" aria-label="About Bethany Finesse">
      <div className="p-story" ref={card} {...swipe}>
        <div className="p-story__bar" role="tablist" aria-label="About chapters">
          {CHAPTERS.map((c, i) => (
            <button key={c} role="tab" aria-selected={at === i} aria-controls="p-story-panel" onClick={() => show(i)}>
              {at === i ? `( ${c} )` : c}
            </button>
          ))}
        </div>
        <div id="p-story-panel" role="tabpanel" className="p-story__body" key={at}>{body}</div>
        <div className="p-story__nav">
          {at > 0 ? <button type="button" onClick={() => show(at - 1)}><Br>← {CHAPTERS[at - 1].toLowerCase()}</Br></button> : <span />}
          <span className="p-mono">( {at + 1} / {CHAPTERS.length} )</span>
          {at < CHAPTERS.length - 1
            ? <button type="button" onClick={() => show(at + 1)}><Br>{CHAPTERS[at + 1].toLowerCase()} →</Br></button>
            : <span />}
        </div>
      </div>
    </section>
  );
}

/* ───────── 3 · what i do ───────── */
function Services() {
  const [before, setBefore] = useState(false);
  const hold = {
    onPointerDown: (e: PointerEvent) => { if (e.pointerType !== "mouse" || e.button === 0) { buzz(); setBefore(true); } },
    onPointerUp: () => setBefore(false), onPointerCancel: () => setBefore(false), onPointerLeave: () => setBefore(false),
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  };
  return (
    <section id="what-i-do" className="p-sec" aria-labelledby="p-wid">
      <p className="p-paren">( services )</p>
      <h2 id="p-wid" className="p-hd">what i <b>do.</b></h2>

      <article className="p-svc">
        <div className="p-entry"><h3>website <b>redesigns.</b></h3><span>( 01 )</span></div>
        <p className="p-body">Your website should be <b>easy to use</b> and look like your brand. I redesign it — and I can build it, too.</p>
        <div className="p-lap" {...hold} role="img" aria-label={before ? "My old portfolio homepage" : "My redesigned portfolio homepage"}>
          <img className="p-lap__shell" src={ph(`${R}/silver-service-laptop.webp`)} alt="" draggable={false} />
          <div className="p-lap__scr">
            <img src={ph(`${R}/portfolio-new.webp`)} alt="" draggable={false} />
            <img className={`p-lap__old${before ? " is-on" : ""}`} src={ph(`${R}/portfolio-old.webp`)} alt="" draggable={false} />
          </div>
        </div>
        <p className="p-mono p-cap">
          ( hold the screen to see the <button type="button" className={before ? "is-on" : undefined} onClick={() => setBefore(!before)}>{before ? "after" : "before"}</button> )
        </p>
        <div className="p-links">
          <Link to="/?topic=a%20website%20redesign#lets-talk" onClick={() => sessionStorage.setItem("topic", "a website redesign")}><Br>start a redesign →</Br></Link>
          <Link to="/work/portfolio-redesign"><Br>see my redesign →</Br></Link>
        </div>
      </article>

      <article className="p-svc">
        <div className="p-entry"><h3>anything you can <b>picture.</b></h3><span>( 02 )</span></div>
        <p className="p-body">Apps, flyers, social posts, and event graphics. If it isn’t a website redesign, <b>ask anyway</b> — I probably can.</p>
        <div className="p-links">
          <Link to="/?topic=a%20request#lets-talk" onClick={() => sessionStorage.setItem("topic", "a request")}><Br>send a request →</Br></Link>
        </div>
      </article>
    </section>
  );
}

/* ───────── 4 · featured work: one project at a time ───────── */
const TAG: Record<string, string> = { bridgemind: "( app )", doable: "( app )", aimend: "( prototype )" };
const BOLD: Record<string, string> = { bridgemind: "international students", doable: "fit the time you have", aimend: "Water-use estimates" };
function Tagline({ slug, text }: { slug: string; text: string }) {
  const b = BOLD[slug], i = b ? text.indexOf(b) : -1;
  return i < 0 ? <>{text}</> : <>{text.slice(0, i)}<b>{b}</b>{text.slice(i + b.length)}</>;
}
function Work() {
  const projects = ["bridgemind", "doable", "aimend"].map((s) => WORK.find((p) => p.slug === s)!).filter(Boolean);
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const onScroll = () => {
    const t = track.current, c = t?.firstElementChild as HTMLElement | null;
    if (t && c) setAt(Math.max(0, Math.min(projects.length - 1, Math.round(t.scrollLeft / (c.offsetWidth + 16)))));
  };
  const go = (i: number) => {
    const t = track.current, c = t?.children[i] as HTMLElement | undefined;
    if (t && c) { buzz(); t.scrollTo({ left: c.offsetLeft - t.offsetLeft, behavior: "smooth" }); }
  };
  return (
    <section id="work" className="p-sec" aria-labelledby="p-work">
      <p className="p-paren">( three projects )</p>
      <h2 id="p-work" className="p-hd">featured <b>work.</b></h2>
      <div className="p-car" ref={track} onScroll={onScroll} aria-label="Featured projects">
        {projects.map((p, i) => (
          <Link key={p.slug} to={`/work/${p.slug}`} className="p-proj" aria-label={`${p.name} case study, ${i + 1} of ${projects.length}`}>
            <span className="p-proj__art">
              <span className="p-num p-mono">({i + 1})</span>
              {p.slug === "aimend"
                ? <span className="p-proj__lap"><img src={ph(`${R}/silver-service-laptop.webp`)} alt="" loading="lazy" /><span className="p-lap__scr"><img src={ph("/images/projects/aimend-clean-dashboard.webp")} alt="" loading="lazy" /></span></span>
                : (p.slug === "doable" ? ["discovery", "welcome", "garden"] : ["community", "welcome", "matches"]).map((s) => <img key={s} src={ph(`${R}/silver-${p.slug}-${s}.webp`)} alt="" loading="lazy" />)}
            </span>
            <span className="p-entry"><span className="p-proj__name">{p.name}</span><span>{TAG[p.slug]}</span></span>
            <span className="p-meta">{p.kind}</span>
            <span className="p-body"><Tagline slug={p.slug} text={p.tagline} /></span>
            <span className="p-proj__go"><Br>view case study →</Br></span>
          </Link>
        ))}
      </div>
      <div className="p-gallery p-gallery--work">
        <button type="button" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous project"><Br>←</Br></button>
        <span className="p-mono" aria-live="polite">( {at + 1} / {projects.length} · swipe )</span>
        <button type="button" onClick={() => go(at + 1)} disabled={at === projects.length - 1} aria-label="Next project"><Br>→</Br></button>
      </div>
    </section>
  );
}

/* ───────── 5 · let's talk ───────── */
function Talk() {
  const [topic, setTopic] = useState("");
  const [copied, setCopied] = useState(false);
  const [ring, setRing] = useState(0);
  useEffect(() => {
    const pick = () => { const t = sessionStorage.getItem("topic"); if (t) { setTopic(t); sessionStorage.removeItem("topic"); } };
    pick(); const id = setInterval(pick, 600); addEventListener("popstate", pick);
    return () => { clearInterval(id); removeEventListener("popstate", pick); };
  }, []);
  const copy = async () => {
    buzz();
    try { await navigator.clipboard.writeText(CONTACT.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* address stays visible */ }
  };
  return (
    <section id="lets-talk" className="p-sec p-talk" aria-labelledby="p-talk">
      <img className={`p-handset${ring ? " is-ring" : ""}`} key={ring} src={ph(`${R}/matte-handset-m.webp`)} alt="" loading="lazy" />
      <p className="p-paren">( say hi )</p>
      <h2 id="p-talk" className="p-hd">let’s <b>talk.</b></h2>
      <a className="p-send" href={gmail(topic)} target="_blank" rel="noreferrer" onClick={() => { buzz(); setRing((n) => n + 1); }}><Br>email me →</Br></a>
      {topic && <p className="p-mono p-topic">( about: {topic} · <button type="button" onClick={() => setTopic("")}>change</button> )</p>}
      <p className="p-mono p-note">( opens gmail · i reply within {CONTACT.replyTime} )</p>
      <p className="p-kick">or find me</p>
      <div className="p-links p-links--find">
        <button type="button" onClick={copy}><Br><span aria-live="polite">{copied ? "copied ✓" : "copy my email"}</span></Br></button>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer"><Br>linkedin ↗︎</Br></a>
        <a href={CONTACT.resume} download="Bethany_Finesse_Resume.pdf"><Br>résumé.pdf ↓</Br></a>
      </div>
      <div className="p-foot p-mono"><span>© {new Date().getFullYear()}</span><Link to="/#top">[ back to top ↑ ]</Link></div>
      <div className="p-sign" role="img" aria-label="bethany finesse.">
        <img src={ph(`${R}/sign-bethany-v9.webp`)} alt="" loading="lazy" />
        <img src={ph(`${R}/sign-finesse-v9.webp`)} alt="" loading="lazy" />
      </div>
    </section>
  );
}

export function PhoneHome() {
  return (
    <div className="p-home">
      <Cover />
      <About />
      <Services />
      <Work />
      <Talk />
    </div>
  );
}
