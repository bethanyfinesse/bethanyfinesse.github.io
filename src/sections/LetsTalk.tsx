import { useEffect, useState, type FormEvent } from "react";
import { CONTACT } from "../content";
import "./approvedEditorial.css";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * The form works out of the box on Netlify (Netlify Forms, see index.html).
 * Elsewhere, set VITE_FORM_ENDPOINT (Formspree / Web3Forms URL) in a .env file.
 */
async function submit(data: FormData) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
  if (endpoint) {
    const r = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (!r.ok) throw new Error("send failed");
    return;
  }
  if (import.meta.env.DEV) { await new Promise((r) => setTimeout(r, 700)); return; } // pretend locally
  const body = new URLSearchParams();
  data.forEach((v, k) => body.append(k, String(v)));
  const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
  if (!r.ok) throw new Error("send failed");
}

export function LetsTalk() {
  const [status, setStatus] = useState<Status>("idle");
  const [topic, setTopic] = useState("");

  useEffect(() => {
    const pick = () => { const t = sessionStorage.getItem("topic"); if (t) { setTopic(t); sessionStorage.removeItem("topic"); } };
    pick(); addEventListener("hashchange", pick); addEventListener("popstate", pick);
    const id = setInterval(pick, 600);
    return () => { removeEventListener("hashchange", pick); removeEventListener("popstate", pick); clearInterval(id); };
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try { await submit(new FormData(form)); setStatus("sent"); form.reset(); setTopic(""); }
    catch { setStatus("error"); }
  }

  return (
    <section id="lets-talk" className="approved-contact" aria-labelledby="contact-title">
      <div className="approved-contact__art" aria-hidden="true"><img src="/images/portfolio-ink/5c4588d6c5c4e5f7a9be.webp" alt="" /></div>
      <div className="approved-contact__body">
        <h2 id="contact-title">let's <strong>talk.</strong></h2>
        <p className="approved-contact__intro">A redesign, a project, or just hi.</p>
        <form className="approved-contact__form" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit}>
          <h3>Leave a <strong>message.</strong></h3>
          <input type="hidden" name="form-name" value="contact" />
          <p hidden><label>skip this <input name="bot-field" /></label></p>
          {topic && (
            <p className="approved-contact__topic">about: <span className="chip chip--pink">{topic}</span>
              <button type="button" className="link" onClick={() => setTopic("")}>change</button></p>
          )}
          <input type="hidden" name="topic" value={topic} />
          <div className="approved-contact__fields">
            <div className="approved-contact__email">
              <label htmlFor="email">your email</label>
              <input id="email" name="email" type="email" required className="approved-contact__field" autoComplete="email" />
            </div>
            <div className="approved-contact__message">
              <label htmlFor="message">message</label>
              <textarea id="message" name="message" required rows={3} className="approved-contact__field"
                placeholder={topic ? `tell me about ${topic}…` : "a redesign, a request, or just hi…"} />
            </div>
            <button className="approved-contact__send" disabled={status === "sending"}>{status === "sending" ? "sending…" : "Send message"}</button>
          </div>
          <p className={`approved-contact__status approved-contact__status--${status}`} role="status">
            {status === "sent" ? "✓ sent — i'll get back to you soon!"
              : status === "error" ? `that didn't send — email me at ${CONTACT.email} instead.`
              : `i'll reply within ${CONTACT.replyTime} — you'll see a ✓ once it sends.`}
          </p>
        </form>
        <p className="approved-contact__links">
          <a className="link" href={`mailto:${CONTACT.email}`}>{CONTACT.email} <span className="arr" aria-hidden>↗</span></a>
          <a className="link" href={CONTACT.linkedin} target="_blank" rel="noreferrer">linkedin <span className="arr" aria-hidden>↗</span></a>
          <a className="link" href={CONTACT.instagram} target="_blank" rel="noreferrer">instagram <span className="arr" aria-hidden>↗</span></a>
          <a className="link" href={CONTACT.resume} download>résumé.pdf <span className="arr" aria-hidden>↓</span></a>
        </p>
      </div>
    </section>
  );
}
