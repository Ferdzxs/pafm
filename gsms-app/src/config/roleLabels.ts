import type { AppRole } from "@/types";

/** Display labels for TO-BE roles */
export const roleLabels: Record<AppRole, string> = {
  citizen: "Citizen / Client",
  helpdesk: "Utility Business Area / Helpdesk",
  cemetery_staff: "Cemetery Office Staff",
  parks_facilities_staff: "Parks & Facilities Management Staff",
  utility_engineering: "Utility Engineering / Maintenance Team",
  rmcd: "Records Management & Control Division (RMCD)",
  inventory_ops: "Inventory / Operations Team",
  approving_authority: "Management / Approving Authority",
  treasury: "Revenue Collection & Treasury Staff",
  admin: "System Administrator",
  engineering: "Utility Engineering / Maintenance Team",
  approver: "Management / Approving Authority",
};

export function getRoleLabel(role: AppRole | null): string {
  if (!role) return "Citizen";
  return roleLabels[role] ?? role;
}
