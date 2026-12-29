import {
  normalizeEvents,
  normalizeProfile,
  parseContributionsHtml,
  parsePinnedHtml,
  summarizeRepos,
} from "./github-normalize.mjs";
import { describe, expect, test } from "vitest";

describe("github-normalize", () => {
  test("normalizeProfile rejects empty input and maps public fields", () => {
    expect(normalizeProfile(null)).toBeNull();
    expect(normalizeProfile({})).toBeNull();
    const profile = normalizeProfile({ login: "kamkyi", public_repos: 62, followers: 3, avatar_url: "a" });
    expect(profile).toMatchObject({ login: "kamkyi", name: "kamkyi", publicRepos: 62, followers: 3 });
  });

  test("summarizeRepos totals stars, excludes forks from languages and recent, resolves pinned", () => {
    const repos = [
      { name: "a", language: "Python", stargazers_count: 2, pushed_at: "2026-01-01T00:00:00Z" },
      { name: "b", language: "Python", stargazers_count: 1, pushed_at: "2026-03-01T00:00:00Z" },
      { name: "c", language: "PHP", stargazers_count: 0, pushed_at: "2026-02-01T00:00:00Z" },
      { name: "fork", language: "Go", stargazers_count: 5, fork: true, pushed_at: "2026-04-01T00:00:00Z" },
    ];
    const summary = summarizeRepos(repos, { pinnedNames: ["c", "missing"], recentLimit: 2 });
    expect(summary.totalStars).toBe(8);
    expect(summary.ownedCount).toBe(3);
    expect(summary.languages).toEqual([
      { name: "Python", count: 2 },
      { name: "PHP", count: 1 },
    ]);
    expect(summary.recent.map((repo) => repo.name)).toEqual(["b", "c"]);
    expect(summary.pinned.map((repo) => repo.name)).toEqual(["c"]);
  });

  test("normalizeEvents describes push events and skips malformed entries", () => {
    const events = normalizeEvents([
      { id: 1, type: "PushEvent", repo: { name: "kamkyi/x" }, payload: { size: 2, ref: "refs/heads/main" } },
      { id: 2, type: "PushEvent" },
    ]);
    expect(events).toHaveLength(1);
    expect(events[0].summary).toBe("Pushed 2 commits to main");
    expect(events[0].repoUrl).toBe("https://github.com/kamkyi/x");
  });

  test("parseContributionsHtml reads levels and counts, and returns null for unknown markup", () => {
    const html = `
      <td data-date="2026-01-02" id="c-1" data-level="2"></td>
      <td data-date="2026-01-01" id="c-0" data-level="0"></td>
      <tool-tip for="c-1">3 contributions on January 2nd.</tool-tip>
      <tool-tip for="c-0">No contributions on January 1st.</tool-tip>`;
    const parsed = parseContributionsHtml(html);
    expect(parsed.total).toBe(3);
    expect(parsed.from).toBe("2026-01-01");
    expect(parsed.days[1]).toEqual({ d: "2026-01-02", l: 2, c: 3 });
    expect(parseContributionsHtml("<html>changed</html>")).toBeNull();
  });

  test("parsePinnedHtml only returns repositories owned by the user", () => {
    const html =
      'x pinned-item-list-item-content"><a href="/kamkyi/opendrone">' +
      ' pinned-item-list-item-content"><a href="/someone/else">';
    expect(parsePinnedHtml(html, "kamkyi")).toEqual(["opendrone"]);
  });
});
