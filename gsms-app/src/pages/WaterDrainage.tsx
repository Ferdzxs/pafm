import { Button } from "@/components/ui/button";

export function WaterDrainageModule() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">Water Supply & Drainage Requests</h1>
      <p className="mt-2 text-muted-foreground">
        New connection, water leak, drainage — service tickets, clearances, inspections, payment.
      </p>
      <div className="mt-6 rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center">
        <p className="text-sm text-muted-foreground">
          Module UI: ticket creation, classification, document validation, HCDRD/Excavation clearances, inspection & repair flow.
        </p>
        <Button variant="outline" className="mt-4" disabled>
          New water/drainage request (placeholder)
        </Button>
      </div>
    </div>
  );
}
