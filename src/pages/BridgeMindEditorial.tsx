import { useEffect, useRef, useState } from "react";
import type { WorkProject } from "../content";
import { Img } from "../components/ui";
import { Link } from "../router";
import "./bridgeMindEditorial.css";

const base = "/images/projects/bridge-editorial/";
const features = [
  { number: "01", title: "Start with how you feel.", text: "A short check-in gives students a starting point for finding relevant support.", metric: "35%", evidence: "pooled estimate for not knowing where to seek help among college students with mental health concerns.", source: "Help-seeking meta-analysis, 2025", url: "https://doi.org/10.1111/jcpp.14145", extra: "https://pubmed.ncbi.nlm.nih.gov/17576282/", extraLabel: "Research on naming emotions", screens: [["home", "Mood check-in"], ["needs", "Support preferences"]] },
  { number: "02", title: "Find someone who understands.", text: "Students can see a counselor’s languages, background, and specialties before booking. Visible availability and direct booking make the next step clear.", metric: "2×", evidence: "effectiveness reported for native-language versus English-language interventions in a meta-analysis of culturally adapted care.", source: "Griner & Smith, 2006", url: "https://pubmed.ncbi.nlm.nih.gov/22122142/", extra: "", extraLabel: "", screens: [["matches", "Counselor matches"], ["booking", "Counselor profile and booking"]] },
  { number: "03", title: "Find your people.", text: "Students can find peers who share their background.", metric: "60–65%", evidence: "loneliness or isolation reported in studies of international students in Australia.", source: "Maharaj et al., 2024", url: "https://pubmed.ncbi.nlm.nih.gov/39150335/", extra: "", extraLabel: "", screens: [["students", "Student discovery"], ["student", "Student profile"]] },
  { number: "04", title: "Speak without fear of judgment.", text: "Anonymous posts and replies are designed to reduce the pressure of sharing personal experiences.", metric: "28%", evidence: "estimated prevalence of stigma as a help-seeking barrier among college students; privacy concerns were also 28%.", source: "Help-seeking meta-analysis, 2025", url: "https://doi.org/10.1111/jcpp.14145", extra: "", extraLabel: "", screens: [["community", "Community discussions"], ["thread", "Anonymous post and replies"]] },
];
function RevealWords({ text }: { text: string }) {
  return <span className="bridge-word-line" aria-label={text}>{text.split(" ").map((word, i) => <span aria-hidden="true" className="bridge-word" key={i} style={{ animationDelay: `${i * 55}ms` }}>{word}{" "}</span>)}</span>;
}

export function BridgeMindEditorial({ project }: { project: WorkProject }) {
  useEffect(() => { document.title = `${project.name} — case study · Bethany Finesse`; }, [project.name]);
  const root = useRef<HTMLElement>(null);
  const cover = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState("");
  async function copyColor(hex: string) {
    try { await navigator.clipboard.writeText(hex); setCopied(hex); }
    catch { setCopied("Copy unavailable; select the hex code manually."); }
  }
  useEffect(() => {
    const el = root.current;
    if (!el || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("bridge-arrived"); observer.unobserve(entry.target); }
    }), { threshold: 0.08 });
    el.querySelectorAll("[data-bridge-motion]").forEach(node => { node.classList.add("bridge-motion-ready"); observer.observe(node); });
    return () => { observer.disconnect(); el.querySelectorAll(".bridge-motion-ready").forEach(node => node.classList.remove("bridge-motion-ready")); };
  }, []);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (cover.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const rect = cover.current.getBoundingClientRect();
          const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight * .85)));
          cover.current.style.setProperty("--bridge-cover-progress", String(progress));
          cover.current.style.setProperty("--bridge-cover-scale", String(.90 + .10 * progress));
          cover.current.style.setProperty("--bridge-cover-spread", `${progress * 18}px`);
        }
        const nodes = root.current?.querySelectorAll<HTMLElement>(".bridge-editorial__feature");
        if (!nodes?.length) return;
        // Hold the current decision until the next text enters the reading zone.
        const readingLine = window.innerHeight * .42;
        let current = 0;
        nodes.forEach((node, i) => {
          const caption = node.querySelector("figcaption");
          if ((caption ?? node).getBoundingClientRect().top <= readingLine) current = i;
        });
        setSelected(current);
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update); update();
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return (
    <article ref={root} className="bridge-app-case bridge-editorial" aria-labelledby="bridge-title">
      <header className="bridge-editorial__hero">
        <div className="bridge-editorial__intro bridge-entrance">
          <Link to="/#work" className="link">← featured work</Link>
          <p className="bridge-editorial__label">01 / product design</p>
          <h1 id="bridge-title" className="bridge-app-title"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="3.5"/><path d="M5 31h38M12 31a12 12 0 0 1 24 0M19 31v-6m10 6v-6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/></svg><span>bridge<span>mind</span></span></h1>
          <p className="bridge-editorial__headline">Support that speaks <span className="bridge-hero-blue">your language.</span></p>
          <p className="body"><span className="bridge-hero-green">Culturally relevant care</span>, <span className="bridge-hero-gold">peer connections</span> and <span className="bridge-hero-lilac">anonymous support</span> for international students.</p>
          <p className="bridge-hero-credit"><span className="bridge-credit-award">First place</span> <span aria-hidden="true">·</span> UNT NSBE Hackathon</p>
        </div>
        <figure ref={cover} className="bridge-editorial__cover bridge-three-cover" aria-label="BridgeMind welcome, counselor matching and community screens">
          <div className="bridge-floating-stage">
            {[["matches", "Counselor matching", "left"], ["community", "Anonymous community", "right"], ["welcome", "BridgeMind welcome", "primary"]].map(([file, label, position]) => <div key={file} className={`bridge-floating-screen bridge-floating-screen--${position}`}><img src={`${base}matte-${file}.webp`} alt={label} width={675} height={1488} decoding="async" loading="eager" /></div>)}
          </div>
        </figure>
      </header>
      <section className="bridge-editorial__section bridge-story-event bridge-story-chapter" aria-labelledby="bridge-event-title">
        <div className="bridge-story-event__copy" data-bridge-motion>
          <p className="bridge-editorial__label">02 / where it started</p>
          <h2 id="bridge-event-title"><RevealWords text="We came to learn." /><span className="bridge-story-accent"><RevealWords text="We left with first place." /></span></h2>
          <p className="body">At the annual UNT NSBE Hackathon, we came together to learn, have fun and build something meaningful.</p>
        </div>
        <div className="bridge-story-event__photos bridge-event-compact" data-bridge-motion>
          <div className="bridge-event-pair">
            <a href="/images/projects/nsbe-hackathon-team.webp" target="_blank" rel="noopener noreferrer" aria-label="View team photo"><Img src="/images/projects/nsbe-hackathon-team.webp" alt="Our hackathon team" /></a>
            <a href="/images/projects/nsbe-hackathon-presentation.webp" target="_blank" rel="noopener noreferrer" aria-label="View presentation photo"><Img src="/images/projects/nsbe-hackathon-presentation.webp" alt="Presenting at UNT NSBE" /></a>
          </div>
        </div>
      </section>
      <section className="bridge-editorial__section bridge-prompt-chapter" aria-labelledby="bridge-prompt-heading" data-bridge-motion>
        <p className="bridge-editorial__label">03 / the hackathon prompt</p>
        <h2 id="bridge-prompt-heading" className="bridge-prompt-reveal"><RevealWords text="Improve accessibility, safety or sustainability in underserved communities." /></h2>
        <p className="body bridge-prompt-context">Address a real-world challenge in a country we care about.</p>
      </section>
      <section className="bridge-editorial__section bridge-editorial__story bridge-response-chapter" aria-labelledby="bridge-challenge">
        <div className="bridge-response-copy" data-bridge-motion>
          <p className="bridge-editorial__label">04 / the opportunity</p>
          <h2 id="bridge-challenge"><RevealWords text="Finding help shouldn’t be another challenge." /></h2>
          <p className="body"><strong>Language barriers, stigma and isolation</strong> can make mental health support difficult to access for international students.</p>
          <p className="body">Our response: make <strong>care, connection and understanding</strong> accessible in one place. Help Now offers a separate path to urgent resources.</p>
        </div>
        <div className="bridge-response-visual" data-bridge-motion><img src={`${base}home.webp`} alt="BridgeMind emotional check-in and support options" width={780} height={1688} loading="lazy" decoding="async" /></div>
      </section>
      <section className="bridge-editorial__section" id="featured-walkthrough-title" aria-labelledby="bridge-features">
        <p className="bridge-editorial__label">05 / product decisions</p>
        <h2 id="bridge-features" data-bridge-motion className="bridge-editorial__section-title"><RevealWords text="Designed around the student." /></h2>
        <p className="bridge-research-note">The stats come from published research. We haven’t measured BridgeMind’s outcomes. The following screens show a later refinement of our hackathon prototype, not a live counseling service.</p>
        <div className="bridge-feature-index" aria-label="Explore product decisions">{features.map((feature, i) => <button key={feature.number} type="button" aria-pressed={selected === i} onClick={() => {setSelected(i); document.getElementById(`bridge-feature-${i}`)?.scrollIntoView({block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});}}>{feature.number} <span>{["Check in", "Counselors", "Students", "Community"][i]}</span></button>)}</div>
        <div className="bridge-fidelity-tour">
        <div className="bridge-editorial__features">
          {features.map((feature, i) => (
            <figure className={`bridge-editorial__feature ${selected === i ? "is-focused" : ""}`} id={`bridge-feature-${i}`} key={feature.number} data-bridge-motion>
              <div className="bridge-editorial__screen">{feature.screens.map(([file, label]) => <Img key={file} src={`${base}${file}.webp`} alt={label} />)}</div>
              <figcaption>
                <p className="bridge-editorial__label">{feature.number} / feature</p>
                <h3><RevealWords text={feature.title} /></h3>
                <p className="body">{feature.text}</p>
                <div className="bridge-evidence"><strong>{feature.metric}</strong><div><p>{feature.evidence}</p><a href={feature.url} target="_blank" rel="noopener noreferrer">{feature.source} ↗︎</a></div></div>
                {feature.extra && <a className="bridge-evidence-extra" href={feature.extra} target="_blank" rel="noopener noreferrer">{feature.extraLabel} ↗︎</a>}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="bridge-fidelity-stage" aria-hidden="true">
          <div className="bridge-fidelity-stage__frame">
            {features.map((feature, i) => <div key={feature.number} className={`bridge-fidelity-slide bridge-fidelity-slide--${i} ${selected === i ? "is-current" : ""}`}>
              {feature.screens.map(([file]) => <img key={file} src={`${base}${file}.webp`} alt="" width={780} height={1688} decoding="async" loading="lazy" />)}
            </div>)}
          </div>
          <p className="bridge-fidelity-stage__caption">{features[selected].number} / {features[selected].title}</p>
        </div>
        </div>
      </section>
      <section className="bridge-editorial__section bridge-editorial__identity bridge-identity-board" aria-labelledby="bridge-identity">
        <div className="bridge-identity-intro" data-bridge-motion>
          <div><p className="bridge-editorial__label">06 / visual identity</p><h2 id="bridge-identity"><RevealWords text="A little softer by design." /></h2></div>
          <p className="body">Warm paper, expressive typography and soft color cues make support feel approachable. Each color identifies a different part of the experience.</p>
        </div>
        <div className="bridge-identity-pair" data-bridge-motion>
          <div className="bridge-type-card"><span className="bridge-board-tag">TYPE</span><div className="bridge-type-pair"><div><span className="bridge-aa bridge-grotesk-aa">Aa</span><b>Space Grotesk</b><small>Wordmark &amp; names</small></div><div><span className="bridge-aa bridge-mono-aa">Aa</span><b>Space Mono</b><small>Headings &amp; interface</small></div></div></div>
          <div className="bridge-palette-card" aria-label="BridgeMind colors">{[{name:"Paper",hex:"#E6DFD5"},{name:"Ink",hex:"#141414"},{name:"Blue",hex:"#8FBCF2"},{name:"Green",hex:"#9FD6A6"},{name:"Yellow",hex:"#F3D77A"},{name:"Lilac",hex:"#C3A9EF"}].map(color => <button type="button" key={color.hex} className="bridge-color-strip" style={{backgroundColor:color.hex,color:color.name === "Ink" ? "#F6EFE6" : "#141414"}} aria-label={`Copy ${color.name} ${color.hex}`} onClick={() => copyColor(color.hex)}><span>{color.name}</span><small>{color.hex}</small><em>{copied === color.hex ? "Copied!" : "Click to copy"}</em></button>)}</div>
          <span className="bridge-copy-status" role="status">{copied.startsWith("#") ? `${copied} copied` : copied}</span>
        </div>
      </section>
      <section className="bridge-editorial__section bridge-editorial__outcome" aria-labelledby="bridge-outcome" data-bridge-motion>
        <p className="bridge-editorial__label" id="bridge-outcome">07 / a final reflection</p>
        <aside className="bridge-linkedin-card bridge-announcement" aria-label="Hackathon announcement">
          <div className="bridge-announcement__quote">
            <span className="bridge-editorial__label">FROM LINKEDIN</span>
            <blockquote>“From the start, we reminded each other: we weren’t here to win, we were here to learn and have a good time.”</blockquote>
            <div className="bridge-announcement__author"><img src="/images/experience-headshot.webp" alt="Bethany Finesse" loading="lazy" width="64" height="64" /><div><strong>Bethany Finesse</strong><span>From my LinkedIn hackathon announcement</span></div></div>
            <a href="https://www.linkedin.com/feed/update/urn:li:ugcPost:7395203682658799616/" target="_blank" rel="noopener noreferrer">Read the original post on LinkedIn ↗︎</a>
          </div>
        </aside>
        <a className="link bridge-story-github" href="https://github.com/bethanyfinesse/bridgemindapp" target="_blank" rel="noopener noreferrer">Explore the project on GitHub ↗︎</a>
      </section>
      <footer className="featured-case__next"><Link to="/#work" className="link">← all featured work</Link><Link to="/work/aimend" className="link">next · AiMEND →</Link></footer>
    </article>
  );
}
