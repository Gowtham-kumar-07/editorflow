import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Settings } from "lucide-react";

export const metadata: Metadata = {
  title: "Settings",
};

/**
 * Settings page — Sprint 0 placeholder.
 * Will include profile settings, workspace config, and theme toggle
 * in a future sprint.
 */
export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Settings"
        description="Manage your profile, workspace, and preferences."
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {SETTINGS_SECTIONS.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle>{section.title}</CardTitle>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 rounded-md border border-border/50 bg-background/50 px-3 py-2.5">
                <Settings className="h-3.5 w-3.5 text-text-subtle" />
                <p className="text-xs text-text-subtle">
                  Available in a future sprint
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

const SETTINGS_SECTIONS = [
  {
    title: "Profile",
    description: "Update your name, avatar, and personal information.",
  },
  {
    title: "Workspace",
    description: "Configure your workspace name, timezone, and branding.",
  },
  {
    title: "Security",
    description: "Change your password and manage active sessions.",
  },
  {
    title: "Appearance",
    description: "Switch between light and dark mode.",
  },
];
