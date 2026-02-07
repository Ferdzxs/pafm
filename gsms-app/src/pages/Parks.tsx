import { Button } from "@/components/ui/button";

export function ParksModule() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">Parks & Recreation Scheduling</h1>
      <p className="mt-2 text-muted-foreground">
        Online reservation, availability checking, approval workflow, fee computation, digital permits.
      </p>
      <div className="mt-6 rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center">
        <p className="text-sm text-muted-foreground">Module UI: park selector, calendar, reservation form.</p>
        <Button variant="outline" className="mt-4" disabled>
          New park reservation (placeholder)
        </Button>
      </div>
    </div>
  );
}
