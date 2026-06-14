import { redirect } from "next/navigation";

/**
 * Root route. Middleware handles the redirect based on session state.
 * This fallback ensures no blank render if middleware is bypassed.
 */
export default function RootPage() {
  redirect("/dashboard");
}
