import { WORK, type WorkProject } from "../content";
import { ph } from "../phone";
import { Link } from "../router";
import { Rise } from "../redesign/Rise";

const R = "/images/redesign";
/** the short tag pushed to the right of each name, and the phrase set in bold inside each tagline */
const TAG: Record<string, string> = { bridgemind: "( app )", doable: "( app )", aimend: "( prototype )" };
const BOLD: Record<string, string> = { bridgemind: "international students", doable: "fit the time you have", aimend: "Water-use estimates" };

function Tagline({ slug, text }: { slug: string; text: string }) {
  const b = BOLD[slug];
  const i = b ? text.indexOf(b) : -1;
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<b className="rd-nw">{b}</b>{text.slice(i + b.length)}</>;
}

function Art({ slug }: { slug: string }) {
  if (slug === "aimend") return (
    <div className="rd-card rd-card--wlap"><div className="rd-lap rd-lap--work rd-dev" data-rd="lift">
      <img src={ph(`${R}/silver-service-laptop.webp`)} alt="" loading="lazy" />
      <div className="rd-scr"><img src={ph("/images/projects/aimend-clean-dashboard.webp")} alt="AiMEND savings dashboard" loading="lazy" /></div>
    </div></div>
  );
  const screens = slug === "doable" ? ["discovery", "welcome", "garden"] : ["community", "welcome", "matches"];
  return (
    <div className="rd-card rd-card--trio"><div className="rd-trio rd-dev" data-rd="fan" role="img" aria-label={`${slug === "doable" ? "Doable" : "BridgeMind"} app screens`}>
      {screens.map((s) => <img key={s} src={ph(`${R}/silver-${slug}-${s}.webp`)} alt="" loading="lazy" />)}
    </div></div>
  );
}

function Text({ project }: { project: WorkProject }) {
  return (
    <div className="rd-txt" data-rd="up">
      <div className="rd-entry"><h3 className="rd-sub">{project.name}</h3><p className="rd-pos">{TAG[project.slug]}</p></div>
      <p className="rd-meta">{project.kind}</p>
      <p className="rd-body rd-body--sm"><Tagline slug={project.slug} text={project.tagline} /></p>
      <span className="rd-links"><span className="rd-link">[ view case study <span className="rd-arr">→</span> ]</span></span>
    </div>
  );
}

/** Featured work — three projects, numbers on the images only (redesign, wine theme). */
export function Work() {
  const pick = (slug: string) => WORK.find((p) => p.slug === slug);
  const [bm, dv, am] = ["bridgemind", "doable", "aimend"].map(pick);
  return (
    <section id="work" className="rd-feat" aria-labelledby="work-title">
      <div className="rd-wrap">
        <div className="rd-lockup" data-rd>
          <p className="rd-paren">( three projects )</p>
          <h2 id="work-title" className="rd-hd"><Rise text="featured" /> <b><Rise text="work." start={1} /></b></h2>
        </div>
        <div className="rd-grid">
          {[bm, dv].map((p, i) => p && (
            <Link key={p.slug} to={`/work/${p.slug}`} className="rd-proj" aria-label={`${p.name} case study`}>
              <span className="rd-num">({i + 1})</span>
              <Art slug={p.slug} />
              <Text project={p} />
            </Link>
          ))}
          {am && (
            <Link to={`/work/${am.slug}`} className="rd-proj rd-proj--wide" aria-label={`${am.name} case study`}>
              <div className="rd-proj__art"><span className="rd-num">(3)</span><Art slug={am.slug} /></div>
              <Text project={am} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
