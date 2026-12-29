/* Vite exposes the configured GitHub Pages base path at build and test time. */
export const asset = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, "")}`;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function matchesMedia(query) {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(query).matches;
}

const THEME_KEY = "whh-theme";

export function readTheme() {
  if (typeof document !== "undefined" && document.documentElement.dataset.theme) {
    return document.documentElement.dataset.theme;
  }
  return matchesMedia("(prefers-color-scheme: light)") ? "light" : "dark";
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "light" ? "#f3efe6" : "#13120f");
  }
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage unavailable (private mode); the choice simply is not remembered */
  }
}

export function formatRelative(iso, now = Date.now()) {
  if (!iso) {
    return "";
  }
  const seconds = Math.round((now - new Date(iso).getTime()) / 1000);
  if (!Number.isFinite(seconds)) {
    return "";
  }
  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) {
      const value = Math.floor(seconds / size);
      return `${value} ${unit}${value === 1 ? "" : "s"} ago`;
    }
  }
  return "just now";
}

export function formatDate(iso, options = { year: "numeric", month: "short", day: "numeric" }) {
  if (!iso) {
    return "";
  }
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("en-GB", { timeZone: "UTC", ...options });
}
