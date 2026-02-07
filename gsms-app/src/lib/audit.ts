/**
 * Audit logging for TO-BE compliance. All critical actions must be logged.
 */
import { supabase } from "@/lib/supabase";

export interface AuditEntry {
  entity_type: string;
  entity_id?: string | null;
  action: string;
  old_values?: Record<string, unknown> | null;
  new_values?: Record<string, unknown> | null;
}

/**
 * Log an action to audit_logs. Call after successful state change or critical action.
 * Requires authenticated user (uses session).
 */
export async function logAuditAction(entry: AuditEntry): Promise<void> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  await supabase.from("audit_logs").insert({
    user_id: user.id,
    entity_type: entry.entity_type,
    entity_id: entry.entity_id ?? null,
    action: entry.action,
    old_values: entry.old_values ?? null,
    new_values: entry.new_values ?? null,
  });
}
