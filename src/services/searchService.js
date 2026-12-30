import { db } from "./db";
import { matches } from "../utils/helpers";

// Word-start matches rank above mid-word matches (e.g. "AC" finds "AC not cooling" before "Cracks").
const rank = (query, text) => {
  const q = query.trim().toLowerCase();
  const t = String(text).toLowerCase();
  if (t.startsWith(q)) return 0;
  return t.split(/[\s/-]+/).some((w) => w.startsWith(q)) ? 1 : 2;
};

// Synchronous so suggestions appear instantly while typing.
export function searchAll(query) {
  if (!query.trim()) return [];
  const complaints = db.complaints
    .filter((c) => matches(query, c.id, c.title, c.category))
    .sort((a, b) => Math.min(rank(query, a.title), rank(query, a.id)) - Math.min(rank(query, b.title), rank(query, b.id)))
    .slice(0, 5)
    .map((c) => ({ type: "Complaints", id: c.id, title: c.title, subtitle: `${c.id} · ${c.status}`, to: `/complaints/${c.id}` }));
  const staff = db.staff
    .filter((s) => matches(query, s.name, s.department))
    .slice(0, 4)
    .map((s) => ({ type: "Staff", id: s.id, title: s.name, subtitle: s.department, to: `/staff/${s.id}` }));
  const buildings = db.buildings
    .filter((b) => matches(query, b.name, b.code))
    .slice(0, 3)
    .map((b) => ({ type: "Buildings", id: b.id, title: b.name, subtitle: `${b.code} · ${b.floors} floors`, to: `/buildings/${b.id}/rooms` }));
  return [...complaints, ...staff, ...buildings];
}

export function entityLabel(parent, id) {
  if (parent === "staff") return db.staff.find((s) => s.id === id)?.name || id;
  if (parent === "buildings") return db.buildings.find((b) => b.id === id)?.name || id;
  return id;
}
