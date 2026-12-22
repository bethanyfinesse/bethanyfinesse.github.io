import { useEffect } from "react";
import { PHONE } from "../phone";

/**
 * Homepage motion. Everything plays once as it scrolls into view ([data-rd] → .rd-in).
 * Loops (cover float, star drift, phone sway) pause when off screen, when "pause motion" is pressed,
 * and never run for visitors who ask their device to reduce motion.
 */
export function Motion() {
  useEffect(() => {
    const html = document.documentElement;
    const page = document.querySelector<HTMLElement>(".rd-home");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!page || reduce.matches || typeof IntersectionObserver === "undefined") return;
    // phones get the light version: content is simply there (no reveals, loops or scroll-linked motion),
    // because those cost a lot of processing on a phone. A few one-time touches live in mobile.css.
    if (PHONE) { html.classList.add("rd-lite"); return () => html.classList.remove("rd-lite"); }
    html.classList.add("rd-motion");

    const arrive = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("rd-in"); arrive.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    // the sign-off sits at the very end of the page, inside that bottom margin on phones, so it gets its own trigger
    const end = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("rd-in"); end.unobserve(e.target); }
    }), { threshold: 0 });
    page.querySelectorAll("[data-rd]").forEach((n) => (n.matches('[data-rd="wm"]') ? end : arrive).observe(n));

    const watch = (sel: string, cls: string, onWhenVisible: boolean) => {
      const el = page.querySelector(sel); if (!el) return null;
      const io = new IntersectionObserver(([e]) => page.classList.toggle(cls, onWhenVisible ? e.isIntersecting : !e.isIntersecting));
      io.observe(el); return io;
    };
    const cover = watch(".landing--cover", "rd-cover-off", false);
    const talk = watch(".rd-talk", "rd-talk-on", true);

    // scroll-linked motion: the cover words part as you leave, devices drift at different speeds,
    // and the AiMEND laptop opens up as you scroll toward it (same idea as the AiMEND cover)
    let raf = 0;
    const lap = page.querySelector<HTMLElement>(".rd-lap--work");
    const cov = page.querySelector<HTMLElement>(".landing--cover");
    const rows = Array.from(page.querySelectorAll<HTMLElement>(".rd-row"));
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (lap) { const r = lap.getBoundingClientRect(); lap.style.setProperty("--s", String(0.86 + 0.14 * clamp((innerHeight - r.top) / (innerHeight * 0.8)))); }
        if (cov) cov.style.setProperty("--cp", String(clamp(scrollY / (innerHeight * 0.9))));
        rows.forEach((row) => {
          const r = row.getBoundingClientRect();
          if (r.bottom < -200 || r.top > innerHeight + 200) return;
          const d = r.top + r.height / 2 - innerHeight / 2;
          row.style.setProperty("--py", `${(d * -0.07).toFixed(1)}px`);
        });
      });
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();

    // About: the device tilts toward your cursor (desktop only)
    const stage = page.querySelector<HTMLElement>(".an-stage");
    const fine = matchMedia("(pointer: fine)").matches;
    const tilt = (e: MouseEvent) => {
      const art = stage?.querySelector<HTMLElement>(".an-art"); if (!art) return;
      const r = art.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      art.style.setProperty("--tx", `${(x * 10).toFixed(2)}deg`); art.style.setProperty("--ty", `${(y * -8).toFixed(2)}deg`);
    };
    const untilt = () => { const art = stage?.querySelector<HTMLElement>(".an-art"); art?.style.setProperty("--tx", "0deg"); art?.style.setProperty("--ty", "0deg"); };
    if (stage && fine) { stage.addEventListener("mousemove", tilt); stage.addEventListener("mouseleave", untilt); }

    return () => {
      arrive.disconnect(); end.disconnect(); cover?.disconnect(); talk?.disconnect();
      removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf);
      stage?.removeEventListener("mousemove", tilt); stage?.removeEventListener("mouseleave", untilt);
      html.classList.remove("rd-motion", "rd-still");
    };
  }, []);
  return null;
}
