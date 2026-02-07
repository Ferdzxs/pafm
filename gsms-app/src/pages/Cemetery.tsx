import { Button } from "@/components/ui/button";

export function CemeteryModule() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">Cemetery & Burial Management</h1>
      <p className="mt-2 text-muted-foreground">
        Burial permit requests, plot availability, scheduling, and digital burial records.
      </p>
      <div className="mt-6 rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center">
        <p className="text-sm text-muted-foreground">Module UI: request form, plot selector, payment flow.</p>
        <Button variant="outline" className="mt-4" disabled>
          New burial permit request (placeholder)
        </Button>
      </div>
    </div>
  );
}
