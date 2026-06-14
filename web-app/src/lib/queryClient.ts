import { QueryClient } from "@tanstack/react-query";

/**
 * Global TanStack Query client.
 * Conservative defaults suited for a SaaS dashboard:
 * - staleTime: data is fresh for 60s before background refetch
 * - gcTime: unused cache is kept for 5 minutes
 * - retry: only retry once on failure (Supabase errors are usually deterministic)
 */
export function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        gcTime: 5 * 60 * 1000,
        retry: 1,
        refetchOnWindowFocus: true,
      },
      mutations: {
        retry: 0,
      },
    },
  });
}

// Singleton for the browser — avoid recreating on every render
let browserQueryClient: QueryClient | undefined = undefined;

export function getQueryClient(): QueryClient {
  if (typeof window === "undefined") {
    // Server: always create a new client
    return makeQueryClient();
  }
  // Browser: reuse existing client
  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient();
  }
  return browserQueryClient;
}
