import { EXPERTISE } from "../portfolioData";
import { Reveal, SectionHeader } from "./primitives";

export default function Expertise() {
  return (
    <section id="expertise" className="section section-alt" aria-labelledby="expertise-title">
      <div className="shell">
        <SectionHeader
          id="expertise-title"
          index="04"
          label="Expertise"
          title="Technical spec sheet."
          intro="Tools and practices I have used in production work. No ratings, no percentages: the experience section above shows where each one was used."
        />

        <Reveal className="spec">
          {EXPERTISE.map((group) => (
            <section key={group.code} className="spec-block" aria-labelledby={`spec-${group.code}`}>
              <header className="spec-head">
                <span className="spec-code">{group.code}</span>
                <i className={`bi ${group.icon}`} aria-hidden="true"></i>
              </header>
              <h3 id={`spec-${group.code}`}>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
