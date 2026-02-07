import { useAuth } from "@/contexts/AuthContext";
import { getDashboardForRole } from "@/config/dashboards";
import { getRoleLabel } from "@/config/roleLabels";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

/**
 * TO-BE: Role-specific dashboard. Each role sees only their designated widgets.
 */
export function RoleDashboard() {
  const { profile } = useAuth();
  const role = profile?.role ?? null;
  const widgets = getDashboardForRole(role);
  const roleLabel = getRoleLabel(role);

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">{roleLabel} — Dashboard</h1>
      <p className="mt-1 text-muted-foreground">
        Your assigned tasks and quick links. All actions are logged for audit.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {widgets.map((w) => (
          <div
            key={w.id}
            className="rounded-lg border border-border bg-card p-4 shadow-sm"
          >
            <h2 className="font-semibold text-foreground">{w.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{w.description}</p>
            {w.link && w.linkLabel && (
              <Link to={w.link} className="mt-3 inline-block">
                <Button variant="outline" size="sm">
                  {w.linkLabel}
                </Button>
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
