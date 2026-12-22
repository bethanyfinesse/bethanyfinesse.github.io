import { createContext, forwardRef, useContext, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from "react";

/** Tiny client-side router: no extra dependency, works with the deploy rewrites. */
const RouteCtx = createContext<{ path: string; go: (to: string) => void }>({ path: "/", go: () => {} });

function scrollToHash(hash: string) {
  if (!hash) { window.scrollTo({ top: 0 }); return; }
  const id = hash === "#designs" || hash === "#projects" ? "work" : hash.slice(1);
  requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
}

export function Router({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    // a refresh always starts at the top (the cover); a shared link like /#lets-talk still jumps to its section
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const nav = performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type === "reload") {
      if (window.location.hash) history.replaceState(null, "", window.location.pathname);
      window.scrollTo({ top: 0 });
    } else if (window.location.hash) setTimeout(() => scrollToHash(window.location.hash), 300);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const go = (to: string) => {
    const url = new URL(to, window.location.origin);
    const samePage = url.pathname === window.location.pathname;
    window.history.pushState({}, "", url.pathname + url.hash);
    if (!samePage) { setPath(url.pathname); window.scrollTo({ top: 0 }); setTimeout(() => url.hash && scrollToHash(url.hash), 350); }
    else scrollToHash(url.hash);
  };
  return <RouteCtx.Provider value={{ path, go }}>{children}</RouteCtx.Provider>;
}

export const useRoute = () => useContext(RouteCtx);

/** Internal link: "/work/cafe-luna", "/#about". External links open normally. */
export const Link = forwardRef<HTMLAnchorElement, { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>>(function Link({ to, onClick, ...rest }, ref) {
  const { go } = useRoute();
  const external = /^(https?:|mailto:|tel:)/.test(to) || to.endsWith(".pdf");
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (external || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    go(to.startsWith("#") ? "/" + to : to);
  };
  return <a ref={ref} href={to} onClick={handle} {...(external && !to.startsWith("mailto") && !to.endsWith(".pdf") ? { target: "_blank", rel: "noreferrer" } : {})} {...rest} />;
});
