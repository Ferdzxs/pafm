/**
 * Citizen Registry System integration.
 * Mandatory: validate applicant identity, pull name/address for forms.
 */

import type { Citizen } from "@/types";

export interface CitizenRegistryLookupResult {
  found: boolean;
  citizen?: Pick<Citizen, "first_name" | "last_name" | "middle_name" | "address" | "barangay" | "phone" | "email">;
  registry_ref?: string;
}

/**
 * Look up citizen by registry reference (e.g. national ID, LGU ID).
 * Replace with actual API call to LGU Citizen Registry System.
 */
export async function lookupCitizen(registryRef: string): Promise<CitizenRegistryLookupResult> {
  // TODO: integrate with real Citizen Registry API
  const response = await fetch(`/api/citizen-registry/lookup?ref=${encodeURIComponent(registryRef)}`);
  if (!response.ok) return { found: false };
  const data = await response.json();
  return { found: true, citizen: data.citizen, registry_ref: data.registry_ref };
}

/**
 * Validate that the given citizen ID exists in registry (for document validation).
 */
export async function validateCitizenId(citizenId: string): Promise<boolean> {
  // TODO: call Citizen Registry validation endpoint
  return Boolean(citizenId);
}
