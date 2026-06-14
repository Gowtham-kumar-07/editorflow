import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { User } from "@supabase/supabase-js";
import type { Profile } from "@/types";

interface AuthState {
  user: User | null;
  profile: Profile | null;
  isLoading: boolean;
  isInitialized: boolean;
}

interface AuthActions {
  setUser: (user: User | null) => void;
  setProfile: (profile: Profile | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  setIsInitialized: (isInitialized: boolean) => void;
  clearAuth: () => void;
}

type AuthStore = AuthState & AuthActions;

const initialState: AuthState = {
  user: null,
  profile: null,
  isLoading: true,
  isInitialized: false,
};

export const useAuthStore = create<AuthStore>()(
  devtools(
    (set) => ({
      ...initialState,

      setUser: (user) => set({ user }, false, "auth/setUser"),

      setProfile: (profile) => set({ profile }, false, "auth/setProfile"),

      setIsLoading: (isLoading) =>
        set({ isLoading }, false, "auth/setIsLoading"),

      setIsInitialized: (isInitialized) =>
        set({ isInitialized }, false, "auth/setIsInitialized"),

      clearAuth: () =>
        set(
          { user: null, profile: null, isLoading: false },
          false,
          "auth/clearAuth",
        ),
    }),
    { name: "AuthStore" },
  ),
);
