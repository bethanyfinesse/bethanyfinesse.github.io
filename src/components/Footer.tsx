import { CONTACT } from "../content";
import { Link } from "../router";

export function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Bethany Finesse</span>
      <span className="footer__links">
        <a href={`mailto:${CONTACT.email}`}>Email</a>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={CONTACT.github} target="_blank" rel="noreferrer">GitHub</a>
        <Link to="/#top">Back to top ↑</Link>
      </span>
    </footer>
  );
}
