import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
  resendVerificationCode,
  updateProfile,
  verifyEmail,
} from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authPromptOpen, setAuthPromptOpen] = useState(false);

  const refreshUser = useCallback(async () => {
    try {
      const result = await getCurrentUser();
      setUser(result.user);
      return result.user;
    } catch {
      setUser(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = useCallback(async (credentials) => {
    const result = await loginUser(credentials);
    setUser(result.user);
    return result;
  }, []);

  const register = useCallback((data) => registerUser(data), []);
  const verify = useCallback(async (data) => {
    const result = await verifyEmail(data);
    setUser(result.user);
    return result;
  }, []);
  const resendCode = useCallback((data) => resendVerificationCode(data), []);
  const update = useCallback(async (data) => {
    const result = await updateProfile(data);
    setUser(result.user);
    return result;
  }, []);
  const logout = useCallback(async () => {
    await logoutUser();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === "admin",
      login,
      register,
      verify,
      resendCode,
      update,
      logout,
      refreshUser,
      openAuthPrompt: () => setAuthPromptOpen(true),
      closeAuthPrompt: () => setAuthPromptOpen(false),
      authPromptOpen,
    }),
    [user, isLoading, login, register, verify, resendCode, update, logout, refreshUser, authPromptOpen]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}