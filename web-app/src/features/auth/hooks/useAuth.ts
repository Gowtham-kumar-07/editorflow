import { useAuthStore } from "@/stores/authStore";

/**
 * Convenience hook that exposes auth state from the Zustand store.
 * Use this in components instead of importing the store directly.
 */
export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const profile = useAuthStore((state) => state.profile);
  const isLoading = useAuthStore((state) => state.isLoading);
  const isInitialized = useAuthStore((state) => state.isInitialized);

  return {
    user,
    profile,
    isLoading,
    isInitialized,
    isAuthenticated: !!user,
  };
}
