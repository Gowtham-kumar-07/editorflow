import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Dashboard",
};

/**
 * Dashboard — Sprint 0 placeholder.
 * Populated with real stats widgets in Sprint 2+.
 */
export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Dashboard"
        description="Welcome to EditorFlow. Your workspace overview will appear here."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PLACEHOLDER_CARDS.map((card) => (
          <Card key={card.title}>
            <CardHeader>
              <CardTitle>{card.title}</CardTitle>
              <CardDescription>{card.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-text">—</p>
              <p className="mt-1 text-xs text-text-subtle">
                Available in a future sprint
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

const PLACEHOLDER_CARDS = [
  {
    title: "Active Projects",
    description: "Projects currently in progress",
  },
  {
    title: "Total Clients",
    description: "Clients in your workspace",
  },
  {
    title: "Pending Invoices",
    description: "Invoices awaiting payment",
  },
  {
    title: "Team Members",
    description: "People in your workspace",
  },
  {
    title: "Revenue This Month",
    description: "Payments received in current period",
  },
  {
    title: "Overdue Tasks",
    description: "Tasks past their due date",
  },
];
