import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAV } from "../content";
import { Link, useRoute } from "../router";
import { useActiveSection } from "../hooks/useReveal";

/** Pinned nav. On the home page the olive selector glides to whichever section is on screen. */
export function Nav() {
  const { path } = useRoute();
  const home = path === "/";
  const active = useActiveSection([...NAV.map((n) => n.id), "lets-talk"], home);
  const routeActive = path.startsWith("/work/") || path.startsWith("/projects/") ? "work" : "";
  const current = home ? active : routeActive;

  const links = useRef<Record<string, HTMLAnchorElement | null>>({});
  const wrap = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useLayoutEffect(() => {
    const el = current ? links.current[current] : null;
    if (!el || !wrap.current) { setBox(null); return; }
    const a = el.getBoundingClientRect(), b = wrap.current.getBoundingClientRect();
    setBox({ x: a.left - b.left, w: a.width });
  }, [current]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <Link to="/#top" className="nav__logo" aria-label="Bethany Finesse — home"><span className="nav__bf">BF</span><span className="nav__word">bethany finesse.</span></Link>

      <div className="nav__links" ref={wrap}>
        {NAV.map((n) => (
          <Link key={n.id} to={`/#${n.id}`} ref={(el: HTMLAnchorElement | null) => (links.current[n.id] = el)}
            className={`nav__link ${current === n.id ? "is-on" : ""}`} aria-current={current === n.id ? "true" : undefined}>
            {n.label}
          </Link>
        ))}
        <span className="nav__sel" style={box ? { transform: `translateX(${box.x - 8}px)`, width: box.w + 16, opacity: 1 } : { opacity: 0 }} aria-hidden>
          <i className="h tl" /><i className="h tr" /><i className="h bl" /><i className="h br" />
        </span>
      </div>

      <Link to="/#lets-talk" className={`btn btn--primary nav__cta ${current === "lets-talk" ? "is-on" : ""}`}>let's talk <span className="arr" aria-hidden>→</span></Link>

      <button className="nav__burger" aria-label={open ? "close menu" : "open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><em className="nav__menuword">[ menu ]</em>
      </button>
      <div className={`nav__sheet ${open ? "is-open" : ""}`} onClick={() => setOpen(false)}>
        {NAV.map((n, i) => (
          <Link key={n.id} to={`/#${n.id}`} style={{ transitionDelay: `${open ? 80 + i * 60 : 0}ms` }}>{n.label}</Link>
        ))}
        <Link to="/#lets-talk" className="btn btn--primary" style={{ transitionDelay: `${open ? 340 : 0}ms` }}>let's talk <span className="arr" aria-hidden>→</span></Link>
      </div>
    </header>
  );
}
