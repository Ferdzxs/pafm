interface ModulePlaceholderProps {
  title: string;
  description?: string;
}

/**
 * Placeholder for module screens. Replace with full workflow UI per TO-BE.
 */
export function ModulePlaceholder({ title, description }: ModulePlaceholderProps) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground">{title}</h1>
      {description && (
        <p className="mt-2 text-muted-foreground">{description}</p>
      )}
      <div className="mt-6 rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center">
        <p className="text-sm text-muted-foreground">
          Workflow screen — to be implemented per TO-BE process. All actions will be logged for audit.
        </p>
      </div>
    </div>
  );
}
