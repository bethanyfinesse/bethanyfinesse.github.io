import { ph } from "../phone";
/**
 * Cover — approved design (Figma, Round 19 · "v5 · Nested tighter · audited").
 * All four lines are Bethany's own 3x exports from that frame, placed at the frame's exact
 * coordinates, so the ink texture matches Figma. Real text is kept for screen readers and search.
 */
const ART = "/images/ink-home";

export function Landing() {
  return (
    <section id="top" className="landing landing--cover" aria-label="intro">
      <div className="cover">
        <p className="cover__lead">
          <span className="cover__sr">( the portfolio of )</span>
          <img src={ph(`${ART}/cover-lead-v9.webp`)} alt="" aria-hidden width={912} height={126} decoding="async" />
        </p>
        <h1 className="cover__name">
          <span className="cover__sr">bethany finesse.</span>
          <img className="cover__first" src={ph(`${ART}/cover-bethany-v9.webp`)} alt="" aria-hidden width={2777} height={773} decoding="async" fetchPriority="high" />
          <img className="cover__last" src={ph(`${ART}/cover-finesse-v9.webp`)} alt="" aria-hidden width={2642} height={656} decoding="async" fetchPriority="high" />
        </h1>
        <p className="cover__sig">
          <span className="cover__sr">( not your average one, of course. )</span>
          <img src={ph(`${ART}/cover-sig-v9.webp`)} alt="" aria-hidden width={764} height={134} decoding="async" />
        </p>
      </div>
    </section>
  );
}
