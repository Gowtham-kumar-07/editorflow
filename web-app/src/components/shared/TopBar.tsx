"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Settings, ChevronDown } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { signOut } from "@/services/auth.service";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { ROLE_LABELS } from "@/types";
import type { RoleSlug } from "@/types";
import { cn } from "@/utils/cn";

export function TopBar() {
  const router = useRouter();
  const { profile, clearAuth } = useAuthStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut();
      clearAuth();
      router.push("/login");
    } catch {
      setIsSigningOut(false);
    }
  };

  const roleName = profile?.role?.name as RoleSlug | undefined;

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-background px-5">
      {/* Left — page context breadcrumb placeholder */}
      <div />

      {/* Right — user menu */}
      <div className="relative">
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className={cn(
            "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors",
            "hover:bg-background-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
        >
          <Avatar
            name={profile?.full_name}
            src={profile?.avatar_url}
            size="sm"
          />
          <div className="hidden flex-col items-start sm:flex">
            <span className="text-sm font-medium text-text leading-none">
              {profile?.full_name ?? "—"}
            </span>
            {roleName && (
              <span className="mt-0.5 text-xs text-text-subtle">
                {ROLE_LABELS[roleName]}
              </span>
            )}
          </div>
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 text-text-subtle transition-transform duration-150",
              menuOpen && "rotate-180",
            )}
          />
        </button>

        {/* Dropdown menu */}
        {menuOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-10"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <div
              role="menu"
              className={cn(
                "absolute right-0 top-full z-20 mt-1.5 w-48 rounded-lg border border-border bg-background-card shadow-card-hover",
                "animate-slide-in",
              )}
            >
              {/* User info header */}
              <div className="border-b border-border px-3 py-2.5">
                <p className="text-sm font-medium text-text truncate">
                  {profile?.full_name ?? "—"}
                </p>
                {roleName && (
                  <Badge variant="default" className="mt-1">
                    {ROLE_LABELS[roleName]}
                  </Badge>
                )}
              </div>

              {/* Menu items */}
              <div className="p-1">
                <button
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    router.push("/settings");
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-sm text-text-muted transition-colors hover:bg-background hover:text-text"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Settings
                </button>

                <button
                  role="menuitem"
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-sm text-danger transition-colors hover:bg-danger/10 disabled:opacity-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {isSigningOut ? "Signing out…" : "Sign out"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
