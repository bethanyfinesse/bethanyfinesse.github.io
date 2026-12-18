import { WORK, type WorkProject } from "../content";
import { Link } from "../router";
import "./approvedEditorial.css";
import "./featuredMockupCorrection.css";

function ProjectCard({ project, number }: { project: WorkProject; number: string }) {
  const { slug, name, kind, tagline } = project;
  return (
    <article className={`editorial-project editorial-project--${slug}`}>
      <Link to={`/work/${slug}`} className="editorial-project__link" aria-label={`${name} case study`}>
        <div className="editorial-project__art">
          {slug === "doable" ? <div className="editorial-project__trio" role="img" aria-label="Doable discovery, welcome and garden screens">
            {["discovery", "welcome", "garden"].map(screen => <img key={screen} src={`/images/home-devices/doable-${screen}.webp`} alt="" loading="lazy" />)}
          </div> : slug === "bridgemind" ? <div className="editorial-project__trio" role="img" aria-label="BridgeMind matches, welcome and community screens">
            {["matches", "welcome", "community"].map(screen => <img key={screen} src={`/images/home-devices/bridgemind-${screen}.webp`} alt="" loading="lazy" />)}
          </div> : <div className="home-rose-laptop-live"><img className="home-rose-laptop-shell" src="/images/home-devices/service-laptop.webp" alt="" loading="lazy" /><img className="home-rose-laptop-screen" src="/images/projects/aimend-clean-dashboard.webp" alt="AiMEND savings dashboard on a rose-colored laptop" loading="lazy" /></div>}
        </div>
        <div className="editorial-project__info">
          <p className="editorial-project__meta">{number} / {kind}</p>
          <h3>{name}</h3><p className="editorial-project__description">{tagline}</p>
          <span className="editorial-project__cta">view case study <span aria-hidden>↗</span></span>
        </div>
      </Link>
    </article>
  );
}

export function Work() {
  return <section id="work" className="approved-work" aria-labelledby="work-title">
    <div className="approved-work__paper">
      <h2 id="work-title">FEATURED WORK.</h2>
      <div className="approved-work__grid">
        {["bridgemind", "doable", "aimend"].map(slug => {
          const project = WORK.find(item => item.slug === slug);
          return project ? <ProjectCard key={slug} project={project} number={String(WORK.indexOf(project) + 1).padStart(2, "0")} /> : null;
        })}
      </div>
    </div>
  </section>;
}
