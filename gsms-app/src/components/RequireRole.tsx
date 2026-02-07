import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { canAccessRoute } from "@/config/sidebars";

interface RequireRoleProps {
  children: React.ReactNode;
}

/** Redirect to dashboard if current route is not allowed for user's role */
export function RequireRole({ children }: RequireRoleProps) {
  const { profile, loading } = useAuth();
  const location = useLocation();
  const pathname = location.pathname;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  const role = profile?.role ?? null;
  if (!canAccessRoute(pathname, role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
