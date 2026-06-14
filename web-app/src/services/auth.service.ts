import { createClient } from "@/lib/supabase/client";

export interface SignInCredentials {
  email: string;
  password: string;
}

export interface AuthServiceError {
  message: string;
  code?: string;
}

/**
 * Sign in with email and password.
 * Throws a clean error if credentials are invalid.
 */
export async function signIn(credentials: SignInCredentials): Promise<void> {
  const supabase = createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: credentials.email,
    password: credentials.password,
  });

  if (error) {
    throw new Error(mapAuthError(error.message));
  }
}

/**
 * Sign out the current user.
 * Clears the session cookie and invalidates the token.
 */
export async function signOut(): Promise<void> {
  const supabase = createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error("Failed to sign out. Please try again.");
  }
}

/**
 * Get the current session. Returns null if not authenticated.
 */
export async function getSession() {
  const supabase = createClient();
  const { data, error } = await supabase.auth.getSession();

  if (error) return null;
  return data.session;
}

/**
 * Map raw Supabase error messages to user-friendly strings.
 */
function mapAuthError(message: string): string {
  if (message.includes("Invalid login credentials")) {
    return "Invalid email or password. Please try again.";
  }
  if (message.includes("Email not confirmed")) {
    return "Please confirm your email address before signing in.";
  }
  if (message.includes("Too many requests")) {
    return "Too many login attempts. Please wait a moment and try again.";
  }
  return "Something went wrong. Please try again.";
}
