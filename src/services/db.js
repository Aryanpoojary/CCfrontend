// In-memory store seeded from mocks. Replace service internals with API calls to go live.
import { complaints } from "../mocks/complaints";
import { staff } from "../mocks/staff";
import { buildings, rooms } from "../mocks/buildings";
import { notifications } from "../mocks/notifications";
import { departments, categories } from "../mocks/settings";
import { ACTIVE_STATUSES, CLOSING_STATUSES } from "../utils/constants";
import { clone, wait } from "../utils/helpers";

export const db = {
  complaints: clone(complaints),
  staff: clone(staff),
  buildings: clone(buildings),
  rooms: clone(rooms),
  notifications: clone(notifications),
  departments: clone(departments),
  categories: clone(categories),
};

export async function respond(producer, delay = [400, 900]) {
  await wait(...delay);
  return clone(producer());
}

export const isActive = (c) => ACTIVE_STATUSES.includes(c.status);

const CLOSE_EVENT = /to (Resolved|Closed)$/;

// Timestamp (ms) when a currently resolved/closed complaint was first resolved, else null.
export function resolvedAt(c) {
  if (!CLOSING_STATUSES.includes(c.status)) return null;
  const e = c.timeline.find((ev) => ev.type === "status" && CLOSE_EVENT.test(ev.message));
  return e ? new Date(e.at).getTime() : null;
}

export const createdAt = (c) => new Date(c.createdAt).getTime();

export function avgResolutionHours(list) {
  const hours = list.map((c) => resolvedAt(c) && (resolvedAt(c) - createdAt(c)) / 36e5).filter((h) => h != null && h !== 0);
  return hours.length ? hours.reduce((s, h) => s + h, 0) / hours.length : null;
}

export const pctChange = (cur, prev) => (cur == null || !prev ? null : Math.round(((cur - prev) / prev) * 1000) / 10);
export const findStaff = (id) => db.staff.find((s) => s.id === id) || null;
export const findBuilding = (id) => db.buildings.find((b) => b.id === id) || null;
export const findRoom = (id) => db.rooms.find((r) => r.id === id) || null;

export function enrichComplaint(c) {
  const s = findStaff(c.assignedStaffId);
  const b = findBuilding(c.buildingId);
  return {
    ...c,
    staff: s && { id: s.id, name: s.name, department: s.department, availability: s.availability, rating: s.rating, phone: s.phone, email: s.email },
    building: b && { id: b.id, name: b.name, code: b.code, floors: b.floors, manager: b.manager },
    room: findRoom(c.roomId),
  };
}
