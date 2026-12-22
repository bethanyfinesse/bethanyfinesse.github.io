import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ph, PHONE } from "../phone";
import { Rise } from "../redesign/Rise";
import { Link } from "../router";
import "../redesign/cards.css";

const R = "/images/redesign";

/** What I do — dictionary entries beside the silver laptop and phones (redesign, wine theme). */
export function WhatIDo() {
  const [pos, setPos] = useState(50);
  const lap = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  // once the laptop arrives, the slider sweeps across by itself so people see they can drag it
  useEffect(() => {
    const el = lap.current;
    if (!el || PHONE || typeof IntersectionObserver === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const keys = [50, 16, 84, 50], dur = 2600, t0 = performance.now() + 700;
      const ease = (t: number) => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
      const step = (now: number) => {
        if (touched.current) return;
        const t = Math.max(0, Math.min(1, (now - t0) / dur)), seg = Math.min(2, Math.floor(t * 3)), lt = ease(t * 3 - seg);
        setPos(Math.round(keys[seg] + (keys[seg + 1] - keys[seg]) * lt));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: .45 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section aria-labelledby="wid-title" className="rd-wid" id="what-i-do">
      <div className="rd-wrap rd-two rd-wid__head">
        <div className="rd-lockup" data-rd>
          <p className="rd-paren">( services )</p>
          <h2 id="wid-title" className="rd-hd"><Rise text="what i" /> <b><Rise text="do." start={2} /></b></h2>
        </div>
        <p className="rd-body" data-rd="up">Website redesigns, digital experiences, and just about anything else you can picture.</p>
      </div>

      <div className="rd-crow rd-crow--one">
        <article className="rd-svc" id="service-one" data-rd="up">
          <div className="rd-entry"><h3 className="rd-sub">website <b>redesigns.</b></h3><p className="rd-pos">( 01 )</p></div>
          <p className="rd-meta">web design &amp; development</p>
          <p className="rd-body">Your website should be <b className="rd-nw">easy to use</b> and look like your brand. I redesign it — and I can build it, too.</p>
          <div className="rd-links">
            <Link onClick={() => sessionStorage.setItem("topic", "a website redesign")} to="/?topic=a%20website%20redesign#lets-talk">[ start a redesign → ]</Link>
            <Link to="/work/portfolio-redesign">[ see my portfolio redesign → ]</Link>
          </div>
        </article>
        <figure className="rd-card rd-card--lap">
          <div className="rd-lap rd-dev" ref={lap} data-rd="lift">
            <img src={ph(`${R}/silver-service-laptop.webp`)} alt="" draggable={false} />
            <div className="rd-scr" style={{ "--pos": `${pos}%` } as CSSProperties}>
              <img className="rd-scr__shot" src={ph(`${R}/portfolio-old.webp`)} alt="My old portfolio homepage" draggable={false} />
              <img className="rd-scr__shot rd-scr__shot--new" src={ph(`${R}/portfolio-new.webp`)} alt="My redesigned portfolio homepage" draggable={false} />
              <span className="rd-scr__line" aria-hidden="true" />
              <span className="rd-scr__knob" aria-hidden="true">↔︎</span>
              <input className="rd-scr__range" type="range" min="0" max="100" value={pos} onChange={(e) => { touched.current = true; setPos(Number(e.currentTarget.value)); }}
                aria-label="Before and after: my portfolio redesign" aria-valuetext={`${pos}% before, ${100 - pos}% after`} />
              <span aria-hidden="true" className="rd-scr__tag rd-scr__tag--before">Before</span>
              <span aria-hidden="true" className="rd-scr__tag rd-scr__tag--after">After</span>
            </div>
          </div>
          <div className="rd-ba" role="group" aria-label="My portfolio: before or after">
            <button type="button" aria-pressed={pos === 100} onClick={() => { touched.current = true; setPos(100); }}>[ before ]</button>
            <button type="button" aria-pressed={pos === 0} onClick={() => { touched.current = true; setPos(0); }}>[ after ]</button>
          </div>
          <figcaption className="rd-card__cap"><span>( my portfolio )</span><span className="rd-cap--drag">( drag me · before → after )</span><span className="rd-cap--tap">( tap to compare )</span></figcaption>
        </figure>
      </div>

      <div className="rd-crow rd-crow--two">
        <div className="rd-card rd-card--phones"><div className="rd-phones rd-dev" data-rd="fan">
          <figure><figcaption className="rd-cap">( doable )</figcaption><img src={ph(`${R}/silver-doable-garden.webp`)} alt="Doable community garden screen" draggable={false} /></figure>
          <figure><figcaption className="rd-cap">( bridgemind )</figcaption><img src={ph(`${R}/silver-bridgemind-matches.webp`)} alt="BridgeMind counselor matches screen" draggable={false} /></figure>
        </div></div>
        <article className="rd-svc" id="service-two" data-rd="up">
          <div className="rd-entry"><h3 className="rd-sub">anything you can <b>picture.</b></h3><p className="rd-pos">( 02 )</p></div>
          <p className="rd-meta">design &amp; creative work</p>
          <p className="rd-body">Apps, flyers, social posts, and event graphics. If it isn’t a website redesign, <b className="rd-nw">ask anyway</b> — I probably can.</p>
          <div className="rd-links">
            <Link onClick={() => sessionStorage.setItem("topic", "a request")} to="/?topic=a%20request#lets-talk">[ send a request → ]</Link>
            <Link to="/#work">[ explore my work → ]</Link>
          </div>
        </article>
      </div>
    </section>
  );
}
