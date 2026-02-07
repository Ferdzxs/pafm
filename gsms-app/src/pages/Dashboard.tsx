import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const modules = [
  { to: "/cemetery", title: "Cemetery & Burial Management", description: "Burial permits, plot availability, scheduling" },
  { to: "/parks", title: "Parks & Recreation Scheduling", description: "Park reservations, permits, fees" },
  { to: "/facilities", title: "Facility Reservation", description: "Book facilities, approval workflow, permits" },
  { to: "/water-drainage", title: "Water Supply & Drainage", description: "New connection, leak repair, drainage requests" },
  { to: "/assets", title: "Asset Inventory Tracker", description: "Land & buildings inventory, inspections, COA reports" },
];

export function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Government Service Management System
      </h1>
      <p className="mt-2 text-muted-foreground">
        Public Assets & Facilities Management — LGU Municipal
      </p>
      {user && (
        <p className="mt-1 text-sm text-muted-foreground">
          Select a module below to submit a request or manage records.
        </p>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map(({ to, title, description }) => (
          <div
            key={to}
            className="rounded-lg border border-border bg-card p-4 shadow-sm transition-colors hover:bg-accent/50"
          >
            <h2 className="font-semibold text-foreground">{title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            <Link to={to} className="mt-3 inline-block">
              <Button variant="outline" size="sm">
                Open
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
