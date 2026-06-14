import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/Card";
import { Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Team",
};

/**
 * Team management page — Sprint 0 placeholder.
 * Client-side permission guard (usePermissions) is applied in the
 * TeamGuard component so the page shell still renders server-side.
 * Full implementation in Sprint 1.
 */
export default function TeamPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Team"
        description="Manage your team members, roles, and access permissions."
      />

      <TeamPlaceholder />
    </div>
  );
}

/**
 * Placeholder state shown before Sprint 1 implementation.
 * Replaced with the real TeamTable component in Sprint 1.
 */
function TeamPlaceholder() {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center gap-3 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Users className="h-6 w-6 text-primary" />
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-text">No team members yet</p>
          <p className="text-sm text-text-muted">
            Team management will be built in Sprint 1.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
