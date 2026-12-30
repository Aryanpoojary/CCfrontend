import { request } from "./authService";
import { STORAGE_KEYS } from "../utils/constants";

function getAuthHeader() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.session) || sessionStorage.getItem(STORAGE_KEYS.session);
    if (!raw) return {};
    const session = JSON.parse(raw);
    if (session?.accessToken) {
      return { Authorization: `${session.tokenType || "bearer"} ${session.accessToken}` };
    }
  } catch {
    // fallback
  }
  return {};
}

export const staffService = {
  async getStaff() {
    return await request("/api/staff/", {
      headers: { ...getAuthHeader() },
    });
  },

  async getStaffMember(id) {
    return await request(`/api/staff/${id}`, {
      headers: { ...getAuthHeader() },
    });
  },

  async addStaff(data) {
    const skillsList = typeof data.skills === "string"
      ? data.skills.split(",").map((s) => s.trim()).filter(Boolean)
      : data.skills || [];

    return await request("/api/staff/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify({
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        department: data.department,
        availability: data.availability || "Available",
        skills: skillsList,
      }),
    });
  },
};
