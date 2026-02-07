import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { getSidebarForRole } from "@/config/sidebars";
import { canAccessRoute } from "@/config/sidebars";
import { getRoleLabel } from "@/config/roleLabels";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

export function AppLayout() {
  const { user, profile, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const role = profile?.role ?? null;
  const sidebarItems = getSidebarForRole(role);

  useEffect(() => {
    if (loading || !user) return;
    if (!canAccessRoute(location.pathname, role)) {
      navigate("/", { replace: true });
    }
  }, [loading, user, location.pathname, role, navigate]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Role-based sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-56 border-r border-border bg-card">
        <div className="flex h-14 items-center border-b border-border px-4">
          <Link to="/" className="font-semibold text-foreground">
            GSMS
          </Link>
        </div>
        <nav className="flex flex-col gap-1 p-2">
          {sidebarItems.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                location.pathname === to || (to !== "/" && location.pathname.startsWith(to + "/"))
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex flex-1 flex-col pl-56">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-card px-4">
          <span className="text-sm text-muted-foreground">
            {getRoleLabel(role)}
          </span>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            {user ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {profile?.full_name ?? user.email}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => supabase.auth.signOut()}
                >
                  Sign out
                </Button>
              </div>
            ) : (
              <Link to="/login">
                <Button variant="default" size="sm">
                  Sign in
                </Button>
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
