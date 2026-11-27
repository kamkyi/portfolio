import { useEffect, useMemo, useRef } from "react";
import { PROFILE } from "../portfolioData";
import { formatDate, formatRelative } from "../lib/env";
import { useGitHubData } from "../lib/useGitHubData";
import { ExternalLink, Reveal, SectionHeader, WindowFrame } from "./primitives";

const SOURCE_LABELS = {
  live: { text: "Live", icon: "bi-broadcast" },
  cached: { text: "Cached", icon: "bi-clock-history" },
  snapshot: { text: "Snapshot", icon: "bi-archive" },
  unavailable: { text: "Offline", icon: "bi-wifi-off" },
};

function SourceBadge({ state }) {
  const info = SOURCE_LABELS[state.source] || { text: "Loading", icon: "bi-hourglass-split" };
  let detail = "";
  if (state.source === "live") {
    detail = `fetched ${formatRelative(state.fetchedAt)}`;
  } else if (state.source === "cached") {
    detail = `fetched ${formatRelative(state.fetchedAt)}, cached for 30 min`;
  } else if (state.source === "snapshot") {
    detail = `built ${formatDate(state.snapshotAt)}`;
  }

  return (
    <span className={`source-badge is-${state.source || "loading"}`}>
      <i className={`bi ${info.icon}`} aria-hidden="true"></i>
      <span>
        {info.text}
        {detail ? <span className="source-detail"> · {detail}</span> : null}
      </span>
    </span>
  );
}

function Stat({ label, value, hint }) {
  return (
    <div className="gh-stat">
      <dt>{label}</dt>
      <dd>
        {value === null || value === undefined ? <span className="gh-na">n/a</span> : value.toLocaleString("en-US")}
        {hint ? <span className="gh-stat-hint">{hint}</span> : null}
      </dd>
    </div>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function ContributionCalendar({ contributions }) {
  const scroller = useRef(null);

  const model = useMemo(() => {
    const days = contributions.days;
    const firstWeekday = new Date(`${days[0].d}T00:00:00Z`).getUTCDay();
    const weeks = Math.ceil((days.length + firstWeekday) / 7);
    const months = [];
    let lastMonth = -1;
    days.forEach((day, index) => {
      const week = Math.floor((index + firstWeekday) / 7);
      const month = Number(day.d.slice(5, 7)) - 1;
      if (month !== lastMonth && Number(day.d.slice(8, 10)) <= 7) {
        months.push({ week, label: MONTHS[month] });
        lastMonth = month;
      }
    });
    const busiest = days.reduce((best, day) => ((day.c || 0) > (best?.c || 0) ? day : best), null);
    const activeDays = days.filter((day) => day.l > 0).length;
    return { days, firstWeekday, weeks, months, busiest, activeDays };
  }, [contributions]);

  useEffect(() => {
    if (scroller.current) {
      scroller.current.scrollLeft = scroller.current.scrollWidth;
    }
  }, [model]);

  const summary =
    `${contributions.total !== null ? contributions.total.toLocaleString("en-US") : "Unknown number of"} ` +
    `contributions between ${formatDate(contributions.from)} and ${formatDate(contributions.to)}, ` +
    `active on ${model.activeDays} days` +
    (model.busiest?.c ? `; busiest day ${formatDate(model.busiest.d)} with ${model.busiest.c}.` : ".");

  return (
    <figure className="gh-calendar">
      <figcaption className="gh-panel-title">
        <span>Contributions · last 12 months</span>
        <span className="gh-panel-meta">
          {contributions.total !== null ? `${contributions.total.toLocaleString("en-US")} total` : ""}
        </span>
      </figcaption>
      <div className="cal-scroll" ref={scroller} tabIndex={0} role="region" aria-label="Contribution calendar, scrollable">
        <div className="cal" style={{ "--weeks": model.weeks }} role="img" aria-label={summary}>
          <div className="cal-months" aria-hidden="true">
            {model.months.map((month) => (
              <span key={`${month.label}-${month.week}`} style={{ gridColumnStart: month.week + 1 }}>
                {month.label}
              </span>
            ))}
          </div>
          <div className="cal-days" aria-hidden="true">
            {model.days.map((day, index) => (
              <span
                key={day.d}
                className={`cal-cell l${day.l}`}
                style={index === 0 ? { gridRowStart: model.firstWeekday + 1 } : undefined}
                title={`${day.c === null ? "Activity" : `${day.c} contribution${day.c === 1 ? "" : "s"}`} on ${formatDate(day.d)}`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="cal-legend" aria-hidden="true">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <span key={level} className={`cal-cell l${level}`} />
        ))}
        <span>More</span>
      </div>
    </figure>
  );
}

function RepoList({ title, repos, emptyText }) {
  return (
    <section className="gh-panel" aria-label={title}>
      <h3 className="gh-panel-title">
        <span>{title}</span>
        <span className="gh-panel-meta">{repos.length}</span>
      </h3>
      {repos.length === 0 ? (
        <p className="gh-empty">{emptyText}</p>
      ) : (
        <ul className="repo-list">
          {repos.map((repo) => (
            <li key={repo.name} className="repo">
              <ExternalLink href={repo.url} className="repo-name">
                {repo.name}
              </ExternalLink>
              {repo.description ? <p className="repo-desc">{repo.description}</p> : null}
              <p className="repo-meta">
                {repo.language ? (
                  <span>
                    <i className="bi bi-code" aria-hidden="true"></i> {repo.language}
                  </span>
                ) : null}
                <span>
                  <i className="bi bi-star" aria-hidden="true"></i> {repo.stars}
                  <span className="sr-only"> stars</span>
                </span>
                {repo.pushedAt ? <span>updated {formatRelative(repo.pushedAt)}</span> : null}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Languages({ languages, ownedCount }) {
  const top = languages.slice(0, 7);
  const max = top[0]?.count || 1;
  return (
    <section className="gh-panel" aria-label="Repository languages">
      <h3 className="gh-panel-title">
        <span>Primary languages</span>
        <span className="gh-panel-meta">{ownedCount} own repos</span>
      </h3>
      {top.length === 0 ? (
        <p className="gh-empty">No language data.</p>
      ) : (
        <ul className="lang-list">
          {top.map((language, index) => (
            <li key={language.name} className={index === 0 ? "is-top" : undefined}>
              <span className="lang-name">{language.name}</span>
              <span className="lang-bar" aria-hidden="true">
                <span style={{ width: `${(language.count / max) * 100}%` }} />
              </span>
              <span className="lang-count">
                {language.count}
                <span className="sr-only"> repositories</span>
              </span>
            </li>
          ))}
        </ul>
      )}
      <p className="gh-footnote">Counted by each repository's primary language, excluding forks.</p>
    </section>
  );
}

function Activity({ events }) {
  return (
    <section className="gh-panel" aria-label="Recent public activity">
      <h3 className="gh-panel-title">
        <span>Recent public activity</span>
        <span className="gh-panel-meta">90-day window</span>
      </h3>
      {events.length === 0 ? (
        <p className="gh-empty">No public events in GitHub's 90-day activity window.</p>
      ) : (
        <ol className="activity">
          {events.map((event) => (
            <li key={event.id}>
              <time dateTime={event.createdAt}>{formatDate(event.createdAt)}</time>
              <span className="activity-text">
                {event.summary} in{" "}
                <ExternalLink href={event.repoUrl}>{event.repo.split("/")[1] || event.repo}</ExternalLink>
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function Skeleton() {
  return (
    <div className="gh-skeleton" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

export default function GitHubDashboard() {
  const state = useGitHubData();
  const { data } = state;
  const profile = data?.profile;
  const repos = data?.repos;
  const contributions = data?.contributions;

  return (
    <section id="github" className="section" aria-labelledby="github-title">
      <div className="shell">
        <SectionHeader
          id="github-title"
          index="05"
          label="GitHub"
          title="Public engineering activity."
          intro="Read directly from GitHub's public API, with a build-time snapshot as a fallback. Employer work lives in private repositories and does not appear here."
        />

        <Reveal>
          <WindowFrame
            className="gh"
            title={`github.com/${PROFILE.githubLabel.split("/")[1]}`}
            meta={<SourceBadge state={state} />}
            aria-busy={state.status === "loading"}
          >
            <p className="sr-only" role="status" aria-live="polite">
              {state.status === "loading"
                ? "Loading GitHub data"
                : state.status === "ready"
                  ? `GitHub data loaded from ${state.source === "snapshot" ? "the build snapshot" : `the ${state.source} API`}`
                  : ""}
            </p>

            {state.status === "loading" ? <Skeleton /> : null}

            {state.status === "error" ? (
              <div className="gh-error">
                <i className="bi bi-exclamation-triangle" aria-hidden="true"></i>
                <div>
                  <p>{state.notice}</p>
                  <ExternalLink className="btn btn-secondary btn-sm" href={PROFILE.github}>
                    <i className="bi bi-github" aria-hidden="true"></i>
                    <span>View profile on GitHub</span>
                  </ExternalLink>
                </div>
              </div>
            ) : null}

            {state.status === "ready" ? (
              <>
                {state.notice ? (
                  <p className="gh-notice">
                    <i className="bi bi-info-circle" aria-hidden="true"></i> {state.notice}
                  </p>
                ) : null}

                <div className="gh-top">
                  {profile ? (
                    <div className="gh-profile">
                      {profile.avatarUrl ? (
                        <img
                          src={`${profile.avatarUrl}${profile.avatarUrl.includes("?") ? "&" : "?"}s=160`}
                          alt=""
                          width="80"
                          height="80"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : null}
                      <div>
                        <p className="gh-name">{profile.name}</p>
                        <p className="gh-login">@{profile.login}</p>
                        {profile.bio ? <p className="gh-bio">{profile.bio}</p> : null}
                        <p className="gh-since">
                          {profile.location ? `${profile.location} · ` : ""}on GitHub since{" "}
                          {formatDate(profile.createdAt, { year: "numeric", month: "short" })}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  <dl className="gh-stats">
                    <Stat label="Public repos" value={profile?.publicRepos} />
                    <Stat label="Followers" value={profile?.followers} />
                    <Stat label="Stars earned" value={repos?.totalStars} />
                    <Stat label="Contributions" value={contributions?.total ?? null} />
                  </dl>
                </div>

                {contributions?.days?.length ? (
                  <ContributionCalendar contributions={contributions} />
                ) : (
                  <p className="gh-empty">The contribution calendar is not available right now.</p>
                )}

                <div className="gh-grid">
                  <div className="gh-col">
                    {repos ? <RepoList title="Pinned" repos={repos.pinned} emptyText="No pinned repositories." /> : null}
                    {repos ? <Languages languages={repos.languages} ownedCount={repos.ownedCount} /> : null}
                    {data.activity ? <Activity events={data.activity} /> : null}
                  </div>
                  <div className="gh-col">
                    {repos ? (
                      <RepoList title="Recently updated" repos={repos.recent} emptyText="No public repositories." />
                    ) : null}
                  </div>
                </div>

                <p className="gh-cta">
                  <ExternalLink className="btn btn-secondary" href={profile?.htmlUrl || PROFILE.github}>
                    <i className="bi bi-github" aria-hidden="true"></i>
                    <span>Open full GitHub profile</span>
                  </ExternalLink>
                </p>
              </>
            ) : null}
          </WindowFrame>
        </Reveal>
      </div>
    </section>
  );
}
