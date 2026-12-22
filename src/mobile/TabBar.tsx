import { Link, useRoute } from "../router";
import { useActiveSection } from "../hooks/useReveal";

const TABS = [
  { id: "about", label: "about" },
  { id: "what-i-do", label: "services" },
  { id: "work", label: "work" },
  { id: "lets-talk", label: "talk" },
];

/** Phone only: the site's navigation, pinned at the bottom where a thumb can reach it. */
export function TabBar() {
  const { path } = useRoute();
  const home = path === "/";
  const active = useActiveSection(TABS.map((t) => t.id), home);
  const current = home ? active : path.startsWith("/work/") ? "work" : "";
  return (
    <nav className="m-tabs" aria-label="Sections">
      {TABS.map((t) => (
        <Link key={t.id} to={`/#${t.id}`} className={current === t.id ? "is-on" : undefined} aria-current={current === t.id ? "true" : undefined}>
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
