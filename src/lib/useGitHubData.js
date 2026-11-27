import { useEffect, useState } from "react";
import siteConfig from "../site.config.json";
import { asset } from "./env";
import { SCHEMA_VERSION, buildDashboardModel, normalizeProfile } from "./github-normalize.mjs";

const { username, snapshotPath, liveCacheMinutes, recentRepoLimit, activityLimit } = siteConfig.github;
const CACHE_KEY = `whh-github-live-v${SCHEMA_VERSION}`;
const API = `https://api.github.com/users/${username}`;

/*
 * Data flow (all public, no tokens in the browser):
 *   1. Load the build-time snapshot (public/data/github.json) — always fast,
 *      same origin, and provides the contribution calendar + pinned names
 *      that the public REST API does not expose.
 *   2. Try live REST data (profile, repos, events). Successful responses are
 *      cached in localStorage for `liveCacheMinutes` to respect the
 *      60 requests/hour unauthenticated limit.
 *   3. If live fails (rate limit, offline), keep showing the snapshot and say so.
 *
 * `source` tells the UI which data the visitor is looking at:
 *   "live" | "cached" | "snapshot" | "unavailable"
 */

function readCache() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) {
      return null;
    }
    const cached = JSON.parse(raw);
    const age = Date.now() - new Date(cached.fetchedAt).getTime();
    return age >= 0 && age < liveCacheMinutes * 60000 ? cached : null;
  } catch {
    return null;
  }
}

function writeCache(value) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(value));
  } catch {
    /* quota or private mode: live data is still shown, just not cached */
  }
}

async function getJson(url, signal) {
  const response = await fetch(url, {
    signal,
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!response.ok) {
    const limited = response.status === 403 || response.status === 429;
    const error = new Error(limited ? "GitHub API rate limit reached" : `GitHub API returned ${response.status}`);
    error.rateLimited = limited;
    throw error;
  }
  return response.json();
}

async function fetchLive(signal) {
  const [user, repos, events] = await Promise.all([
    getJson(API, signal),
    getJson(`${API}/repos?per_page=100&sort=pushed&type=owner`, signal),
    getJson(`${API}/events/public?per_page=30`, signal),
  ]);
  return { user, repos, events, fetchedAt: new Date().toISOString() };
}

function mergeLive(snapshot, live) {
  const model = buildDashboardModel({
    profile: normalizeProfile(live.user),
    rawRepos: live.repos,
    rawEvents: live.events,
    pinnedNames: snapshot?.pinnedNames || [],
    contributions: snapshot?.contributions || null,
    recentLimit: recentRepoLimit,
    activityLimit,
  });
  return model;
}

export function useGitHubData() {
  const [state, setState] = useState({
    status: "loading",
    source: null,
    data: null,
    fetchedAt: null,
    snapshotAt: null,
    notice: "",
  });

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    async function run() {
      let snapshot = null;
      try {
        const response = await fetch(asset(snapshotPath), { signal: controller.signal, cache: "no-cache" });
        if (response.ok) {
          const parsed = await response.json();
          snapshot = parsed && parsed.schemaVersion === SCHEMA_VERSION ? parsed : null;
        }
      } catch {
        snapshot = null;
      }

      if (cancelled) {
        return;
      }

      const hasSnapshot = Boolean(snapshot && (snapshot.profile || snapshot.repos || snapshot.contributions));
      if (hasSnapshot) {
        setState({
          status: "ready",
          source: "snapshot",
          data: snapshot,
          fetchedAt: snapshot.generatedAt,
          snapshotAt: snapshot.generatedAt,
          notice: "",
        });
      }

      const cached = readCache();
      if (cached) {
        setState({
          status: "ready",
          source: "cached",
          data: mergeLive(snapshot, cached),
          fetchedAt: cached.fetchedAt,
          snapshotAt: snapshot?.generatedAt || null,
          notice: "",
        });
        return;
      }

      try {
        const live = await fetchLive(controller.signal);
        if (cancelled) {
          return;
        }
        writeCache(live);
        setState({
          status: "ready",
          source: "live",
          data: mergeLive(snapshot, live),
          fetchedAt: live.fetchedAt,
          snapshotAt: snapshot?.generatedAt || null,
          notice: "",
        });
      } catch (error) {
        if (cancelled || error.name === "AbortError") {
          return;
        }
        const reason = error.rateLimited ? "GitHub's public API rate limit was reached" : "GitHub could not be reached";
        setState((current) =>
          hasSnapshot
            ? { ...current, notice: `${reason}; showing the build snapshot instead.` }
            : {
                status: "error",
                source: "unavailable",
                data: null,
                fetchedAt: null,
                snapshotAt: null,
                notice: `${reason}, and no snapshot is available.`,
              },
        );
      }
    }

    run();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return state;
}
