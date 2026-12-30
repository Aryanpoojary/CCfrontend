export const API_BASE_URL = (process.env.REACT_APP_API_URL || "http://localhost:8000").replace(/\/+$/, "");

export async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  let payload;

  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const detail = payload?.detail;
    const message = Array.isArray(detail)
      ? detail.map((item) => item.msg).filter(Boolean).join(", ")
      : detail;
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return payload;
}

export const authService = {
  async register(name, email, password, role = "student") {
    const user = await request("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });
    return user;
  },

  async login(email, password) {
    const token = await request("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!token?.access_token) {
      throw new Error("The login endpoint did not return an access token.");
    }

    const profile = await request("/api/users/me", {
      headers: { Authorization: `${token.token_type || "bearer"} ${token.access_token}` },
    });

    return {
      ...profile,
      phone: profile.phone || "",
      accessToken: token.access_token,
      tokenType: token.token_type || "bearer",
    };
  },

  async googleLogin(credential, fallbackData = {}) {
    const token = await request("/api/auth/google", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        credential,
        email: fallbackData.email,
        name: fallbackData.name,
      }),
    });

    if (!token?.access_token) {
      throw new Error("Google login did not return an access token.");
    }

    const profile = await request("/api/users/me", {
      headers: { Authorization: `${token.token_type || "bearer"} ${token.access_token}` },
    });

    return {
      ...profile,
      phone: profile.phone || "",
      accessToken: token.access_token,
      tokenType: token.token_type || "bearer",
    };
  },

  async updateProfile(profileData, token) {
    const updated = await request("/api/users/me", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `${token.tokenType || "bearer"} ${token.accessToken}`,
      },
      body: JSON.stringify(profileData),
    });

    return {
      ...updated,
      accessToken: token.accessToken,
      tokenType: token.tokenType || "bearer",
    };
  },
};
