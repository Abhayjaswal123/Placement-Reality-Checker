import { createContext, useContext, useEffect, useState } from "react";
import { getProfile, logoutUser, refreshAccessToken } from "../api/api.auth";
import { setAccessToken, clearAccessToken } from "../api/api.interceptors";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const res = await refreshAccessToken();
        if (res.success) {
          setAccessToken(res.data.accessToken);
          const profile = await getProfile();
          if (profile.success) {
            setUser(profile.data);
          }
        }
      } catch {
        clearAccessToken();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, []);

  const login = (data) => {
    setAccessToken(data.accessToken);
    setUser(data.user);
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch {
      // still clear client auth state
    }
    clearAccessToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
