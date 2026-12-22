import { useEffect, useRef, useState } from "react";
import type { WorkProject } from "../content";
import { Img } from "./ui";

export function ProjectWalkthrough({ project }: { project: WorkProject }) {
  const { display, screens } = project;
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const steps = Array.from(list.current?.children ?? []);
    const desktop = window.matchMedia("(min-width: 781px) and (min-height: 620px)");
    let frame = 0;
    let current = 0;

    const update = () => {
      frame = 0;
      if (!desktop.matches) return;
      const readingLine = window.innerHeight * 0.46;
      const next = steps.findIndex((step) => step.getBoundingClientRect().bottom > readingLine);
      const index = next === -1 ? steps.length - 1 : next;
      if (index === current) return;
      setActive(index);
      current = index;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [project.slug]);

  return (
    <div className={`featured-tour featured-tour--${display}`}>
      <ol className="featured-tour__steps" ref={list}>
        {screens.map(({ src, fullSrc, alt, caption, detail, chapter }, index) => (
          <li key={src} className={`featured-tour__step${active === index ? " is-current" : ""}`}>
            <div className="featured-tour__copy">
              <span className="featured-tour__index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              {chapter && <p className="featured-case__eyebrow">{chapter}</p>}
              <h3>{caption}</h3>
              {detail && <p className="body">{detail}</p>}
              <p className="sr-only">{alt}</p>
              <a className="link" href={src} target="_blank" rel="noreferrer" aria-label={`View full-size screen for ${caption.toLowerCase()}`}>View full size ↗︎</a>
              {fullSrc && <a className="link featured-tour__source" href={fullSrc} target="_blank" rel="noreferrer" aria-label={`Open original demo frame for ${caption.toLowerCase()}`}>Original demo frame ↗︎</a>}
            </div>
            <div className="featured-tour__inline" aria-hidden="true">
              <Img src={src} fallback="frame" />
            </div>
          </li>
        ))}
      </ol>
      <div className="featured-tour__stage" aria-hidden="true">
        <div className="featured-tour__frame">
          {screens.map(({ src, focus }, index) => (
            <div key={src} className={`featured-tour__slide${focus ? ` featured-tour__slide--${focus}` : ""}${active === index ? " is-current" : ""}`}>
              <Img src={src} fallback="frame" />
            </div>
          ))}
        </div>
        <div className="featured-tour__progress">
          <span>{screens[active].caption}</span>
          <span>{active + 1} / {screens.length}</span>
        </div>
      </div>
    </div>
  );
}
