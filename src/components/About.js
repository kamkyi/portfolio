import { ABOUT, PROFILE } from "../portfolioData";
import { asset } from "../lib/env";
import { Reveal, SectionHeader, WindowFrame } from "./primitives";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeader
          id="about-title"
          index="01"
          label="About"
          title="Twelve years of connecting systems that were not built to talk to each other."
        />

        <div className="about-grid">
          <Reveal className="about-copy">
            {ABOUT.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal as="aside" className="about-aside" aria-label="Profile summary">
            <WindowFrame title="profile.card" meta="ID" className="id-card">
              <div className="id-top">
                <div className="id-photo">
                  <img
                    src={asset("profile-560.jpg")}
                    alt={`Portrait of ${PROFILE.name}`}
                    width="280"
                    height="280"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <p className="id-name">{PROFILE.name}</p>
                  <p className="id-role">{PROFILE.title}</p>
                </div>
              </div>
              <dl className="id-facts">
                {ABOUT.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </WindowFrame>
          </Reveal>
        </div>

        <Reveal as="ol" className="principles" aria-label="Engineering principles">
          {ABOUT.principles.map((principle, index) => (
            <li key={principle.key} className="principle">
              <span className="principle-num">{String(index + 1).padStart(2, "0")}</span>
              <h3>{principle.title}</h3>
              <p>{principle.copy}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
