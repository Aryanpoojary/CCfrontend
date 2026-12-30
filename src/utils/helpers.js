import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs) => twMerge(clsx(inputs));

// Deterministic PRNG (mulberry32) so mock data is identical on every load.
export function createRng(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
export const intBetween = (rng, min, max) => min + Math.floor(rng() * (max - min + 1));

export function weighted(rng, entries) {
  const total = entries.reduce((s, [, w]) => s + w, 0);
  let r = rng() * total;
  for (const [value, w] of entries) {
    r -= w;
    if (r < 0) return value;
  }
  return entries[0][0];
}

export const wait = (min = 400, max = 900) =>
  new Promise((resolve) => setTimeout(resolve, min + Math.random() * (max - min)));

export const clone = (value) => structuredClone(value);

export const initials = (name = "") =>
  name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

export function hashString(str = "") {
  let h = 0;
  for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
}

export const formatNumber = (n) => new Intl.NumberFormat("en-IN").format(n);

export function compareValues(a, b) {
  if (a == null) return 1;
  if (b == null) return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true });
}

export function sortRows(rows, { key, dir }, accessors = {}) {
  if (!key) return rows;
  const get = accessors[key] || ((r) => r[key]);
  const m = dir === "desc" ? -1 : 1;
  return [...rows].sort((x, y) => compareValues(get(x), get(y)) * m);
}

export const isValidEmail = (email = "") => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

export const uid = (prefix = "id") =>
  `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export const hoursBetween = (a, b) => (new Date(b) - new Date(a)) / 36e5;

export const matches = (query, ...fields) => {
  const q = query.trim().toLowerCase();
  return !q || fields.some((f) => String(f ?? "").toLowerCase().includes(q));
};
