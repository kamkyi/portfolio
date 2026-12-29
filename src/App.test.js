import { act } from "react-dom/test-utils";
import { createRoot } from "react-dom/client";
import App from "./App";
import { CONTACT, EXPERIENCES, PROFILE, RESUME } from "./portfolioData";
import { vi } from "vitest";

global.IS_REACT_ACT_ENVIRONMENT = true;

let container;
let root;

async function render(fetchImpl) {
  global.fetch = vi.fn(fetchImpl);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(<App />);
  });
  // let the GitHub hook settle
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  window.localStorage.clear();
});

const snapshot = {
  schemaVersion: 1,
  generatedAt: "2026-11-27T00:00:00Z",
  pinnedNames: [],
  profile: { login: "kamkyi", name: "Wai Hyn Htun", publicRepos: 62, followers: 3, avatarUrl: "", createdAt: "2016-03-03T00:00:00Z" },
  repos: { totalStars: 16, ownedCount: 2, languages: [], pinned: [], recent: [] },
  activity: [],
  contributions: null,
};

test("renders every primary section with correct profile links", async () => {
  await render(() => Promise.reject(new Error("offline")));

  ["about", "experience", "projects", "expertise", "github", "education", "contact"].forEach((id) => {
    expect(container.querySelector(`section#${id}`)).not.toBeNull();
  });

  expect(container.querySelector("h1").textContent).toBe(PROFILE.name);
  expect(container.querySelectorAll(`a[href="${PROFILE.linkedin}"]`).length).toBeGreaterThan(0);
  expect(PROFILE.linkedin).toBe("https://www.linkedin.com/in/wai-hyn-htun");
  const cvLinks = container.querySelectorAll(`a[download="${RESUME.downloadName}"]`);
  expect(cvLinks.length).toBeGreaterThanOrEqual(2);
  cvLinks.forEach((link) => expect(link.getAttribute("href")).toMatch(/resume\/Wai_Hyn_Htun_CV\.pdf$/));
  expect(CONTACT.channels.every((channel) => channel.href)).toBe(true);
});

test("job titles match the CV", () => {
  expect(EXPERIENCES.map((job) => job.role)).toEqual([
    "Engineer (Level 3)",
    "Full Stack Developer",
    "Backend Developer",
    "Web Application Developer",
  ]);
});

test("does not reintroduce claims that are not in the CV", async () => {
  await render(() => Promise.reject(new Error("offline")));
  const text = container.textContent;
  ["50,000", "20-30%", "Technical Lead", "Senior Software Engineer at Yoma", "PostgreSQL", "Celery", "Elasticsearch"].forEach(
    (claim) => expect(text).not.toContain(claim),
  );
});

test("GitHub dashboard shows an error state, not invented numbers, when everything fails", async () => {
  await render(() => Promise.reject(new Error("offline")));
  const dashboard = container.querySelector("#github");
  expect(dashboard.textContent).toContain("no snapshot is available");
  expect(dashboard.textContent).not.toMatch(/Public repos/);
});

test("GitHub dashboard falls back to the snapshot when the live API is rate limited", async () => {
  await render((url) => {
    if (String(url).endsWith("data/github.json")) {
      return Promise.resolve({ ok: true, json: () => Promise.resolve(snapshot) });
    }
    return Promise.resolve({ ok: false, status: 403, json: () => Promise.resolve({}) });
  });
  const dashboard = container.querySelector("#github");
  expect(dashboard.textContent).toContain("Snapshot");
  expect(dashboard.textContent).toContain("rate limit");
  expect(dashboard.textContent).toContain("62");
  expect(dashboard.textContent).toContain("calendar is not available");
});
