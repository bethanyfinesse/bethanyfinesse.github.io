import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { projectDemos } from "../components/ProjectDemo";
import { counselors } from "../projectDemoData";
import { Img } from "../components/ui";
import type { WorkProject } from "../content";
import { Link } from "../router";
import "./bridgeMindCase.css";

const screen = (file: string, caption: string) => ({
  src: `/images/projects/bridge-case/${file}.webp`,
  caption,
});

const welcome = screen("welcome", "Welcome");
const matches = screen("matches", "Therapist matches");
const decisions = [
  {
    id: "bridge-onboarding",
    tone: "blue",
    title: "Ask for what makes a good match",
    explanation: "Onboarding gives language and cultural background the same weight on screen as the reason a student is reaching out. The first screen asks for a preferred language and home country. The next asks what they want help with and how they’d prefer to talk. Breaking the questions into two steps gives each one a clear purpose.",
    screens: [welcome, screen("about", "Language and background"), screen("needs", "Support and visit preferences")],
  },
  {
    id: "bridge-matching",
    tone: "mint",
    title: "Show why a therapist fits before asking students to book",
    explanation: "The results surface what students can use to compare therapists, including relevant background and availability. Students can filter for video, chat, or in-person visits. The profile explains why the therapist matched and puts appointment times in the same view, so students can make a decision without retracing their steps.",
    screens: [matches, screen("booking", "Therapist profile and booking")],
  },
  {
    id: "bridge-community",
    tone: "lilac",
    title: "Give students more than one way to reach out",
    explanation: "Peer discovery gives students a starting point for a conversation based on shared experiences. In the community, students can read what others are talking about and post about a concern anonymously if they’d rather keep their name private.",
    screens: [screen("students", "Peer discovery"), screen("community", "Community discussions"), screen("write", "Anonymous posting")],
  },
] as const;

function ScreenGroup({ screens, tone }: {
  screens: readonly ReturnType<typeof screen>[];
  tone?: (typeof decisions)[number]["tone"];
}) {
  return (
    <div className={`bridge-case__screens bridge-case__screens--${screens.length}`} data-tone={tone}>
      {screens.map(({ src, caption }) => (
        <figure key={src}>
          <a href={src} target="_blank" rel="noreferrer" aria-label={`Open full-size BridgeMind screen: ${caption}`}>
            <Img src={src} alt={`BridgeMind · ${caption}`} />
          </a>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const toolsUsed = ["Photoshop", "React Native", "Expo", "VS Code"];
const studyUrl = "https://pmc.ncbi.nlm.nih.gov/articles/PMC12496057/#T1";

const chapters = [
  { id: "bridge-problem", label: "The challenge" },
  { id: "bridge-case-study", label: "The solution" },
  { id: "featured-walkthrough-title", label: "Product decisions", children: decisions.map(({ id }, i) => ({ id, label: ["Onboarding", "Counselor matching", "Peer support"][i] })) },
  { id: "bridge-design", label: "Visual identity" },
  { id: "bridge-result", label: "The outcome" },
];
const readingSections = chapters.flatMap(chapter => [chapter, ...(chapter.children ?? [])]);
const MatchingDemo = projectDemos.bridgemind!;

/* Local, fictional examples: no personal data collected and no real booking. */
function PreferencesDemo() {
  const [language, setLanguage] = useState("Mandarin");
  const [format, setFormat] = useState("video");
  const matches = counselors.filter(person => person.formats.includes(format) && person.reasons.some(reason => reason.toLowerCase().includes(language.toLowerCase())));
  return <div className="project-demo project-demo--bridge bridge-case__example" data-tone="blue">
    <p className="project-demo__brand">bridge / mind</p>
    <h4>Make the match about the student.</h4>
    <p className="project-demo__footnote">Try a fictional preference. Nothing is saved.</p>
    <div className="bridge-case__fields">
      <label>Preferred language<select value={language} onChange={e => setLanguage(e.target.value)}>{["Mandarin", "Urdu", "Twi", "Spanish", "English"].map(value => <option key={value}>{value}</option>)}</select></label>
      <label>Visit format<select value={format} onChange={e => setFormat(e.target.value)}>{["video", "chat", "in person"].map(value => <option key={value}>{value}</option>)}</select></label>
    </div>
    <div className="bridge-case__example-result" role="status">
      <strong>{matches.length ? `${matches.length} sample match${matches.length > 1 ? "es" : ""}` : "No sample matches for this combination"}</strong>
      {matches.map(person => <p key={person.id}>{person.name} · {person.why}</p>)}
      {!matches.length && <p>Try another visit format or language.</p>}
    </div>
  </div>;
}

function CommunityDemo() {
  const [anonymous, setAnonymous] = useState(false);
  return <div className="project-demo project-demo--bridge bridge-case__example" data-tone="lilac">
    <p className="project-demo__brand">bridge / mind</p>
    <h4>Choose how you show up.</h4>
    <p className="project-demo__footnote">Explore the visibility of an example community post.</p>
    <div className="project-demo__options" role="group" aria-label="Example post visibility">
      <button type="button" aria-pressed={!anonymous} onClick={() => setAnonymous(false)}>Named</button>
      <button type="button" aria-pressed={anonymous} onClick={() => setAnonymous(true)}>Anonymous</button>
    </div>
    <div className="bridge-case__example-result" aria-live="polite">
      <strong>{anonymous ? "Anonymous student" : "Example student"}</strong>
      <p>What helped you feel more at home in your first semester?</p>
    </div>
    <p className="project-demo__footnote">Preview only. No post is published.</p>
  </div>;
}

export function BridgeMindCase({ project }: { project: WorkProject }) {
  useEffect(() => { document.title = "BridgeMind — case study · Bethany Finesse"; }, []);
  const [activeChapter, setActiveChapter] = useState<string>(chapters[0].id);
  const opening = useRef<HTMLDivElement>(null);
  const heroName = useRef<HTMLSpanElement>(null);
  const railName = useRef<HTMLParagraphElement>(null);
  const flyingName = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const motion = window.matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    const root = opening.current?.closest<HTMLElement>(".bridge-case");
    const story = root?.querySelector<HTMLElement>(".bridge-case__story");
    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    const smooth = (n: number) => n * n * (3 - 2 * n);
    function reset() {
      root?.style.removeProperty("--intro-alpha");
      root?.style.removeProperty("--story-alpha");
      root?.removeAttribute("data-handoff");
      if (heroName.current) heroName.current.style.opacity = "";
      if (railName.current) railName.current.style.opacity = "";
      if (flyingName.current) flyingName.current.style.visibility = "hidden";
    }
    function update() {
      frame = 0;
      const source = heroName.current, target = railName.current, clone = flyingName.current;
      if (!motion.matches || !source || !target || !clone || !root || !story || !opening.current) { reset(); return; }
      const wrapper = opening.current;
      const start = wrapper.getBoundingClientRect().top + window.scrollY;
      const end = story.getBoundingClientRect().top + window.scrollY;
      const progress = clamp((window.scrollY - start) / Math.max(1, end - start));
      if (progress >= 1 || root.matches(":focus-within") && document.activeElement?.closest(".bridge-case__story")) { reset(); return; }
      root.dataset.handoff = progress > 0 ? "moving" : "intro";
      root.style.setProperty("--intro-alpha", String(1 - smooth(clamp(progress / .53))));
      root.style.setProperty("--story-alpha", String(smooth(clamp((progress - .48) / .52))));
      if (progress <= 0) { source.style.opacity = ""; target.style.opacity = "0"; clone.style.visibility = "hidden"; return; }
      const a = source.getBoundingClientRect(), b = target.getBoundingClientRect();
      const t = smooth(progress);
      const lerp = (from: number, to: number) => from + (to - from) * t;
      const sourceStyle = getComputedStyle(source), targetStyle = getComputedStyle(target);
      const targetTop = Math.max(105, b.top - (end - window.scrollY));
      clone.style.left = `${lerp(a.left, b.left)}px`;
      clone.style.top = `${lerp(a.top, targetTop)}px`;
      clone.style.fontSize = `${lerp(parseFloat(sourceStyle.fontSize), parseFloat(targetStyle.fontSize))}px`;
      clone.style.lineHeight = `${lerp(parseFloat(sourceStyle.lineHeight), parseFloat(targetStyle.lineHeight))}px`;
      clone.style.letterSpacing = `${lerp(parseFloat(sourceStyle.letterSpacing) || 0, parseFloat(targetStyle.letterSpacing) || 0)}px`;
      clone.style.visibility = "visible";
      source.style.opacity = "0";
      target.style.opacity = "0";
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    root?.addEventListener("focusin", schedule);
    motion.addEventListener("change", schedule);
    return () => { cancelAnimationFrame(frame); reset(); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); root?.removeEventListener("focusin", schedule); motion.removeEventListener("change", schedule); };
  }, []);

  useEffect(() => {
    const sections = readingSections.flatMap(({ id }) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    let frame = 0;

    function updateActiveChapter() {
      frame = 0;
      const readingLine = Math.max(130, window.innerHeight * .28);
      let active = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top > readingLine) break;
        active = section;
      }
      setActiveChapter(active?.id ?? chapters[0].id);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActiveChapter);
    }

    updateActiveChapter();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const palette = [
    ...project.design.colors,
    { name: "Peer yellow", hex: "#F3D77A" },
    { name: "Community lavender", hex: "#C3A9EF" },
  ];
  return (
    <article className="featured-case bridge-case" aria-labelledby="bridge-title">
      <div className="bridge-case__opening" ref={opening}>
      <header className="bridge-case__opening-panel">
        <Link className="link bridge-case__back" to="/#work">← Featured Work</Link>
        <div className="bridge-case__intro">
          <p className="featured-case__eyebrow">Mobile app design and development · First place at UNT NSBE Hackathon</p>
          <h1 className="bridge-case__title" id="bridge-title">
            <span className="bridge-case__name" ref={heroName}>BridgeMind</span> helps international students <em>find a therapist who gets them.</em>
          </h1>
          <p className="bridge-case__summary">Find care in your language, book a time that works, and connect with students who share your experience.</p>
          <ul className="bridge-case__tools" aria-label="Tools used">
            {toolsUsed.map((tool) => <li key={tool} className="chip">{tool}</li>)}
          </ul>
          <a className="link bridge-case__read" href="#bridge-problem">Read the case study <span aria-hidden="true">↓</span></a>
        </div>
      </header>
      </div>

      {createPortal(<span aria-hidden="true" className="bridge-case__flying-name" ref={flyingName}>BridgeMind</span>, document.body)}
      <div className="bridge-case__story">
        <aside className="bridge-case__rail">
          <p className="bridge-case__rail-title" ref={railName}>BridgeMind</p>
          <nav aria-label="BridgeMind case study sections">
            <ul>
              {chapters.map(({ id, label, children }, index) => (
                <li key={id}>
                  <a href={`#${id}`} aria-current={activeChapter === id ? "location" : undefined} className={children?.some(child => child.id === activeChapter) ? "is-parent-active" : undefined}><span className="bridge-case__chapter-no">{String(index + 1).padStart(2, "0")}</span>{label}</a>
                  {children && <ul className="bridge-case__subnav">{children.map(child => <li key={child.id}><a href={`#${child.id}`} aria-current={activeChapter === child.id ? "location" : undefined}>{child.label}</a></li>)}</ul>}
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="bridge-case__article">
          <section className="featured-case__section" id="bridge-problem">
            <p className="featured-case__eyebrow">01 / {project.challenge.event}</p>
            <h2>The challenge</h2>
            <p className="body">The UNT NSBE Hackathon asked teams to improve accessibility, safety, or sustainability in an underserved community and address a real challenge in a country they cared about. We focused on international students who face language barriers and have trouble finding therapists who understand their cultural background.</p>
            <dl className="bridge-case__stats">
              <div><dt>33.7%</dt><dd>Screened positive for clinically significant anxiety</dd></div>
              <div><dt>32.6%</dt><dd>Screened positive for clinically significant depression</dd></div>
              <div><dt>8.5%</dt><dd>Were receiving counseling or therapy when surveyed</dd></div>
            </dl>
            <p className="small">Weighted estimates from 44,560 international students at U.S. colleges and universities surveyed between 2015 and 2024. <a className="link" href={studyUrl}>Healthy Minds Study analysis ↗︎</a></p>
            <p className="body">We designed BridgeMind to make language and cultural fit visible before students book. Peer connections and anonymous discussions offer a lower-pressure place to start.</p>
          </section>
          <section className="featured-case__section" id="bridge-case-study">
            <p className="featured-case__eyebrow">02 / Our approach</p>
            <h2>The solution</h2>
            <p className="bridge-case__lede">BridgeMind brings therapist matching, booking, and peer support together for international students.</p>
            <p className="body">Students share their language, background, and what they want support with. BridgeMind shows therapists who fit, explains the match in each profile, and lets students choose a time. They can also connect with peers or talk through concerns anonymously in the community.</p>
            <ScreenGroup screens={[welcome, matches]} />
          </section>

          <section className="featured-case__section" id="featured-walkthrough-title">
            <p className="featured-case__eyebrow">03 / Product development</p>
            <h2>Product decisions</h2>
            <p className="bridge-case__lede">Every feature starts with a barrier we wanted to remove.</p>
            {decisions.map(({ id, title, explanation, screens, tone }, index) => (
              <div className="bridge-case__decision" key={id} id={id}>
                <p className="featured-case__eyebrow">0{index + 1} / { ["Cultural fit", "Informed choice", "Belonging"][index] }</p>
                <h3>{title}</h3>
                <p className="body">{explanation}</p>
                {index === 0 && <ScreenGroup screens={screens.slice(1)} tone={tone} />}
                <div className="bridge-case__try">
                  <p className="featured-case__eyebrow">Interactive example</p>
                  {index === 0 ? <PreferencesDemo /> : index === 1 ? <><MatchingDemo /><p className="small">Fictional profiles and sample appointment times. No real appointments.</p></> : <CommunityDemo />}
                </div>
              </div>
            ))}
          </section>
          <section className="featured-case__section" id="bridge-design">
            <p className="featured-case__eyebrow">04 / Design language</p>
            <h2>Visual identity</h2>
            <p className="body">A warm paper base ties the app together and makes the experience feel quieter. Blue marks onboarding, mint marks counselor discovery, yellow marks peers, and lavender marks community. These consistent visual cues help students recognize where they are without having to remember navigation patterns. Space Grotesk gives the wordmark its personality, while Space Mono creates a consistent rhythm for labels and practical information.</p>
            <div className="featured-case__design">
              <div className="featured-case__specimen surface">
                <h3>Color palette</h3>
                <ul className="featured-case__swatches bridge-case__swatches">
                  {palette.map(({ name, hex }) => <li key={hex}><span className="featured-case__swatch" style={{ backgroundColor: hex }} aria-hidden /><strong>{name}</strong><code>{hex}</code></li>)}
                </ul>
              </div>
              <div className="featured-case__specimen surface">
                <h3>Typography</h3>
                {project.design.typography.map(({ name, use, family, sample }) => (
                  <div key={name} className="featured-case__type">
                    <span style={{ fontFamily: family }}>{sample}</span>
                    <p><strong>{name}</strong> · {use}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <section className="featured-case__section" id="bridge-result">
            <p className="featured-case__eyebrow">05 / Hackathon outcome</p>
            <h2>The outcome</h2>
            <p className="body">Our team won first place at the annual UNT NSBE Hackathon. The prototype brought culturally aware counselor discovery and peer support into a single student-centered experience.</p>
            <div className="bridge-case__links">
              <a className="link" href="https://github.com/bethanyfinesse/bridgemindapp" target="_blank" rel="noreferrer">View the code ↗︎</a>
              <a className="link" href="https://lnkd.in/exPkPeqj" target="_blank" rel="noreferrer">View the hackathon presentation ↗︎</a>
            </div>
          </section>
        </div>
      </div>
      <footer className="featured-case__next"><Link className="link" to="/#work">← Featured Work</Link><Link className="link" to="/work/aimend">Next · AiMEND →</Link></footer>
    </article>
  );
}
