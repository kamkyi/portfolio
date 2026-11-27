import { CASE_STUDIES, OPEN_SOURCE } from "../portfolioData";
import { ChipList, ExternalLink, Reveal, SectionHeader } from "./primitives";

function ReadoutValue({ readout }) {
  if (readout.before) {
    return (
      <dd className="cs-readout-value">
        <span className="cs-before">{readout.before}</span>
        <i className="bi bi-arrow-right" aria-hidden="true"></i>
        <span className="sr-only"> reduced to </span>
        <span className="cs-after">{readout.after}</span>
      </dd>
    );
  }
  return <dd className="cs-readout-value">{readout.value}</dd>;
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="shell">
        <SectionHeader
          id="projects-title"
          index="03"
          label="Projects"
          title="Selected engineering work."
          intro="Employer work is described at the level of the problem and approach only, with no proprietary code or internal details."
        />

        <div className="cases">
          {CASE_STUDIES.map((study, index) => (
            <Reveal as="article" key={study.id} className="case" aria-labelledby={`case-${study.id}`}>
              <p className="case-tag">
                <span>Case {String(index + 1).padStart(2, "0")}</span>
                <span>{study.org}</span>
              </p>
              <h3 id={`case-${study.id}`}>{study.title}</h3>

              <dl className="case-body">
                <div>
                  <dt>Problem</dt>
                  <dd>{study.problem}</dd>
                </div>
                <div>
                  <dt>Approach</dt>
                  <dd>{study.approach}</dd>
                </div>
              </dl>

              <dl className="cs-readouts">
                {study.readouts.map((readout) => (
                  <div key={readout.label} className="cs-readout">
                    <dt>{readout.label}</dt>
                    <ReadoutValue readout={readout} />
                  </div>
                ))}
              </dl>
              {study.note ? <p className="case-note">{study.note}</p> : null}

              <ChipList items={study.stack} label="Technologies" />
            </Reveal>
          ))}
        </div>

        <Reveal className="oss">
          <h3 className="oss-heading">
            <i className="bi bi-code-slash" aria-hidden="true"></i> Open source
          </h3>
          <div className="oss-grid">
            {OPEN_SOURCE.map((project) => (
              <article key={project.id} className="oss-card">
                <h4>{project.title}</h4>
                <p>{project.copy}</p>
                <ChipList items={project.stack} label="Technologies" />
                <p className="oss-links">
                  <ExternalLink className="text-link" href={project.repo}>
                    <i className="bi bi-github" aria-hidden="true"></i> Repository
                  </ExternalLink>
                  {project.related ? (
                    <ExternalLink className="text-link" href={project.related.url}>
                      <i className="bi bi-link-45deg" aria-hidden="true"></i> {project.related.label}
                    </ExternalLink>
                  ) : null}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
