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

export const buildingService = {
  async getBuildings() {
    return await request("/api/buildings/", {
      headers: { ...getAuthHeader() },
    });
  },

  async getBuilding(id) {
    return await request(`/api/buildings/${id}`, {
      headers: { ...getAuthHeader() },
    });
  },

  async getLocationOptions() {
    return await request("/api/buildings/locations", {
      headers: { ...getAuthHeader() },
    });
  },
};
