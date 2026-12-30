import { request } from "./authService";
import { buildingService } from "./buildingService";
import { staffService } from "./staffService";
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

// In-memory cache for buildings and rooms to quickly enrich complaints
let cachedLocationData = null;

async function getLocationData() {
  if (cachedLocationData) return cachedLocationData;
  try {
    const data = await buildingService.getLocationOptions();
    cachedLocationData = data;
    return data;
  } catch {
    return { buildings: [], rooms: [] };
  }
}

async function enrichBackendComplaint(c, staffMap, locationData) {
  let staff = null;
  if (c.assignedStaffId) {
    staff = staffMap?.[c.assignedStaffId] || null;
  }

  const b = locationData.buildings.find((item) => item.id === c.buildingId);
  const r = locationData.rooms.find((item) => item.id === c.roomId);

  return {
    ...c,
    staff,
    building: b ? { id: b.id, name: b.name, code: b.name.includes("(") ? b.name.split("(")[1].replace(")", "") : "BLD", floors: 7 } : null,
    room: r ? { id: r.id, number: r.number, floor: 1, type: r.type || "Room", equipmentCount: 0, qrStatus: "Active" } : null,
  };
}

export const complaintService = {
  async getComplaints() {
    const [complaints, staffList, locationData] = await Promise.all([
      request("/api/complaints/", { headers: { ...getAuthHeader() } }),
      staffService.getStaff().catch(() => []),
      getLocationData(),
    ]);

    const staffMap = {};
    (staffList || []).forEach((s) => {
      staffMap[s.id] = s;
    });

    return await Promise.all(complaints.map((c) => enrichBackendComplaint(c, staffMap, locationData)));
  },

  async getComplaint(id) {
    const [c, locationData] = await Promise.all([
      request(`/api/complaints/${id}`, { headers: { ...getAuthHeader() } }),
      getLocationData(),
    ]);

    let staff = null;
    if (c.assignedStaffId) {
      staff = await staffService.getStaffMember(c.assignedStaffId).catch(() => null);
    }

    const b = locationData.buildings.find((item) => item.id === c.buildingId);
    const r = locationData.rooms.find((item) => item.id === c.roomId);

    return {
      ...c,
      staff,
      building: b ? { id: b.id, name: b.name, code: b.name.includes("(") ? b.name.split("(")[1].replace(")", "") : "BLD", floors: 7 } : null,
      room: r ? { id: r.id, number: r.number, floor: 1, type: r.type || "Room", equipmentCount: 0, qrStatus: "Active" } : null,
    };
  },

  async assignStaff(id, staffId) {
    const updated = await request(`/api/complaints/${id}/assign`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify({ staffId }),
    });
    return this.getComplaint(updated.id);
  },

  async updateStatus(id, status) {
    const updated = await request(`/api/complaints/${id}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify({ status }),
    });
    return this.getComplaint(updated.id);
  },

  async updatePriority(id, priority) {
    const updated = await request(`/api/complaints/${id}/priority`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify({ priority }),
    });
    return this.getComplaint(updated.id);
  },

  async addComment(id, message) {
    const updated = await request(`/api/complaints/${id}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify({ message }),
    });
    return this.getComplaint(updated.id);
  },

  async createComplaint(data) {
    const created = await request("/api/complaints/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader(),
      },
      body: JSON.stringify({
        title: data.title.trim(),
        description: data.description.trim(),
        category: data.category,
        priority: data.priority,
        buildingId: data.buildingId,
        roomId: data.roomId,
        reporterName: data.reporterName.trim(),
        reporterEmail: data.reporterEmail.trim(),
        reporterRole: data.reporterRole || "Student",
      }),
    });
    return this.getComplaint(created.id);
  },
};
