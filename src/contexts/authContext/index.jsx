import React, { createContext, useContext, useEffect, useState } from "react";
import { getSession, onAuthStateChange } from "../../services/authService";

const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadSession = async () => {
      const { session: currentSession } = await getSession();
      if (!mounted) return;
      setSession(currentSession);
      setCurrentUser(currentSession?.user ?? null);
      setLoading(false);
    };

    loadSession();

    const subscription = onAuthStateChange((_event, newSession) => {
      if (!mounted) return;
      setSession(newSession);
      setCurrentUser(newSession?.user ?? null);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription?.unsubscribe?.();
    };
  }, []);

  const value = {
    session,
    currentUser,
    userLoggedIn: !!currentUser,
    loading,
    // No admin roles in this phase.
    userRole: null,
    isEmailUser:
      currentUser?.app_metadata?.provider === "email" ||
      currentUser?.identities?.some((i) => i.provider === "email"),
    isGoogleUser:
      currentUser?.app_metadata?.provider === "google" ||
      currentUser?.identities?.some((i) => i.provider === "google"),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
