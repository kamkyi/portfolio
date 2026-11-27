/*
 * Pure helpers shared by the build-time snapshot script (Node) and the
 * browser. Keep this file dependency-free and free of relative imports so it
 * can be loaded as native ESM by Node and bundled by webpack.
 */

export const SCHEMA_VERSION = 1;

export function normalizeProfile(user) {
  if (!user || typeof user !== "object" || !user.login) {
    return null;
  }

  return {
    login: user.login,
    name: user.name || user.login,
    bio: user.bio || "",
    location: user.location || "",
    avatarUrl: user.avatar_url || "",
    htmlUrl: user.html_url || `https://github.com/${user.login}`,
    publicRepos: Number(user.public_repos) || 0,
    followers: Number(user.followers) || 0,
    following: Number(user.following) || 0,
    createdAt: user.created_at || null,
  };
}

function normalizeRepo(repo) {
  return {
    name: repo.name,
    description: repo.description || "",
    url: repo.html_url,
    homepage: repo.homepage || "",
    language: repo.language || "",
    stars: Number(repo.stargazers_count) || 0,
    forks: Number(repo.forks_count) || 0,
    fork: Boolean(repo.fork),
    archived: Boolean(repo.archived),
    pushedAt: repo.pushed_at || repo.updated_at || null,
  };
}

const byPushedDesc = (a, b) =>
  String(b.pushedAt || "").localeCompare(String(a.pushedAt || ""));

/*
 * Summarise a list of raw GitHub repositories.
 * `pinnedNames` comes from the build snapshot (pinned repos are not exposed by
 * the public REST API), so live data can still resolve pinned details.
 */
export function summarizeRepos(rawRepos, { pinnedNames = [], recentLimit = 6 } = {}) {
  const repos = Array.isArray(rawRepos) ? rawRepos.filter(Boolean).map(normalizeRepo) : [];
  const owned = repos.filter((repo) => !repo.fork);

  const languageCounts = owned.reduce((counts, repo) => {
    if (repo.language) {
      counts[repo.language] = (counts[repo.language] || 0) + 1;
    }
    return counts;
  }, {});

  const languages = Object.entries(languageCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const pinned = pinnedNames
    .map((name) => repos.find((repo) => repo.name.toLowerCase() === name.toLowerCase()))
    .filter(Boolean);

  const recent = owned
    .filter((repo) => !repo.archived)
    .sort(byPushedDesc)
    .slice(0, recentLimit);

  return {
    totalStars: repos.reduce((sum, repo) => sum + repo.stars, 0),
    ownedCount: owned.length,
    sampledCount: repos.length,
    languages,
    pinned,
    recent,
  };
}

function pluralize(count, word) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

function describeEvent(event) {
  const payload = event.payload || {};

  switch (event.type) {
    case "PushEvent": {
      const commits = Number(payload.size ?? payload.commits?.length ?? 0);
      const branch = String(payload.ref || "").replace("refs/heads/", "");
      if (commits > 0) {
        return `Pushed ${pluralize(commits, "commit")}${branch ? ` to ${branch}` : ""}`;
      }
      return `Pushed${branch ? ` to ${branch}` : ""}`;
    }
    case "CreateEvent":
      return payload.ref_type === "repository"
        ? "Created repository"
        : `Created ${payload.ref_type || "ref"}${payload.ref ? ` ${payload.ref}` : ""}`;
    case "DeleteEvent":
      return `Deleted ${payload.ref_type || "ref"}${payload.ref ? ` ${payload.ref}` : ""}`;
    case "PullRequestEvent":
      return `${capitalize(payload.action || "updated")} pull request${
        payload.number ? ` #${payload.number}` : ""
      }`;
    case "IssuesEvent":
      return `${capitalize(payload.action || "updated")} issue${
        payload.issue?.number ? ` #${payload.issue.number}` : ""
      }`;
    case "IssueCommentEvent":
      return "Commented on an issue";
    case "PullRequestReviewEvent":
      return "Reviewed a pull request";
    case "WatchEvent":
      return "Starred repository";
    case "ForkEvent":
      return "Forked repository";
    case "ReleaseEvent":
      return `Published release${payload.release?.tag_name ? ` ${payload.release.tag_name}` : ""}`;
    case "PublicEvent":
      return "Made repository public";
    default:
      return String(event.type || "Activity").replace(/Event$/, "");
  }
}

function capitalize(value) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
}

export function normalizeEvents(rawEvents, limit = 8) {
  if (!Array.isArray(rawEvents)) {
    return [];
  }

  return rawEvents
    .filter((event) => event && event.repo && event.repo.name)
    .slice(0, limit)
    .map((event) => ({
      id: String(event.id),
      type: event.type,
      summary: describeEvent(event),
      repo: event.repo.name,
      repoUrl: `https://github.com/${event.repo.name}`,
      createdAt: event.created_at || null,
    }));
}

/*
 * Parse GitHub's public contribution calendar fragment
 * (https://github.com/users/<login>/contributions). Returns null when the
 * markup cannot be understood, so callers never fabricate data.
 */
export function parseContributionsHtml(html) {
  if (typeof html !== "string" || !html.includes("data-date")) {
    return null;
  }

  const counts = {};
  const tooltipPattern = /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g;
  let match;
  while ((match = tooltipPattern.exec(html))) {
    const text = match[2].trim();
    const numeric = text.match(/^([\d,]+)\s+contribution/i);
    counts[match[1]] = numeric ? Number(numeric[1].replace(/,/g, "")) : 0;
  }

  const days = [];
  const cellPattern = /<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
  while ((match = cellPattern.exec(html))) {
    const tag = match[0];
    const level = Number((tag.match(/\bdata-level="(\d)"/) || [])[1] || 0);
    const id = (tag.match(/\bid="([^"]+)"/) || [])[1];
    days.push({ d: match[1], l: Math.max(0, Math.min(4, level)), c: id && id in counts ? counts[id] : null });
  }

  if (days.length === 0) {
    return null;
  }

  days.sort((a, b) => a.d.localeCompare(b.d));
  const hasCounts = days.some((day) => day.c !== null);

  return {
    total: hasCounts ? days.reduce((sum, day) => sum + (day.c || 0), 0) : null,
    from: days[0].d,
    to: days[days.length - 1].d,
    days,
  };
}

/* Extract pinned repository names owned by `login` from the public profile page. */
export function parsePinnedHtml(html, login) {
  if (typeof html !== "string") {
    return [];
  }

  const names = [];
  const blocks = html.split("pinned-item-list-item-content").slice(1);
  const ownerPattern = new RegExp(`href="/${login}/([A-Za-z0-9._-]+)"`, "i");

  blocks.forEach((block) => {
    const found = block.slice(0, 4000).match(ownerPattern);
    if (found && !names.includes(found[1])) {
      names.push(found[1]);
    }
  });

  return names;
}

/* Build the dashboard model from whichever pieces are available. */
export function buildDashboardModel({ profile, rawRepos, rawEvents, pinnedNames, contributions, recentLimit, activityLimit }) {
  const repoSummary = rawRepos ? summarizeRepos(rawRepos, { pinnedNames, recentLimit }) : null;

  return {
    profile: profile || null,
    repos: repoSummary,
    activity: rawEvents ? normalizeEvents(rawEvents, activityLimit) : null,
    pinnedNames: pinnedNames || [],
    contributions: contributions || null,
  };
}
