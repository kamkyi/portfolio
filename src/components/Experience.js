import { EXPERIENCES } from "../portfolioData";
import { ChipList, ExternalLink, Reveal, SectionHeader } from "./primitives";

export default function Experience() {
  return (
    <section id="experience" className="section section-alt" aria-labelledby="experience-title">
      <div className="shell">
        <SectionHeader
          id="experience-title"
          index="02"
          label="Experience"
          title="From client projects to shared platforms."
          intro="Four roles across Thailand and Burma, each with more integrations, more users with different rights, and more care needed in production."
        />

        <ol className="career">
          {EXPERIENCES.map((job) => (
            <Reveal as="li" key={job.id} className={`job${job.current ? " is-current" : ""}`}>
              <div className="job-meta">
                <p className="job-period">{job.period}</p>
                <p className="job-loc">{job.location}</p>
                {job.current ? <p className="job-badge">Current</p> : null}
              </div>

              <article className="job-body" aria-labelledby={`job-${job.id}`}>
                <header className="job-head">
                  <h3 id={`job-${job.id}`}>
                    {job.role}
                    <span className="job-at"> at </span>
                    {job.url ? (
                      <ExternalLink href={job.url} className="job-company">
                        {job.company}
                        <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                      </ExternalLink>
                    ) : (
                      <span className="job-company">{job.company}</span>
                    )}
                  </h3>
                  <p className="job-summary">{job.summary}</p>
                </header>

                <div className={`job-groups${job.groups.length === 1 ? " is-single" : ""}`}>
                  {job.groups.map((group) => (
                    <div key={group.label} className="job-group">
                      <h4>{group.label}</h4>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item.slice(0, 40)}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <ChipList items={job.stack} label={`Technologies used at ${job.company}`} />
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
