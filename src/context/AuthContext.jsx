import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { authService } from "../services/authService";
import { STORAGE_KEYS } from "../utils/constants";

const AuthContext = createContext(null);

function readSession() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.session) || sessionStorage.getItem(STORAGE_KEYS.session));
  } catch {
    return null;
  }
}

const activeStorage = () => (localStorage.getItem(STORAGE_KEYS.session) ? localStorage : sessionStorage);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession);

  const login = useCallback(async ({ email, password, remember }) => {
    const profile = await authService.login(email, password);
    (remember ? localStorage : sessionStorage).setItem(STORAGE_KEYS.session, JSON.stringify(profile));
    setUser(profile);
    return profile;
  }, []);

  const signup = useCallback(async ({ name, email, password, role = "student", remember = true }) => {
    await authService.register(name, email, password, role);
    // After successful signup, log the user in immediately
    const profile = await authService.login(email, password);
    (remember ? localStorage : sessionStorage).setItem(STORAGE_KEYS.session, JSON.stringify(profile));
    setUser(profile);
    return profile;
  }, []);

  const loginWithGoogle = useCallback(async (credential, fallbackData, remember = true) => {
    const profile = await authService.googleLogin(credential, fallbackData);
    (remember ? localStorage : sessionStorage).setItem(STORAGE_KEYS.session, JSON.stringify(profile));
    setUser(profile);
    return profile;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.session);
    sessionStorage.removeItem(STORAGE_KEYS.session);
    setUser(null);
  }, []);

  const updateProfile = useCallback(async (patch) => {
    let nextProfile;
    // If accessToken is present, update user in MongoDB via API
    if (user?.accessToken) {
      nextProfile = await authService.updateProfile(
        {
          name: patch.name,
          email: patch.email,
          phone: patch.phone,
          ...(patch.role ? { role: patch.role } : {}),
        },
        { accessToken: user.accessToken, tokenType: user.tokenType }
      );
    } else {
      nextProfile = { ...user, ...patch };
    }

    activeStorage().setItem(STORAGE_KEYS.session, JSON.stringify(nextProfile));
    setUser(nextProfile);
    return nextProfile;
  }, [user]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isAdmin: user?.role === "admin",
      isTechnician: user?.role === "technician" || user?.role === "staff",
      isStaff: user?.role === "staff" || user?.role === "faculty",
      isStudent: user?.role === "student",
      login,
      signup,
      loginWithGoogle,
      logout,
      updateProfile,
    }),
    [user, login, signup, loginWithGoogle, logout, updateProfile],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
