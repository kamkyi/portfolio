import { useMemo } from "react";
import { HERO, PROFILE, READOUTS, RESUME, TERMINAL_SCRIPT } from "../portfolioData";
import { asset } from "../lib/env";
import { ChipList, ExternalLink, WindowFrame } from "./primitives";

const TYPE_MS = 32;
const PAUSE_MS = 220;

/* Pre-compute animation delays so the whole sequence is CSS-driven: no timers,
   no re-renders, and reduced-motion users get the final state immediately. */
function useTimeline(lines) {
  return useMemo(() => {
    let clock = 400;
    return lines.map((line) => {
      const delay = clock;
      if (line.type === "cmd") {
        clock += line.text.length * TYPE_MS + PAUSE_MS;
      } else {
        clock += 90;
      }
      return { ...line, delay, chars: line.text ? line.text.length : 0 };
    });
  }, [lines]);
}

function Terminal() {
  const lines = useTimeline(TERMINAL_SCRIPT);
  const endDelay = lines.length ? lines[lines.length - 1].delay + 200 : 0;

  return (
    <WindowFrame
      as="figure"
      className="terminal"
      title="~/wai — zsh"
      meta="80×24"
      aria-label="Terminal summary of career history and a performance benchmark"
    >
      <div className="term-screen">
        {lines.map((line, index) => {
          const style = { "--delay": `${line.delay}ms`, "--chars": line.chars };
          if (line.type === "cmd") {
            return (
              <p key={index} className="term-line term-cmd" style={style}>
                <span className="term-prompt" aria-hidden="true">
                  ${" "}
                </span>
                <span className="term-typed">{line.text}</span>
              </p>
            );
          }
          if (line.type === "log") {
            return (
              <p key={index} className="term-line term-out" style={style}>
                <span className="term-hash">{line.hash}</span> {line.text}
              </p>
            );
          }
          if (line.type === "metric") {
            return (
              <p key={index} className="term-line term-out term-metric" style={style}>
                <span className="term-dim">{line.label.padEnd(16, " ")}</span>
                <span className="term-before">{line.before}</span>
                <span className="term-arrow" aria-hidden="true">
                  {" → "}
                </span>
                <span className="sr-only"> reduced to </span>
                <span className="term-after">{line.after}</span>
              </p>
            );
          }
          return (
            <p key={index} className="term-line term-out" style={style}>
              {line.text}
            </p>
          );
        })}
        <p className="term-line term-cmd term-idle" style={{ "--delay": `${endDelay}ms`, "--chars": 0 }} aria-hidden="true">
          <span className="term-prompt">$ </span>
          <span className="term-cursor" />
        </p>
      </div>
    </WindowFrame>
  );
}

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="status-line">
            <span className="status-dot" aria-hidden="true" />
            {PROFILE.availability}
          </p>

          <h1 id="hero-title" className="hero-name">
            {PROFILE.name}
          </h1>
          <p className="hero-title">
            {PROFILE.title}
            <span className="hero-title-sep" aria-hidden="true">
              {" / "}
            </span>
            <span className="hero-title-loc">{PROFILE.location}</span>
          </p>

          <p className="hero-intro">{HERO.intro}</p>

          <ChipList items={HERO.specializations} label="Core specializations" className="hero-chips" />

          <div className="hero-actions">
            <a className="btn btn-primary" href={asset(RESUME.file)} download={RESUME.downloadName}>
              <i className="bi bi-download" aria-hidden="true"></i>
              <span>
                {RESUME.label} <small>({RESUME.format})</small>
              </span>
            </a>
            <a className="btn btn-secondary" href="#contact">
              <i className="bi bi-envelope" aria-hidden="true"></i>
              <span>Get in touch</span>
            </a>
            <span className="hero-social">
              <ExternalLink className="btn btn-ghost" href={PROFILE.github}>
                <i className="bi bi-github" aria-hidden="true"></i>
                <span>GitHub</span>
              </ExternalLink>
              <ExternalLink className="btn btn-ghost" href={PROFILE.linkedin}>
                <i className="bi bi-linkedin" aria-hidden="true"></i>
                <span>LinkedIn</span>
              </ExternalLink>
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <Terminal />
        </div>
      </div>

      <div className="shell">
        <dl className="readouts">
          {READOUTS.map((item) => (
            <div key={item.label} className="readout">
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
