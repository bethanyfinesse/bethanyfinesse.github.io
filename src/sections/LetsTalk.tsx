import { useEffect, useRef, useState } from "react";
import { ph } from "../phone";
import { CONTACT } from "../content";
import { Link } from "../router";
import { Rise } from "../redesign/Rise";

const R = "/images/redesign";

/** Opens a Gmail draft addressed to Bethany (subject filled in when a topic was picked). */
export const gmail = (topic: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT.email)}` +
  (topic ? `&su=${encodeURIComponent(`About ${topic}`)}` : "");

/** Let's talk — one big "email me" link that opens a Gmail draft (wine theme). */
export function LetsTalk() {
  const [topic, setTopic] = useState("");
  const phone = useRef<HTMLButtonElement>(null);
  const [still, setStill] = useState(false);
  const ringAt = useRef(0);
  // a little "ring" from the phone when someone reaches for the email link (at most every 4s)
  const ring = () => {
    const el = phone.current, now = Date.now();
    if (!el || now - ringAt.current < 700) return;
    ringAt.current = now; el.classList.remove("rd-ring"); void el.offsetWidth; el.classList.add("rd-ring");
  };
  useEffect(() => { document.documentElement.classList.toggle("rd-still", still); }, [still]);

  useEffect(() => {
    const pick = () => { const t = sessionStorage.getItem("topic"); if (t) { setTopic(t); sessionStorage.removeItem("topic"); } };
    pick(); addEventListener("hashchange", pick); addEventListener("popstate", pick);
    const id = setInterval(pick, 600);
    return () => { removeEventListener("hashchange", pick); removeEventListener("popstate", pick); clearInterval(id); };
  }, []);

  return (
    <section id="lets-talk" className="rd-talk" aria-labelledby="contact-title">
      <button ref={phone} type="button" className="rd-tphone" data-rd="phone" tabIndex={-1} aria-hidden="true" onClick={() => { ringAt.current = 0; ring(); }}>
        <span className="rd-tphone__in">
          <img className="rd-tphone__ph" loading="lazy" src="/about-art/talk-photo-v.webp" alt="" />
          <span className="rd-tphone__fl" />
          <img className="rd-tphone__fr" loading="lazy" src="/about-art/talk-phone-v.webp" alt="" />
        </span>
      </button>
      <div className="rd-wrap">
        <div className="rd-lockup" data-rd>
          <p className="rd-paren">( Say hi )</p>
          <h2 id="contact-title" className="rd-hd"><Rise text="Let's" /> <b><Rise text="talk." start={1} /></b></h2>
        </div>

        <div data-rd="up" className="rd-form">
          <a className="rd-send rd-send--mail" href={gmail(topic)} target="_blank" rel="noreferrer" onMouseEnter={ring} onFocus={ring}>
            <span className="rd-k" aria-hidden="true">[</span>
            <span className="rd-send__t">Email me →</span>
            <span className="rd-k" aria-hidden="true">]</span>
          </a>
          {topic && <p className="rd-mono rd-topic">( About: {topic} · <button type="button" onClick={() => setTopic("")}>Change</button> )</p>}
          <p className="rd-mono rd-note">( Opens Gmail with my email filled in. I reply within {CONTACT.replyTime}. )</p>
        </div>

        <div className="rd-alt" data-rd="up">
          <p className="rd-kick">Or find me</p>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email} ↗︎</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">[ LinkedIn ↗︎ ]</a>
          <a href={CONTACT.resume} download="Bethany_Finesse_Resume.pdf">[ Résumé.pdf ↓ ]</a>
        </div>
      </div>

      <div className="rd-signoff">
        <div className="rd-wrap rd-corner"><span>© {new Date().getFullYear()}</span><Link to="/#top">[ Back to top ↑ ]</Link><button type="button" className="rd-pause" aria-pressed={still} onClick={() => setStill((v) => !v)}>[ {still ? "Play motion" : "Pause motion"} ]</button></div>
        <div className="rd-wm" data-rd="wm" role="img" aria-label="bethany finesse.">
          <img className="rd-wm__b" loading="lazy" src={ph(`${R}/sign-bethany-v9.webp`)} alt="" />
          <img className="rd-wm__f" loading="lazy" src={ph(`${R}/sign-finesse-v9.webp`)} alt="" />
        </div>
      </div>
    </section>
  );
}
