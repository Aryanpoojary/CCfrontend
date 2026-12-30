import { authService } from "./authService";

describe("authService.login", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.clearAllMocks();
  });

  it("authenticates with the backend and loads the user's profile", async () => {
    global.fetch = jest.fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ access_token: "test-token", token_type: "bearer" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: "user-1", name: "Campus User", email: "user@campus.edu", role: "student" }),
      });

    const profile = await authService.login("user@campus.edu", "correct-password");

    expect(global.fetch).toHaveBeenNthCalledWith(
      1,
      "http://localhost:8000/api/auth/login",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ email: "user@campus.edu", password: "correct-password" }),
      }),
    );
    expect(global.fetch).toHaveBeenNthCalledWith(
      2,
      "http://localhost:8000/api/users/me",
      expect.objectContaining({
        headers: { Authorization: "bearer test-token" },
      }),
    );
    expect(profile).toMatchObject({
      name: "Campus User",
      accessToken: "test-token",
      phone: "",
    });
  });

  it("shows the backend's rejection message for invalid credentials", async () => {
    global.fetch = jest.fn().mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => ({ detail: "Invalid email or password" }),
    });

    await expect(authService.login("user@campus.edu", "wrong-password"))
      .rejects.toThrow("Invalid email or password");
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });
});
