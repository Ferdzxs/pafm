/**
 * Conditional integrations for clearances.
 * HCDRD – Socialized housing clearance (new water connection).
 * City Engineering – Excavation clearance (water/drainage work).
 */

export type ClearanceType = "hcdrd" | "excavation";

export interface RequestClearanceParams {
  entityType: "utility_ticket";
  entityId: string;
  clearanceType: ClearanceType;
  metadata?: Record<string, unknown>;
}

export interface RequestClearanceResult {
  success: boolean;
  externalRef?: string;
  status?: "pending" | "approved" | "rejected";
  error?: string;
}

/**
 * Request HCDRD clearance (socialized housing) for new water connection.
 * Triggered only when required by LGU policy.
 */
export async function requestHcdrdClearance(params: RequestClearanceParams): Promise<RequestClearanceResult> {
  // TODO: call HCDRD API when conditional rule triggers
  console.info("[HCDRD clearance]", params);
  return { success: true, status: "pending", externalRef: `HCDRD-${params.entityId.slice(0, 8)}` };
}

/**
 * Request City Engineering excavation clearance.
 * Triggered when water leak or drainage work requires excavation.
 */
export async function requestExcavationClearance(params: RequestClearanceParams): Promise<RequestClearanceResult> {
  // TODO: call City Engineering API when conditional rule triggers
  console.info("[Excavation clearance]", params);
  return { success: true, status: "pending", externalRef: `EXC-${params.entityId.slice(0, 8)}` };
}
