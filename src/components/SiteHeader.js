import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS, PROFILE, RESUME } from "../portfolioData";
import { applyTheme, asset, readTheme } from "../lib/env";
import { PixelMark } from "./primitives";

function useActiveSection(ids) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.3;
      let current = "";
      ids.forEach((id) => {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= marker) {
          current = id;
        }
      });
      setActive(current);
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [ids]);

  return { active, scrolled };
}

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function SiteHeader() {
  const { active, scrolled } = useActiveSection(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(readTheme);
  const menuButton = useRef(null);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    setTheme(next);
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-open" : ""}`}>
      <div className="shell header-inner">
        <a className="brand" href="#top" aria-label={`${PROFILE.name}, back to top`}>
          <PixelMark />
          <span className="brand-name">{PROFILE.name}</span>
        </a>

        <nav id="primary-nav" className="primary-nav" aria-label="Primary">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={active === item.id ? "is-active" : undefined}
                  aria-current={active === item.id ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            <i className={`bi ${theme === "dark" ? "bi-sun" : "bi-moon-stars"}`} aria-hidden="true"></i>
          </button>
          <a
            className="btn btn-primary btn-sm header-cv"
            href={asset(RESUME.file)}
            download={RESUME.downloadName}
            aria-label={`${RESUME.label} (${RESUME.format})`}
          >
            <i className="bi bi-download" aria-hidden="true"></i>
            <span>CV</span>
          </a>
          <button
            ref={menuButton}
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`} aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </header>
  );
}
