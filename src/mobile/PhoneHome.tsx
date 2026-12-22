import { useEffect, useRef, useState, type PointerEvent, type TouchEvent } from "react";
import { CONTACT, WORK } from "../content";
import { Link } from "../router";
import { ph } from "../phone";
import { gmail } from "../sections/LetsTalk";
import assets from "../sections/aboutData.json";
import "./phoneHome.css";

/**
 * The phone homepage. Same brand and personality as the desktop site, laid out for a phone:
 * everything reacts to a tap, swipe or hold, and nothing moves on its own.
 */

const R = "/images/redesign";
const INK = "/images/ink-home";
type Role = (string | number)[];
type Group = [string, Role[]];

/** a tiny tap of the phone's vibration motor where supported (Android); silently nothing elsewhere */
const buzz = () => { try { navigator.vibrate?.(8); } catch { /* not supported */ } };
/** where each photo is centered (same as the desktop about section) */
const FOCUS: Record<string, string> = {
  "about-art/leadGallery-0-0.webp": "50% 19%", "about-art/leadGallery-0-1.webp": "50% 40%", "about-art/leadGallery-0-3.webp": "70% 50%",
  "about-art/leadGallery-1-0.webp": "50% 55%", "about-art/leadGallery-1-1.webp": "50% 38%", "about-art/leadGallery-1-2.webp": "50% 22%",
  "about-art/awardGallery-0-0.webp": "50% 38%", "about-art/awardGallery-1-0.webp": "50% 72%", "about-art/awardGallery-3-0.webp": "50% 30%",
};
const photo = (p: string) => ({ src: ph(`/${p}`), style: { objectPosition: FOCUS[p] || "50% 50%" } });

/** a [ bracketed ] button label: the brackets squeeze in when pressed */
function Br({ children }: { children: React.ReactNode }) {
  return <><span className="p-k" aria-hidden="true">[</span><span className="p-bl">{children}</span><span className="p-k" aria-hidden="true">]</span></>;
}

/** horizontal swipe helper: calls back with +1 (swiped left) or -1 (swiped right) */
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

/* ───────── 1 · hello ───────── */
function Hello() {
  const [snap, setSnap] = useState(0);
  return (
    <section id="top" className="p-hello" aria-label="intro">
      <h1 className="p-cover">
        <span className="p-sr">( the portfolio of ) bethany finesse.</span>
        <img className="p-cover__lead" src={ph(`${INK}/cover-lead-v9.webp`)} alt="" width={912} height={126} />
        <img className="p-cover__first" src={ph(`${INK}/cover-bethany-v9.webp`)} alt="" width={2777} height={773} fetchPriority="high" />
        <img className="p-cover__last" src={ph(`${INK}/cover-finesse-v9.webp`)} alt="" width={2642} height={656} fetchPriority="high" />
      </h1>
      <div className="p-hello__row">
        <button type="button" className={`p-cam${snap ? " is-snap" : ""}`} key={snap} onClick={() => { buzz(); setSnap((n) => n + 1); }}
          aria-label="Take a picture with the camera">
          <img className="p-cam__shell" src={ph(`${R}/silver-extra-1.webp`)} alt="" />
          <img className="p-cam__photo" src={ph("/about-art/hi-landscape.webp")} alt="Bethany Finesse" />
          <span className="p-cam__flash" aria-hidden="true" />
        </button>
        <div className="p-hello__txt">
          <p className="p-paren">( hi, i’m bethany )</p>
          <p className="p-hello__title">designer, developer &amp; <b>creative.</b></p>
          <p className="p-mono p-hint">( tap the camera )</p>
        </div>
      </div>
      <div className="p-row2">
        <Link className="p-btn p-btn--fill" to="/#work"><Br>see my work ↓</Br></Link>
        <a className="p-btn" href={gmail("")} target="_blank" rel="noreferrer"><Br>email me →</Br></a>
      </div>
    </section>
  );
}

/* ───────── 2 · about: four story cards ───────── */
const CHAPTERS = ["Hi", "Experience", "Leadership", "Awards"];

function Roles({ roles }: { roles: Role[] }) {
  return <>{roles.map((r) => (
    <div className="p-role" key={String(r[0])}>
      <p className="p-role__t"><strong>{r[0]}</strong><span>{r[1]}</span></p>
      <p>{r[2]}</p>
    </div>
  ))}</>;
}

function HiCard() {
  return (
    <>
      <p className="p-story__k">( about )</p>
      <h2 className="p-story__h">I’m Bethany <b>Finesse.</b></h2>
      <p className="p-story__p">I study <b>computer engineering at the University of North Texas</b> and have been designing since 8th grade. I’m <b>creative and technical</b>. I design websites, flyers, logos — just about anything you can picture. And because I code, I can build the websites and apps I design, too.</p>
      <p className="p-caps">currently</p>
      <p className="p-now">software engineering co-op @ givelify · pr chair @ nsbe · president @ <span className="p-keep">herScript</span></p>
      <div className="p-row2">
        <a className="p-btn p-btn--ink" href={CONTACT.linkedin} target="_blank" rel="noreferrer"><Br>linkedin ↗︎</Br></a>
        <a className="p-btn p-btn--ink" href={gmail("")} target="_blank" rel="noreferrer"><Br>email ↗︎</Br></a>
      </div>
    </>
  );
}

function ExperienceCard() {
  const [flip, setFlip] = useState(false);
  const groups = assets.data[0].groups as Group[];
  return (
    <>
      <div className="p-badge-wrap">
        <button type="button" className={`p-badge${flip ? " is-flipped" : ""}`} aria-pressed={flip}
          aria-label={flip ? "Flip the badge back" : "Flip the badge to see education"} onClick={() => { buzz(); setFlip((f) => !f); }}>
          <span className="p-badge__face p-badge__front">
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
        <p className="p-mono p-hint">( tap the badge to flip it )</p>
      </div>
      <p className="p-story__k">( experience )</p>
      <h2 className="p-story__h">Engineering meets <b>design.</b></h2>
      {groups.map(([org, roles]) => <div className="p-group" key={org}><h3>{org}</h3><Roles roles={roles} /></div>)}
    </>
  );
}

function LeadershipCard() {
  const groups = assets.data[1].groups as Group[];
  const [org, setOrg] = useState(0);
  const [shot, setShot] = useState(0);
  const [rec, setRec] = useState(0);
  const photos = assets.leadGallery[org] ?? [];
  const go = (d: number) => { if (photos.length < 2) return; buzz(); setShot((s) => (s + d + photos.length) % photos.length); setRec((n) => n + 1); };
  const swipe = useSwipe(go);
  return (
    <>
      <div className="p-player" data-noswipe {...swipe}>
        <div className="p-player__scr">
          {photos[shot] && <img key={photos[shot]} {...photo(photos[shot])} alt={`${groups[org][0]} photograph ${shot + 1} of ${photos.length}`} />}
          {rec > 0 && <span key={rec} className="p-rec" aria-hidden="true">● rec</span>}
        </div>
        <img className="p-player__shell" src={ph(`${R}/silver-awards-media-player.webp`)} alt="" />
      </div>
      <div className="p-gallery">
        <button type="button" onClick={() => go(-1)} aria-label="Previous photograph">‹</button>
        <span className="p-mono" aria-live="polite">{shot + 1} / {photos.length} · swipe the screen</span>
        <button type="button" onClick={() => go(1)} aria-label="Next photograph">›</button>
      </div>
      <p className="p-story__k">( leadership )</p>
      <h2 className="p-story__h">Creating <b>community.</b></h2>
      <div className="p-chips" role="group" aria-label="Organization">
        {groups.map(([name], i) => (
          <button type="button" key={name} aria-pressed={org === i} onClick={() => { buzz(); setOrg(i); setShot(0); setRec((n) => n + 1); }}>
            <span className={name === "herScript" ? "p-keep" : undefined}>{name}</span>
          </button>
        ))}
      </div>
      <Roles roles={groups[org][1]} />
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
      <div className="p-cam-wide">
        <div className="p-cam-wide__in">
          <div className="p-cam-wide__scr">
            {cur && <img key={cur} className="p-flicker" {...photo(cur)} alt={`${awards[pick][0]} photograph`} onClick={next} />}
            {photos.length > 1 && <span className="p-mono p-cam-wide__n">{shot + 1} / {photos.length} · tap</span>}
          </div>
          <img className="p-cam-wide__shell" src={ph(`${R}/silver-leadership-camcorder.webp`)} alt="" />
        </div>
      </div>
      <p className="p-story__k">( awards )</p>
      <h2 className="p-story__h">Making things <b>happen.</b></h2>
      <div className="p-wins">
        {awards.map((a, i) => (
          <button type="button" key={String(a[0])} aria-pressed={pick === i} onClick={() => { buzz(); setPick(i); setShot(0); }}>
            <strong>{a[0]}</strong><small>{a[1]}</small>
          </button>
        ))}
      </div>
      {awards[pick][2] ? <p className="p-story__p p-win-desc" aria-live="polite">{awards[pick][2]}</p> : null}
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
    <section id="about" className="p-sec p-about" aria-label="About Bethany Finesse">
      <div className="p-story" ref={card} {...swipe}>
        <div className="p-story__bar" role="tablist" aria-label="About chapters">
          {CHAPTERS.map((c, i) => (
            <button key={c} role="tab" aria-selected={at === i} aria-controls="p-story-panel" className={i <= at ? "is-past" : undefined} onClick={() => show(i)}>
              <i aria-hidden="true" /><span>{at === i ? `( ${c} )` : c}</span>
            </button>
          ))}
        </div>
        <div id="p-story-panel" role="tabpanel" className="p-story__body" key={at}>{body}</div>
        <div className="p-story__nav">
          <button type="button" onClick={() => show(at - 1)} disabled={at === 0} className={at === 0 ? "is-hidden" : undefined}>
            <Br>← {at > 0 ? CHAPTERS[at - 1].toLowerCase() : ""}</Br>
          </button>
          <span className="p-mono">( {at + 1} / {CHAPTERS.length} )</span>
          {at < CHAPTERS.length - 1
            ? <button type="button" onClick={() => show(at + 1)}><Br>{CHAPTERS[at + 1].toLowerCase()} →</Br></button>
            : <Link to="/#work" className="p-story__out"><Br>see my work ↓</Br></Link>}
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
      <p className="p-lead">Website redesigns, digital experiences, and just about anything else you can picture.</p>

      <article className="p-svc">
        <div className="p-lap" {...hold} role="img" aria-label={before ? "My old portfolio homepage" : "My redesigned portfolio homepage"}>
          <img className="p-lap__shell" src={ph(`${R}/silver-service-laptop.webp`)} alt="" draggable={false} />
          <div className="p-lap__scr">
            <img src={ph(`${R}/portfolio-new.webp`)} alt="" draggable={false} />
            <img className={`p-lap__old${before ? " is-on" : ""}`} src={ph(`${R}/portfolio-old.webp`)} alt="" draggable={false} />
            <span className="p-lap__tag p-mono">{before ? "before" : "after"}</span>
          </div>
        </div>
        <div className="p-seg" role="group" aria-label="My portfolio: before or after">
          <span className="p-mono">( hold the screen )</span>
          <button type="button" aria-pressed={before} onClick={() => setBefore(true)}>before</button>
          <button type="button" aria-pressed={!before} onClick={() => setBefore(false)}>after</button>
        </div>
        <div className="p-entry"><h3>website <b>redesigns.</b></h3><span>( 01 )</span></div>
        <p className="p-meta">web design &amp; development</p>
        <p className="p-body">Your website should be <b>easy to use</b> and look like your brand. I redesign it — and I can build it, too.</p>
        <Link className="p-btn p-btn--fill" to="/?topic=a%20website%20redesign#lets-talk" onClick={() => sessionStorage.setItem("topic", "a website redesign")}><Br>start a redesign →</Br></Link>
        <Link className="p-btn" to="/work/portfolio-redesign"><Br>see my portfolio redesign →</Br></Link>
      </article>

      <article className="p-svc p-svc--two">
        <div className="p-fan" aria-hidden="true">
          <img src={ph(`${R}/silver-doable-garden.webp`)} alt="" />
          <img src={ph(`${R}/silver-bridgemind-matches.webp`)} alt="" />
        </div>
        <div>
          <div className="p-entry"><h3>anything you can <b>picture.</b></h3><span>( 02 )</span></div>
          <p className="p-meta">design &amp; creative work</p>
          <p className="p-body">Apps, flyers, social posts, and event graphics. If it isn’t a website redesign, <b>ask anyway</b> — I probably can.</p>
        </div>
        <div className="p-row2 p-row2--full">
          <Link className="p-btn p-btn--fill" to="/?topic=a%20request#lets-talk" onClick={() => sessionStorage.setItem("topic", "a request")}><Br>send a request →</Br></Link>
          <Link className="p-btn" to="/#work"><Br>my work ↓</Br></Link>
        </div>
      </article>
    </section>
  );
}

/* ───────── 4 · featured work ───────── */
const TAG: Record<string, string> = { bridgemind: "( app )", doable: "( app )", aimend: "( prototype )" };
function Work() {
  const [bm, dv, am] = ["bridgemind", "doable", "aimend"].map((s) => WORK.find((p) => p.slug === s));
  return (
    <section id="work" className="p-sec" aria-labelledby="p-work">
      <p className="p-paren">( three projects )</p>
      <h2 id="p-work" className="p-hd">featured <b>work.</b></h2>
      <div className="p-grid">
        {[bm, dv].map((p, i) => p && (
          <Link key={p.slug} to={`/work/${p.slug}`} className={`p-proj p-proj--${i ? "r" : "l"}`} aria-label={`${p.name} case study`}>
            <span className="p-num p-mono">({i + 1})</span>
            <img className="p-proj__phone" src={ph(`${R}/silver-${p.slug}-welcome.webp`)} alt="" loading="lazy" />
            <span className="p-proj__name">{p.name}</span>
            <span className="p-proj__tag">{TAG[p.slug]} · {p.kind.replace(/ app$/, "")}</span>
            <span className="p-proj__go"><Br>case study →</Br></span>
          </Link>
        ))}
        {am && (
          <Link to={`/work/${am.slug}`} className="p-proj p-proj--wide" aria-label={`${am.name} case study`}>
            <span className="p-num p-mono">(3)</span>
            <span className="p-proj__lap">
              <img src={ph(`${R}/silver-service-laptop.webp`)} alt="" loading="lazy" />
              <span className="p-lap__scr"><img src={ph("/images/projects/aimend-clean-dashboard.webp")} alt="" loading="lazy" /></span>
            </span>
            <span className="p-proj__txt">
              <span className="p-proj__name">{am.name}</span>
              <span className="p-proj__tag">{TAG[am.slug]}</span>
              <span className="p-proj__line"><b>Water-use estimates</b> for everyday AI prompts.</span>
              <span className="p-proj__go"><Br>case study →</Br></span>
            </span>
          </Link>
        )}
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
    try { await navigator.clipboard.writeText(CONTACT.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* the address is shown below anyway */ }
  };
  return (
    <section id="lets-talk" className="p-sec p-talk" aria-labelledby="p-talk">
      <button type="button" className={`p-handset${ring ? " is-ring" : ""}`} key={ring} onClick={() => { buzz(); setRing((n) => n + 1); }} aria-label="Ring the phone">
        <img src={ph(`${R}/matte-handset-m.webp`)} alt="" loading="lazy" />
      </button>
      <p className="p-paren">( say hi )</p>
      <h2 id="p-talk" className="p-hd">let’s <b>talk.</b></h2>
      <a className="p-btn p-btn--fill p-btn--big" href={gmail(topic)} target="_blank" rel="noreferrer" onClick={() => setRing((n) => n + 1)}><Br>email me →</Br></a>
      {topic && <p className="p-mono p-topic">( about: {topic} · <button type="button" onClick={() => setTopic("")}>change</button> )</p>}
      <p className="p-mono p-note">( opens gmail with my email filled in · i reply within {CONTACT.replyTime} )</p>
      <div className="p-three">
        <button type="button" onClick={copy}><span aria-live="polite">{copied ? "copied ✓" : "copy email"}</span></button>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">linkedin ↗︎</a>
        <a href={CONTACT.resume} download="Bethany_Finesse_Resume.pdf">résumé ↓</a>
      </div>
      <p className="p-mono p-addr">{CONTACT.email}</p>
      <div className="p-foot p-mono"><span>© {new Date().getFullYear()}</span><Link to="/#top"><Br>back to top ↑</Br></Link></div>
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
      <Hello />
      <About />
      <Services />
      <Work />
      <Talk />
    </div>
  );
}
