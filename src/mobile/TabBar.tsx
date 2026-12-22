import { useEffect, useState } from "react";
import { Link, useRoute } from "../router";
import { useActiveSection } from "../hooks/useReveal";
import { PHONE } from "../phone";

const TABS = [
  { id: "about", label: "about" },
  { id: "what-i-do", label: "what i do" },
  { id: "work", label: "work" },
  { id: "lets-talk", label: "talk" },
];

/** Phone only: the site's navigation, pinned at the bottom where a thumb can reach it. */
export function TabBar() {
  const { path } = useRoute();
  const home = path === "/";
  const active = useActiveSection(TABS.map((t) => t.id), home);
  const current = home ? active : path.startsWith("/work/") ? "work" : "";
  void TABS.findIndex((t) => t.id === current);
  // hide while scrolling down (more room to read), show on any scroll up, near the top, or at the very end
  const [away, setAway] = useState(false);
  useEffect(() => {
    let last = scrollY, raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = scrollY, d = y - last, end = y + innerHeight >= document.documentElement.scrollHeight - 40;
        if (y < 80 || end || d < -6) setAway(false); else if (d > 6) setAway(true);
        last = y;
      });
    };
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  if (home && PHONE) return null; // the phone homepage has its own chapter tabs on the desk
  return (
    <nav className={`m-tabs${away ? " is-away" : ""}`} aria-label="Sections" onFocus={() => setAway(false)}>
      {TABS.map((t) => (
        <Link key={t.id} to={`/#${t.id}`} className={current === t.id ? "is-on" : undefined} aria-current={current === t.id ? "true" : undefined}>
          {current === t.id ? `( ${t.label} )` : t.label}
        </Link>
      ))}
    </nav>
  );
}
