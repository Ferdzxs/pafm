import { Button } from "@/components/ui/button";

export function FacilityModule() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">Facility Reservation System</h1>
      <p className="mt-2 text-muted-foreground">
        Facility booking, approval workflow, digital permits, usage reminders.
      </p>
      <div className="mt-6 rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center">
        <p className="text-sm text-muted-foreground">Module UI: facility catalog, calendar, booking form.</p>
        <Button variant="outline" className="mt-4" disabled>
          New facility reservation (placeholder)
        </Button>
      </div>
    </div>
  );
}
