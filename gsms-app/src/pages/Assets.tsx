import { Button } from "@/components/ui/button";

export function AssetInventoryModule() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">Asset Inventory Tracker</h1>
      <p className="mt-2 text-muted-foreground">
        Land & buildings only. Scheduled/on-demand inventory, physical inspection, approval, reports to COA, City Accounting, OCM.
      </p>
      <div className="mt-6 rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center">
        <p className="text-sm text-muted-foreground">
          Module UI: inventory runs, asset list, inspection forms, approval workflow, report generation & submission.
        </p>
        <Button variant="outline" className="mt-4" disabled>
          New inventory run (placeholder)
        </Button>
      </div>
    </div>
  );
}
