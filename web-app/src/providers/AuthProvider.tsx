"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuthStore } from "@/stores/authStore";
import { getProfile } from "@/services/profile.service";

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Hydrates the Zustand authStore from the current Supabase session.
 * Subscribes to onAuthStateChange so session updates (tab sync,
 * token refresh, sign-out) are reflected immediately without reload.
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const { setUser, setProfile, setIsLoading, setIsInitialized, clearAuth } =
    useAuthStore();

  useEffect(() => {
    const supabase = createClient();

    // 1. Hydrate from existing session on mount
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        try {
          const profile = await getProfile(session.user.id);
          setProfile(profile);
        } catch {
          // Profile may not exist yet — non-fatal
          setProfile(null);
        }
      } else {
        clearAuth();
      }
      setIsLoading(false);
      setIsInitialized(true);
    });

    // 2. Subscribe to auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_IN" && session?.user) {
        setUser(session.user);
        setIsLoading(true);
        try {
          const profile = await getProfile(session.user.id);
          setProfile(profile);
        } catch {
          setProfile(null);
        } finally {
          setIsLoading(false);
        }
      }

      if (event === "SIGNED_OUT") {
        clearAuth();
      }

      if (event === "TOKEN_REFRESHED" && session?.user) {
        setUser(session.user);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [setUser, setProfile, setIsLoading, setIsInitialized, clearAuth]);

  return <>{children}</>;
}
