import { CONTACT } from "../content";
import { Link } from "../router";

export function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} bethany finesse</span>
      <span className="footer__links">
        <a href={`mailto:${CONTACT.email}`}>email</a>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">linkedin</a>
        <a href={CONTACT.github} target="_blank" rel="noreferrer">github</a>
        <Link to="/#top">back to top ↑</Link>
      </span>
    </footer>
  );
}
