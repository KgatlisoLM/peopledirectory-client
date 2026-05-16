import { createContext, useContext, useMemo, useState } from "react";
import { login as loginRequest } from "../api/authApi";

interface AuthContextValue {
  token: string | null;
  email: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("pd_token"),
  );
  const [email, setEmail] = useState<string | null>(() =>
    localStorage.getItem("pd_email"),
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      email,
      isAuthenticated: Boolean(token),
      async login(emailAddress: string, password: string) {
        const result = await loginRequest(emailAddress, password);
        localStorage.setItem("pd_token", result.token);
        localStorage.setItem("pd_email", result.email);
        setToken(result.token);
        setEmail(result.email);
      },
      logout() {
        localStorage.removeItem("pd_token");
        localStorage.removeItem("pd_email");
        setToken(null);
        setEmail(null);
      },
    }),
    [token, email],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
