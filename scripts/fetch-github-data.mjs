#!/usr/bin/env node
/*
 * Build-time GitHub snapshot for the portfolio dashboard.
 *
 * Runs automatically before `npm run build` (npm "prebuild" hook), so the
 * existing GitHub Pages workflow picks it up with no workflow changes.
 *
 * Guarantees:
 *  - Only public, unauthenticated-equivalent data is written.
 *  - A token (GITHUB_TOKEN, optional) is used only for request headers and is
 *    never written to disk.
 *  - It never fails the build. Any section that cannot be fetched falls back
 *    to the previous snapshot and is listed in `stale`.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  SCHEMA_VERSION,
  buildDashboardModel,
  normalizeProfile,
  parseContributionsHtml,
  parsePinnedHtml,
} from "../src/lib/github-normalize.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(join(root, "src/site.config.json"), "utf8")).github;
const outFile = join(root, "public", config.snapshotPath);
const login = config.username;
const TIMEOUT_MS = 10000;

if (process.env.SKIP_GITHUB_SNAPSHOT === "1") {
  console.log("[github-snapshot] SKIP_GITHUB_SNAPSHOT=1, keeping existing snapshot.");
  process.exit(0);
}

async function request(url, { json = true } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const headers = {
    "User-Agent": "portfolio-snapshot",
    Accept: json ? "application/vnd.github+json" : "text/html",
  };

  if (json && process.env.GITHUB_TOKEN && url.startsWith("https://api.github.com/")) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(url, { headers, signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} for ${url}`);
    }
    return json ? await response.json() : await response.text();
  } finally {
    clearTimeout(timer);
  }
}

async function attempt(label, task) {
  try {
    return { ok: true, value: await task() };
  } catch (error) {
    console.warn(`[github-snapshot] ${label} unavailable: ${error.message}`);
    return { ok: false, value: null };
  }
}

function readPrevious() {
  if (!existsSync(outFile)) {
    return null;
  }
  try {
    const parsed = JSON.parse(readFileSync(outFile, "utf8"));
    return parsed && parsed.schemaVersion === SCHEMA_VERSION ? parsed : null;
  } catch {
    return null;
  }
}

async function main() {
  const previous = readPrevious();
  const api = `https://api.github.com/users/${login}`;

  const [user, repos, events, calendarHtml, profileHtml] = await Promise.all([
    attempt("profile", () => request(api)),
    attempt("repositories", () => request(`${api}/repos?per_page=100&sort=pushed&type=owner`)),
    attempt("activity", () => request(`${api}/events/public?per_page=30`)),
    attempt("contributions", () => request(`https://github.com/users/${login}/contributions`, { json: false })),
    attempt("pinned", () => request(`https://github.com/${login}`, { json: false })),
  ]);

  const contributions = calendarHtml.ok ? parseContributionsHtml(calendarHtml.value) : null;
  const pinnedNames = profileHtml.ok ? parsePinnedHtml(profileHtml.value, login) : null;

  const fresh = buildDashboardModel({
    profile: user.ok ? normalizeProfile(user.value) : null,
    rawRepos: repos.ok ? repos.value : null,
    rawEvents: events.ok ? events.value : null,
    pinnedNames: pinnedNames || previous?.pinnedNames || [],
    contributions,
    recentLimit: config.recentRepoLimit,
    activityLimit: config.activityLimit,
  });

  const stale = [];
  const sections = ["profile", "repos", "activity", "contributions"];
  sections.forEach((key) => {
    if (fresh[key] === null && previous?.[key]) {
      fresh[key] = previous[key];
      stale.push(key);
    }
  });
  if (!pinnedNames && previous?.pinnedNames?.length) {
    stale.push("pinnedNames");
  }

  const nothingFresh = !user.ok && !repos.ok && !events.ok && !contributions;
  if (nothingFresh && previous) {
    console.warn("[github-snapshot] GitHub unreachable; keeping previous snapshot untouched.");
    return;
  }

  const snapshot = {
    schemaVersion: SCHEMA_VERSION,
    username: login,
    generatedAt: new Date().toISOString(),
    stale,
    ...fresh,
  };

  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, `${JSON.stringify(snapshot, null, 1)}\n`);
  console.log(
    `[github-snapshot] wrote ${config.snapshotPath}` +
      (stale.length ? ` (stale: ${stale.join(", ")})` : "") +
      (nothingFresh ? " (no data available)" : ""),
  );
}

main().catch((error) => {
  console.warn(`[github-snapshot] skipped: ${error.message}`);
});
