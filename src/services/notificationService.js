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

export const notificationService = {
  async getNotifications() {
    return await request("/api/notifications/", {
      headers: { ...getAuthHeader() },
    });
  },

  async markRead(id) {
    return await request(`/api/notifications/${id}/read`, {
      method: "PUT",
      headers: { ...getAuthHeader() },
    });
  },

  async markAllRead() {
    return await request("/api/notifications/read-all", {
      method: "PUT",
      headers: { ...getAuthHeader() },
    });
  },

  async remove(id) {
    return await request(`/api/notifications/${id}`, {
      method: "DELETE",
      headers: { ...getAuthHeader() },
    });
  },
};
