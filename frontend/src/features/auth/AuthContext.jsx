import { createContext, useContext, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { apiClient } from "../../shared/services/apiClient";
import {
  clearToken,
  clearUser,
  getToken,
  getUser,
  setToken,
  setUser,
} from "../../shared/services/authToken";

const AuthContext = createContext(null);

function parseApiError(error, fallbackMessage) {
  if (error?.response?.data?.errors?.length) {
    return error.response.data.errors.join(", ");
  }

  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  return fallbackMessage;
}

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(getToken());
  const [user, setUserState] = useState(getUser());
  const [isCheckingAuth, setIsCheckingAuth] = useState(Boolean(getToken()));

  useEffect(() => {
    async function syncAuthState() {
      if (!token) {
        setIsCheckingAuth(false);
        return;
      }

      try {
        const { data } = await apiClient.get("/auth/me");
        setUserState(data.user);
        setUser(data.user);
      } catch (error) {
        clearToken();
        clearUser();
        setTokenState(null);
        setUserState(null);
      } finally {
        setIsCheckingAuth(false);
      }
    }

    syncAuthState();
  }, [token]);

  async function login(payload) {
    try {
      const { data } = await apiClient.post("/auth/login", payload);
      setToken(data.token);
      setUser(data.user);
      setTokenState(data.token);
      setUserState(data.user);
      return { ok: true };
    } catch (error) {
      return { ok: false, message: parseApiError(error, "Login failed") };
    }
  }

  async function register(payload) {
    try {
      const { data } = await apiClient.post("/auth/register", payload);
      setToken(data.token);
      setUser(data.user);
      setTokenState(data.token);
      setUserState(data.user);
      return { ok: true };
    } catch (error) {
      return { ok: false, message: parseApiError(error, "Registration failed") };
    }
  }

  function logout() {
    clearToken();
    clearUser();
    setTokenState(null);
    setUserState(null);
  }

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token && user),
      isCheckingAuth,
      login,
      register,
      logout,
    }),
    [token, user, isCheckingAuth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
