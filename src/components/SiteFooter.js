import { PROFILE, SOCIAL_LINKS } from "../portfolioData";
import { PixelMark } from "./primitives";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p className="footer-id">
          <PixelMark />
          <span>
            © {year} {PROFILE.name} · {PROFILE.location}
          </span>
        </p>
        <ul className="footer-links" aria-label="Social profiles">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.internal ? undefined : "_blank"}
                rel={link.internal ? undefined : "noopener noreferrer"}
                aria-label={`${link.label}${link.internal ? "" : " (opens in a new tab)"}`}
              >
                <i className={`bi ${link.icon}`} aria-hidden="true"></i>
              </a>
            </li>
          ))}
        </ul>
        <p className="footer-build">
          <span aria-hidden="true">EOF · </span>Built with React, deployed on GitHub Pages ·{" "}
          <a href="#top">Back to top ↑</a>
        </p>
      </div>
    </footer>
  );
}
