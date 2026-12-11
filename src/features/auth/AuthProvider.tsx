import { useMemo, useState, type ReactNode } from "react";
import {
  clearSession,
  getSession,
  saveSession,
  type SessionUser,
} from "../../pages/auth/authStorage";
import { AuthContext, type AuthContextValue } from "./authContext";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<SessionUser | null>(() =>
    getSession(),
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      isAuthenticated: session !== null,
      signIn: (user) => {
        saveSession(user);
        setSession(user);
      },
      signOut: () => {
        clearSession();
        setSession(null);
      },
    }),
    [session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
